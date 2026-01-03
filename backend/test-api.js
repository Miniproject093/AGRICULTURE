// Quick test script to verify Gemini API connection
import 'dotenv/config';
import fetch from 'node-fetch';

async function testGeminiAPI() {
  const apiKey = process.env.GEMINI_API_KEY;
  console.log('Testing Gemini API with key:', apiKey ? apiKey.substring(0, 10) + '...' : 'NOT SET');

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

  const body = {
    contents: [
      {
        parts: [
          {
            text: "What is black soil? Reply in 2 sentences."
          }
        ]
      }
    ],
    generationConfig: {
      temperature: 0.2,
      maxOutputTokens: 256
    }
  };

  try {
    console.log('Sending request to:', url.split('?')[0] + '?key=***');
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(body)
    });

    console.log('Response status:', res.status);
    const data = await res.json();

    if (res.ok) {
      console.log('✅ API Success!');
      console.log('Response:', JSON.stringify(data, null, 2).substring(0, 500));
    } else {
      console.log('❌ API Error:');
      console.log(JSON.stringify(data, null, 2));
    }
  } catch (err) {
    console.error('❌ Request failed:', err.message);
  }
}

testGeminiAPI();
