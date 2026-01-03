// Test Hugging Face API integration
import 'dotenv/config';
import fetch from 'node-fetch';

async function testHuggingFaceAPI() {
  const apiKey = process.env.HF_API_KEY;
  
  if (!apiKey) {
    console.log('❌ HF_API_KEY not set in .env');
    console.log('Please follow the setup guide in HUGGINGFACE_SETUP.md');
    process.exit(1);
  }

  console.log('Testing Hugging Face API...');
  console.log('Token:', apiKey.substring(0, 10) + '...');

  const url = 'https://router.huggingface.co/completion';
  const prompt = 'What is black soil? Reply in 2 sentences.';

  const body = {
    inputs: prompt,
    parameters: {
      max_length: 256,
      temperature: 0.2
    }
  };

  try {
    console.log('\nSending request to Hugging Face...');
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(body)
    });

    console.log('Response status:', res.status);

    const data = await res.json();

    if (res.ok) {
      console.log('\n✅ API Working! Response:');
      if (Array.isArray(data) && data[0]) {
        let text = data[0].generated_text;
        // Remove the input prompt
        text = text.replace(prompt, '').trim();
        console.log(text);
      }
    } else {
      console.log('\n❌ API Error:');
      console.log(JSON.stringify(data, null, 2));
    }
  } catch (err) {
    console.error('\n❌ Request failed:', err.message);
  }
}

testHuggingFaceAPI();
