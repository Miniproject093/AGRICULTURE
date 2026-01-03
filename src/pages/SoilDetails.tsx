import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import PageHeader from '@/components/PageHeader';
import { useFarming } from '@/context/FarmingContext';
import { useTranslation } from '@/hooks/useTranslation';
import { getRecommendedCropsForSoil, getRecommendedCropsByLocation } from '@/data/indianLocations';
import { Leaf, Sprout, MapPin, AlertCircle } from 'lucide-react';
import { useLocation } from 'react-router-dom';

export default function SoilDetails() {
  const navigate = useNavigate();
  const { state, setSoilAdvice } = useFarming();
  const { t } = useTranslation();

  console.log("[SoilDetails] Current farming state:", state);
  console.log("[SoilDetails] Location:", state.location);
  
  const routerLocation = useLocation();

  // Try to get location from router navigation state first, then context, then localStorage
  const navState: any = (routerLocation && (routerLocation as any).state) || null;

  const contextSoilType = state.soilType || 'Unknown';
  const contextDistrict = state.location.district || '';
  const contextState = state.location.state || '';
  const contextVillage = state.location.village || '';
  
  // Determine final values with priority: nav state > context > localStorage
  let finalSoilType = contextSoilType;
  let finalDistrict = contextDistrict;
  let finalState = contextState;
  let finalVillage = contextVillage;

  if (navState) {
    // navigation state is most recent selection
    finalState = navState.state || finalState;
    finalDistrict = navState.district || finalDistrict;
    finalVillage = navState.village || finalVillage;
    finalSoilType = navState.soilType || finalSoilType;
  }

  if (!finalState || !finalDistrict || !finalVillage) {
    const savedData = localStorage.getItem('lastLocationData');
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        console.log("[SoilDetails] Using localStorage fallback:", parsed);
        finalState = finalState || parsed.state;
        finalDistrict = finalDistrict || parsed.district;
        finalVillage = finalVillage || parsed.village;
        finalSoilType = finalSoilType || parsed.soilType;
      } catch (e) {
        console.error("[SoilDetails] Error parsing localStorage:", e);
      }
    }
  }

  const soilType = finalSoilType || 'Unknown';
  const district = finalDistrict || 'Your District';
  const state_name = finalState || '';
  const village = finalVillage || '';
  const recommendedCrops = getRecommendedCropsByLocation(state_name, district, soilType);

  React.useEffect(() => {
    console.log("[SoilDetails] Component mounted/updated. State:", {
      state: state_name,
      district: district,
      village: village,
      soilType: soilType
    });
  }, [state_name, district, village, soilType]);

  // District specific notes for AP
  const districtNotesMap: Record<string, string> = {
    'Srikakulam': '📌 This district has both Red and Alluvial soils. Red soil areas are elevated, Alluvial in river plains.',
    'Vizianagaram': '📌 Pure Red soil region with excellent natural drainage. Best for crops requiring less water.',
    'Visakhapatnam': '📌 Coastal district with mixed Red and Laterite soils. Hilly terrain requires slope management.',
    'East Godavari': '📌 Delta region with highly fertile Alluvial soils. Access to canal irrigation for year-round farming.',
    'West Godavari': '📌 River basin with Alluvial soils. Good water availability from irrigation systems.',
    'Krishna': '📌 Mixed Alluvial and Black soils. Excellent for intensive agriculture with two crops per year.',
    'Guntur': '📌 Cotton belt with Black soils. Famous for cotton and spice production. Suitable for Rabi crops too.',
    'Prakasam': '📌 Mixed Red and Black soils. Coastal influence affects humidity and rainfall patterns.',
    'Nellore': '📌 Alluvial soil region. Suitable for rice cultivation and aquaculture due to water availability.',
    'Chittoor': '📌 Red and Laterite mix with hilly terrain. Requires terracing for slope management.',
    'Anantapur': '📌 Semi-arid Red soil region. Water conservation through rainwater harvesting is critical.',
    'Kurnool': '📌 Mixed Black and Red soils in semi-arid zone. Requires water management strategies.',
    'YSR Kadapa': '📌 Red soil on plateau. Semi-arid region with water scarcity challenges.'
  };

  const handleCheckAdvice = () => {
    // Complete advice mapping for all soil types
    const adviceMap: Record<string, string> = {
      'Black Soil': 'Black soil is dark, fertile, and holds water very well. Excellent for cotton, sorghum, and chickpea. Water requirement: Medium. Best seasons: Kharif (June-October) and Rabi (October-March). Tip: Black soil is sticky when wet - plant after rains. Add compost before planting to improve soil health.',
      'Red Soil': 'Red soil is found in southern regions and drains faster than black soil. Excellent for groundnut, millet, and cotton. Water requirement: Medium to High. Needs regular irrigation and mulching to retain moisture. Add organic matter and use drip irrigation for better results.',
      'Alluvial Soil': 'Alluvial soil is very fertile and light in color, found near rivers. Perfect for rice, wheat, and sugarcane. Water requirement: High for rice crops. Best for growing two crops per year - rice in Kharif and wheat in Rabi. Ensure good drainage and crop rotation.',
      'Laterite Soil': 'Laterite soil is hard and red/brown in color with low fertility. Good for cashew, coconut, and spices. Water requirement: High with good drainage needed. Add plenty of compost and organic matter. Use drip irrigation and maintain moisture during monsoon season.',
      'Sandy Soil': 'Sandy soil drains well but loses moisture quickly. Suitable for groundnut, melons, and vegetables with irrigation. Water requirement: High - needs frequent watering. Add organic matter to improve water holding capacity. Mulching is essential to prevent soil erosion.',
      'Mountain Soil': 'Mountain soil varies with elevation and climate. Good for apple, walnut, and temperate crops. Ideal temperature: 10-25°C. Rainfall: 100-200cm annually. Frost can be limiting in winter months. Use terracing to prevent erosion on slopes.',
      'Forest Soil': 'Forest soil is rich in organic matter but acidic. Suitable for ginger, turmeric, and tea. Water requirement: High with high humidity preferred. Best in monsoon season (June-September). Add lime to reduce acidity and improve drainage.',
      'Loamy Soil': 'Loamy soil is the most versatile and ideal for most crops including vegetables and pulses. Water requirement: Medium. Ideal temperature: 18-28°C. Rainfall: 60-100cm annually. Suitable for year-round farming with proper irrigation. This is the gardener\'s favorite soil type!',
      'Unknown': 'General farming advice: Check your soil type locally. Add compost or farmyard manure before planting. Use balanced NPK fertilizer. Maintain proper water management. Follow crop rotation practices for sustainable farming.'
    };

    const advice = adviceMap[soilType] || adviceMap['Unknown'];
    setSoilAdvice(advice);
    // Pass the resolved location into navigation state so Advice page can show exact district/village immediately
    navigate('/advice', { state: { state: finalState, district: finalDistrict, village: finalVillage, soilType } });
  };

  return (
    <div className="page-container animate-page-enter">
      <div className="content-wrapper min-h-screen">
        <PageHeader
          title={t('soil.details')}
          subtitle={t('soil.cropsForSoil')}
          currentStep={2}
          totalSteps={5}
        />

        <main className="py-8">
          <div className="max-w-4xl mx-auto space-y-6">
            
            {/* Location Display */}
            <Card className="shadow-elevated bg-blue-50 border-blue-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-blue-900">
                  <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                    <Leaf className="w-6 h-6 text-blue-600" />
                  </div>
                  <span>{t('soil.location')}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-sm text-blue-700 font-medium">{t('location.state')}</p>
                    <p className="text-lg font-bold text-blue-900 mt-1">{state_name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-blue-700 font-medium">{t('location.district')}</p>
                    <p className="text-lg font-bold text-blue-900 mt-1">{district}</p>
                  </div>
                  <div>
                    <p className="text-sm text-blue-700 font-medium">{t('location.village')}</p>
                    <p className="text-lg font-bold text-blue-900 mt-1">{village}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* Detected Soil Type */}
            <Card className="shadow-elevated">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Leaf className="w-6 h-6 text-primary" />
                  </div>
                  <span>{t('soil.detected')}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-6">
                  <p className="text-4xl font-bold text-primary mb-2">{soilType}</p>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm text-muted-foreground">Basic Characteristics</h4>
                    <ul className="list-disc pl-6 space-y-1 text-sm">
                      <li>Water holding: {soilType === 'Black Soil' ? 'High' : soilType === 'Sandy Soil' ? 'Low' : 'Medium'}</li>
                      <li>Fertility: {soilType === 'Alluvial Soil' ? 'High' : 'Moderate'}</li>
                      <li>Suitable climate: {soilType === 'Laterite Soil' ? 'Tropical, high rainfall' : 'Varies'}</li>
                    </ul>
                  </div>
                </div>
                
                {/* District-specific note */}
                {districtNotesMap[district] && (
                  <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                    <div className="flex gap-3">
                      <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-amber-900">{districtNotesMap[district]}</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Recommended Crops */}
            <Card className="shadow-elevated">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                    <Sprout className="w-6 h-6 text-green-600" />
                  </div>
                  <span>Recommended Crops for {soilType}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {recommendedCrops && recommendedCrops.length > 0 ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                    {recommendedCrops.map((crop) => (
                      <div
                        key={crop.name}
                        className="p-4 rounded-lg border border-green-200 bg-green-50 hover:bg-green-100 transition-colors"
                      >
                        <p className="font-semibold text-sm text-green-900">{crop.name}</p>
                        <p className="text-xs text-green-700 mt-1">{crop.description}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground">No specific crop recommendations available for this soil type.</p>
                )}
              </CardContent>
            </Card>

            {/* Navigation Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="outline"
                size="lg"
                onClick={handleCheckAdvice}
                className="flex-1"
              >
                {t('soil.viewAdvice')}
              </Button>
              <Button
                variant="hero"
                size="lg"
                onClick={() => navigate('/crop-selection')}
                className="flex-1 hover-lift btn-hover-glow"
              >
                {t('soil.selectCrop')}
              </Button>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}
