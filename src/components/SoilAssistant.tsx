import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface LocationData {
  states: {
    [state: string]: {
      [district: string]: {
        [village: string]: string;
      };
    };
  };
}

export default function SoilAssistant() {
  const [locations, setLocations] = useState<LocationData>({ states: {} });
  const [state, setState] = useState('');
  const [district, setDistrict] = useState('');
  const [village, setVillage] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState('');
  const [locationsLoaded, setLocationsLoaded] = useState(false);

  // Fetch available locations from backend on component mount
  useEffect(() => {
    async function fetchLocations() {
      try {
        console.log('Fetching locations from /get-locations...');
        const resp = await fetch('http://localhost:3001/get-locations');
        const data = await resp.json();
        console.log('Locations loaded:', data);
        setLocations(data);
        
        // Set initial state to first available option
        if (data.states && Object.keys(data.states).length > 0) {
          const firstState = Object.keys(data.states)[0];
          setState(firstState);
          const firstDistrict = Object.keys(data.states[firstState])[0];
          setDistrict(firstDistrict);
          const firstVillage = Object.keys(data.states[firstState][firstDistrict])[0];
          setVillage(firstVillage);
          console.log('Initial values set:', firstState, firstDistrict, firstVillage);
        }
      } catch (err) {
        console.error('Failed to fetch locations:', err);
        setError('Could not load locations from server. Make sure backend is running on port 3001.');
      } finally {
        setLocationsLoaded(true);
      }
    }
    fetchLocations();
  }, []);

  // Handler: when user changes state, update district and village to first available
  const handleStateChange = (newState: string) => {
    setState(newState);
    const firstDistrict = Object.keys(locations.states[newState])[0];
    setDistrict(firstDistrict);
    const firstVillage = Object.keys(locations.states[newState][firstDistrict])[0];
    setVillage(firstVillage);
  };

  // Handler: when user changes district, update village to first available
  const handleDistrictChange = (newDistrict: string) => {
    setDistrict(newDistrict);
    const firstVillage = Object.keys(locations.states[state][newDistrict])[0];
    setVillage(firstVillage);
  };

  async function submit() {
    setLoading(true);
    setError('');
    setResult(null);
    try {
      console.log('Submitting:', { state, district, village });
      const resp = await fetch('http://localhost:3001/get-soil-and-crops', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ state, district, village })
      });
      const data = await resp.json();
      console.log('Response:', data);
      if (!resp.ok) {
        setError(data.error || 'Server error');
      } else {
        setResult(data);
      }
    } catch (err: any) {
      console.error('Error:', err);
      setError('Could not reach server. Make sure backend is running.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-blue-50 p-8">
      <div style={{ maxWidth: 700, margin: '0 auto' }}>
        <Card className="shadow-lg">
          <CardHeader className="bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-t-lg">
            <CardTitle>Personal Learning Assistant - Agriculture</CardTitle>
            <CardDescription className="text-green-100">
              Get farming advice based on your soil type
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-6">
            {!locationsLoaded && <p className="text-center text-gray-600">Loading locations...</p>}

            {locationsLoaded && Object.keys(locations.states).length === 0 && (
              <p className="text-center text-orange-600">No location data available.</p>
            )}

            {locationsLoaded && Object.keys(locations.states).length > 0 && (
              <div className="space-y-6">
                {/* State Selector */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
                  <select
                    value={state}
                    onChange={(e) => handleStateChange(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
                  >
                    {Object.keys(locations.states).map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                {/* District Selector */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">District</label>
                  <select
                    value={district}
                    onChange={(e) => handleDistrictChange(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
                  >
                    {Object.keys(locations.states[state] || {}).map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Village Selector */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Village / City</label>
                  <select
                    value={village}
                    onChange={(e) => setVillage(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
                  >
                    {Object.keys(locations.states[state]?.[district] || {}).map((v) => (
                      <option key={v} value={v}>
                        {v}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Get Advice Button */}
                <Button
                  onClick={submit}
                  disabled={loading}
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-md font-medium"
                >
                  {loading ? 'Getting advice...' : 'Get Advice'}
                </Button>
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-md text-red-700">
                {error}
              </div>
            )}

            {/* Results */}
            {result && (
              <div className="mt-8 space-y-4">
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <h3 className="font-semibold text-blue-900 mb-2">Soil Type</h3>
                  <p className="text-blue-800">{result.soilType || 'Not found'}</p>
                </div>

                {result.ai && (
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                    <h3 className="font-semibold text-green-900 mb-2">Farming Advice</h3>
                    <div className="text-green-800 whitespace-pre-wrap text-sm leading-relaxed">
                      {result.ai}
                    </div>
                  </div>
                )}

                {result.message && !result.ai && (
                  <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-yellow-800">
                    {result.message}
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
