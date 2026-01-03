import fetch from 'node-fetch';

const HF_MODEL = process.env.HF_MODEL || 'google/flan-t5-large';
const HF_ENDPOINT = `https://api-inference.huggingface.co/models/${HF_MODEL}`;

// Predict soil type from location using a Hugging Face model.
// Returns: { soil: string, confidence: number } or null on failure / no key.
export async function predictSoil(state, district, village) {
  const key = process.env.HF_API_KEY;
  if (!key) return null;

  const prompt = `You are an expert agronomist. Given the following location details, choose the most likely predominant soil type in simple English from this set: Black Soil, Alluvial Soil, Sandy Soil, Red Soil, Laterite Soil, Mountain Soil, Forest Soil, Loamy Soil. Respond ONLY with a JSON object exactly like {"soil":"<Soil Name>","confidence":<number 0-100>}.
State: ${state}
District: ${district}
Village: ${village}`;

  try {
    const resp = await fetch(HF_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ inputs: prompt, options: { wait_for_model: true } }),
    });

    if (!resp.ok) {
      const txt = await resp.text();
      throw new Error(`HF API error ${resp.status}: ${txt}`);
    }

    const data = await resp.json();

    // The HF inference API may return an array or object depending on model.
    let text = '';
    if (Array.isArray(data)) {
      if (data[0] && (data[0].generated_text || data[0].generated_text === '')) {
        text = data[0].generated_text;
      } else if (typeof data[0] === 'string') {
        text = data[0];
      }
    } else if (typeof data === 'object') {
      // Some models return { generated_text: '...' }
      if (data.generated_text) text = data.generated_text;
      else if (data[0] && data[0].generated_text) text = data[0].generated_text;
      else text = JSON.stringify(data);
    } else if (typeof data === 'string') {
      text = data;
    }

    // Try to parse JSON from model output
    try {
      const parsed = JSON.parse(text.trim());
      if (parsed && parsed.soil) {
        return { soil: parsed.soil, confidence: Number(parsed.confidence) || 0 };
      }
    } catch (e) {
      // Not strict JSON — attempt to extract soil name and a number
      const soilMatch = text.match(/(Black Soil|Alluvial Soil|Sandy Soil|Red Soil|Laterite Soil|Mountain Soil|Forest Soil|Loamy Soil)/i);
      const confMatch = text.match(/(\d{1,3})\s*%?/);
      if (soilMatch) {
        return { soil: soilMatch[0].replace(/\s+$/,'').replace(/\s+/g,' ').trim(), confidence: confMatch ? Number(confMatch[1]) : 0 };
      }
    }

    return null;
  } catch (err) {
    console.error('predictSoil error:', err.message || err);
    return null;
  }
}

export async function explainSoilWithHF(prompt) {
  const key = process.env.HF_API_KEY;
  if (!key) throw new Error('HF_API_KEY not set');

  const resp = await fetch(HF_ENDPOINT, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ inputs: prompt, options: { wait_for_model: true } }),
  });

  if (!resp.ok) {
    const txt = await resp.text();
    throw new Error(`HF API error ${resp.status}: ${txt}`);
  }

  const data = await resp.json();
  if (Array.isArray(data) && data[0] && data[0].generated_text) return data[0].generated_text;
  if (data.generated_text) return data.generated_text;
  if (typeof data === 'string') return data;
  return JSON.stringify(data);
}

export default { predictSoil, explainSoilWithHF };
