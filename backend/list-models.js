// Test to list available models
import 'dotenv/config';
import fetch from 'node-fetch';

async function listModels() {
  const apiKey = process.env.GEMINI_API_KEY;
  
  try {
    const url = `https://generativelanguage.googleapis.com/v1/models?key=${apiKey}`;
    const res = await fetch(url);
    const data = await res.json();
    
    console.log('Available models:');
    if (data.models) {
      data.models.forEach(m => {
        console.log(`- ${m.name}`);
      });
    } else {
      console.log(JSON.stringify(data, null, 2));
    }
  } catch (err) {
    console.error('Error:', err.message);
  }
}

listModels();
