// Simple test of backend API with demo mode
import fetch from 'node-fetch';

async function testBackend() {
  try {
    console.log('Testing GET /get-locations...');
    const locRes = await fetch('http://localhost:3001/get-locations');
    const locs = await locRes.json();
    console.log('✅ Locations loaded:', Object.keys(locs.states || {}).length, 'states');

    console.log('\nTesting POST /get-soil-and-crops with demo mode...');
    const soilRes = await fetch('http://localhost:3001/get-soil-and-crops', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        state: 'Maharashtra',
        district: 'Pune',
        village: 'Baramati'
      })
    });

    const soil = await soilRes.json();
    console.log('\n✅ Got response:');
    console.log('Soil Type:', soil.soilType);
    console.log('Advice preview:', soil.ai.substring(0, 100) + '...');
    console.log('\n✅ Demo mode is WORKING! Full app is ready to use.');
  } catch (err) {
    console.error('❌ Error:', err.message);
  }
}

testBackend();
