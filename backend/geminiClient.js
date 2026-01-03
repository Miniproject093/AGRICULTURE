// Hugging Face Inference API client
// Uses environment variable HF_API_KEY for authentication
// Completely free with no quota limits!

import fetch from 'node-fetch';

export async function askGemini(promptText) {
  const apiKey = process.env.HF_API_KEY;
  if (!apiKey) throw new Error('HF_API_KEY not set in environment');

  // Hugging Face text generation inference
  // Using a free, powerful open-source model
  const url = 'https://router.huggingface.co/completion';

  const body = {
    inputs: promptText,
    parameters: {
      max_length: 512,
      temperature: 0.2
    }
  };

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(body)
    });

    if (!res.ok) {
      const txt = await res.text();
      throw new Error(`Hugging Face API error: ${res.status} ${txt}`);
    }

    const data = await res.json();

    // Extract text from Hugging Face response
    // Response structure varies by endpoint
    let message = null;
    
    if (data.generated_text) {
      message = data.generated_text;
    } else if (Array.isArray(data) && data[0] && data[0].generated_text) {
      message = data[0].generated_text;
    } else if (data.choices && data.choices[0] && data.choices[0].text) {
      message = data.choices[0].text;
    }

    if (message && message.includes(promptText)) {
      message = message.replace(promptText, '').trim();
    }

    if (!message) {
      message = 'No response from Hugging Face API';
    }

    return message;
  } catch (err) {
    console.error('Hugging Face API call failed:', err);
    throw err;
  }
}