// Simple Express server for "Personal Learning Assistant - Agriculture"
// - Reads soil type from a static JSON file
// - Calls Gemini API to explain soil and suggest crops
// - Uses environment variable GEMINI_API_KEY
// - Install with: npm install express body-parser dotenv node-fetch

import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import bodyParser from 'body-parser';
import { fileURLToPath } from 'url';
import { askGemini } from './geminiClient.js';
import { getDemoAdvice } from './demoData.js';
import { predictSoil, explainSoilWithHF } from './hfClient.js';
import teluguData from './teluguLocations.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

app.use(bodyParser.json());

// Enable CORS for frontend requests
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});

// Load soil data once at startup
const soilPath = path.join(__dirname, 'soilData.json');
let soilData = {};
try {
  soilData = JSON.parse(fs.readFileSync(soilPath, 'utf8'));
} catch (err) {
  console.error('Failed to read soilData.json', err);
}

// Helper: find soil type using state/district/village keys
function findSoilType(state, district, village) {
  if (!soilData.states) return null;
  const s = soilData.states[state];
  if (!s) return null;
  const d = s[district];
  if (!d) return null;
  const v = d[village];
  if (!v) return null;
  return v; // soil type string
}

// GET /get-locations
// Returns available states, districts, and villages from soilData
// Frontend uses this to dynamically populate dropdowns
app.get('/get-locations', (req, res) => {
  if (!soilData.states) {
    return res.json({ states: {} });
  }
  const lang = (req.query.lang || 'en');
  if (lang === 'te') {
    // Build a translated structure where possible and include sample details
    const out = {};
    const detailsMap = {};
    for (const enState of Object.keys(soilData.states)) {
      const stateObj = soilData.states[enState];
      const mapping = teluguData.engToTelugu[enState] || {};
      const teStateName = (mapping.stateTelugu) || enState;
      out[teStateName] = {};
      for (const enDistrict of Object.keys(stateObj)) {
        const districtMap = (mapping.districts && mapping.districts[enDistrict]) || {};
        const teDistrictName = districtMap.telugu || enDistrict;
        const villages = stateObj[enDistrict] || [];
        // Map village names where possible (try direct match to telugu data)
        const teVillages = villages.map(v => {
          // If we have a telugu mapping for village details, prefer telugu name
          const details = teluguData.villageDetails[v];
          if (details) {
            // attach details under the English key for client lookup
            detailsMap[v] = details;
            // if details include teluguName, use it, else fall back to original village name
            return details.teluguName || v;
          }
          return v;
        });
        out[teStateName][teDistrictName] = teVillages;
      }
    }
    return res.json({ states: out, villageDetails: detailsMap });
  }
  // default: English structure
  res.json({ states: soilData.states });
});

// POST /translate
// Body: { q: string, source?: string, target: string }
// Proxies translation requests to a translator provider (LibreTranslate or Google Translate).
app.post('/translate', async (req, res) => {
  try {
    const { q, source = 'en', target } = req.body || {};
    if (!q || !target) return res.status(400).json({ error: 'q and target required' });

    // Choose provider via env: TRANSLATE_PROVIDER = 'google' | 'libre' (default libre)
    const provider = process.env.TRANSLATE_PROVIDER || 'libre';

    if (provider === 'google' && process.env.GOOGLE_TRANSLATE_API_KEY) {
      // Use Google Translate REST API (v2)
      const url = `https://translation.googleapis.com/language/translate/v2?key=${process.env.GOOGLE_TRANSLATE_API_KEY}`;
      const payload = { q, source, target, format: 'text' };
      const r = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const j = await r.json();
      const translated = j && j.data && j.data.translations && j.data.translations[0] && j.data.translations[0].translatedText;
      return res.json({ translatedText: translated || q });
    }

    // Default: LibreTranslate (public instance). You can self-host LibreTranslate and configure TRANSLATE_PROVIDER=libre
    try {
      const r = await fetch('https://libretranslate.de/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ q, source, target, format: 'text' }),
      });
      const j = await r.json();
      return res.json({ translatedText: j.translatedText || q });
    } catch (e) {
      console.warn('LibreTranslate proxy failed', e);
      return res.json({ translatedText: q });
    }
  } catch (err) {
    console.error('Translate endpoint error', err);
    res.status(500).json({ error: 'translation error' });
  }
});

// POST /get-soil-and-crops
// body: { state, district, village }
app.post('/get-soil-and-crops', async (req, res) => {
  try {
    const { state, district, village } = req.body || {};
    if (!state || !district || !village) {
      return res.status(400).json({ error: 'Please provide state, district and village.' });
    }

    // Attempt model-based detection first (Hugging Face). If unavailable or fails,
    // fall back to the static lookup in soilData.json.
    let soilType = null;
    try {
      const prediction = await predictSoil(state, district, village);
      if (prediction && prediction.soil) {
        soilType = prediction.soil;
        console.log(`Model-predicted soil: ${soilType} (confidence ${prediction.confidence})`);
      }
    } catch (mErr) {
      console.warn('Model soil prediction failed, falling back to lookup:', mErr.message || mErr);
    }

    if (!soilType) {
      soilType = findSoilType(state, district, village);
    }

    if (!soilType) {
      return res.json({
        soilType: null,
        message: `Soil type not found for ${village}, ${district}, ${state}. Please choose a nearby village or contact local extension services.`
      });
    }

    // Build prompt for Gemini. Keep it simple and farmer-friendly.
    const prompt = `You are an experienced agriculture advisor in India. A farmer tells you the soil type is: ${soilType}.
Explain in very simple English what this soil means for farming.
List suitable crops for this soil in India (short list).
Give water requirement as one of: Low, Medium, High.
Mention the best growing season using Kharif / Rabi / Zaid (choose the best fit).
Give one short, actionable farming tip for small farmers.
Use very simple words and format the answer in short bullet points.`;

    // Send to Hugging Face API
    let aiResponse = '';
    // Prefer using Hugging Face to explain the soil if API key is present; otherwise
    // try existing Gemini client, then demo fallback.
    try {
      if (process.env.HF_API_KEY) {
        aiResponse = await explainSoilWithHF(prompt);
      } else {
        aiResponse = await askGemini(prompt);
      }
    } catch (gErr) {
      console.error('AI explanation error, using demo mode:', gErr.message || gErr);
      aiResponse = getDemoAdvice(soilType);
    }

    // Return structured response
    return res.json({
      soilType,
      ai: aiResponse
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log('Using Hugging Face API - make sure HF_API_KEY is set in backend/.env');
  console.log('Get your free API key at: https://huggingface.co/settings/tokens');
});

export default app;
