import React from 'react';
import { Cloud, Calendar, Droplets, AlertCircle, MapPin, Lightbulb } from 'lucide-react';
import { getCropGuide, fetchLocalizedCropGuide, translateTextLibre } from '@/data/cropGuidance';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslation } from '@/hooks/useTranslation';
import { useNavigate, useLocation } from 'react-router-dom';
import { useFarming } from '@/context/FarmingContext';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export default function Advice() {
  const { state } = useFarming();
  const { language } = useLanguage();
  const { t } = useTranslation();

  const [localizedSelectedGuide, setLocalizedSelectedGuide] = React.useState<any | null>(null);
  const [localizedDistrictTips, setLocalizedDistrictTips] = React.useState<Record<string, string[]> | null>(null);

  const navigate = useNavigate();
  
  // Try to get values from router navigation state (highest priority), then context, then localStorage
  const routerLocation = useLocation();
  const navState: any = (routerLocation && (routerLocation as any).state) || null;

  let soilType = state.soilType || 'Unknown';
  let advice = state.soilAdvice || 'No advice available.';
  let district = state.location.district || '';
  let state_name = state.location.state || '';
  let village = state.location.village || '';

  // If navigation state provided (from SoilDetails), prefer it
  if (navState) {
    state_name = navState.state || state_name;
    district = navState.district || district;
    village = navState.village || village;
    soilType = navState.soilType || soilType;
  }

  // If still missing values, try localStorage fallback
  if (!state_name || !district || !village) {
    const savedData = localStorage.getItem('lastLocationData');
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        state_name = state_name || parsed.state;
        district = district || parsed.district;
        village = village || parsed.village;
        soilType = soilType || parsed.soilType;
      } catch (e) {
        console.error("[Advice] Error parsing localStorage:", e);
      }
    }
  }

  // District-specific recommendations for Andhra Pradesh
  const districtTipsMap: Record<string, string[]> = {
    'Srikakulam': [
      'Mix Red and Alluvial soils - check with local farmers',
      'Best for: Paddy and Groundnut combination',
      'Use drip irrigation for groundnut crops',
      'Harvest paddy before Rabi season for crop rotation'
    ],
    'Vizianagaram': [
      'Pure Red soil region - excellent drainage',
      'Best for: Millet and Groundnut farming',
      'Apply extra irrigation during dry months',
      'Mulching is essential to retain soil moisture'
    ],
    'Visakhapatnam': [
      'Mixed Red and Laterite soils - hilly terrain',
      'Best for: Paddy in plains and Cashew on slopes',
      'Practice contour farming on hillsides',
      'Avoid waterlogging in monsoon months'
    ],
    'East Godavari': [
      'Alluvial soil - highly fertile delta region',
      'Best for: Rice (Paddy) as primary crop',
      'Canal irrigation available - utilize it efficiently',
      'Sugarcane and Banana also suitable'
    ],
    'West Godavari': [
      'Alluvial soil - river basin with good water',
      'Best for: Paddy and Maize rotation',
      'Water management critical during monsoon',
      'Sugarcane yields high in this region'
    ],
    'Krishna': [
      'Mixed Alluvial and Black soils',
      'Best for: Paddy (Kharif) and Cotton (Rabi)',
      'Chilli cultivation also profitable',
      'Maintain field bunds to prevent water loss'
    ],
    'Guntur': [
      'Black soil region - cotton capital',
      'Best for: Cotton, Chilli, and Tobacco',
      'Suited for Rabi crops - wheat in winter',
      'Practice crop rotation with pulses'
    ],
    'Prakasam': [
      'Mixed Red and Black soils',
      'Best for: Groundnut and Pulses farming',
      'Coastal influence - check humidity levels',
      'Use organic farming for better yields'
    ],
    'Nellore': [
      'Alluvial soil - suitable for rice',
      'Best for: Paddy and Aquaculture',
      'Sugarcane also grows well here',
      'Ensure proper drainage in monsoon'
    ],
    'Chittoor': [
      'Red and Laterite mixed soils',
      'Best for: Groundnut and Mango orchards',
      'Hilly terrain - use terracing methods',
      'Pulses do well in Rabi season'
    ],
    'Anantapur': [
      'Red soil - semi-arid region',
      'Best for: Groundnut and Millet farming',
      'Water scarcity - use water harvesting',
      'Millets require minimal irrigation'
    ],
    'Kurnool': [
      'Black and Red soil mix',
      'Best for: Cotton and Sunflower crops',
      'Semi-arid - practice rainwater harvesting',
      'Sunflower is profitable cash crop'
    ],
    'YSR Kadapa': [
      'Red soil - semi-arid plateau',
      'Best for: Groundnut and Pulses',
      'Conserve moisture with mulching',
      'Tamarind and Castor also grow here'
    ]
  };

  const cropMap: Record<string, string[]> = {
    'Black Soil': ['Cotton', 'Sorghum', 'Maize', 'Chickpea'],
    'Red Soil': ['Groundnut', 'Millet', 'Cotton'],
    'Alluvial Soil': ['Rice', 'Wheat', 'Sugarcane'],
    'Laterite Soil': ['Cashew', 'Coconut'],
    'Sandy Soil': ['Groundnut', 'Melons'],
    'Mountain Soil': ['Apple', 'Walnut', 'Apricot'],
    'Forest Soil': ['Ginger', 'Turmeric', 'Tea'],
    'Loamy Soil': ['Vegetables', 'Pulses']
  };

  const waterMap: Record<string, string> = {
    'Black Soil': 'Medium',
    'Red Soil': 'Medium to High',
    'Alluvial Soil': 'High',
    'Laterite Soil': 'High',
    'Sandy Soil': 'High',
    'Mountain Soil': 'Medium',
    'Forest Soil': 'High',
    'Loamy Soil': 'Medium',
    'Unknown': 'Medium'
  };

  const plantingTimeMap: Record<string, string> = {
    'Black Soil': 'June-July (Kharif) and October-November (Rabi)',
    'Red Soil': 'May-June (Kharif) and September-October (Rabi)',
    'Alluvial Soil': 'June-July (Kharif) and October-November (Rabi)',
    'Laterite Soil': 'June-September (Monsoon season)',
    'Sandy Soil': 'June-July (Kharif) with irrigation',
    'Mountain Soil': 'April-May and September-October',
    'Forest Soil': 'May-June and September-October',
    'Loamy Soil': 'Year-round with proper irrigation',
    'Unknown': 'June-July and October-November'
  };

  const weatherConditionsMap: Record<string, string[]> = {
    'Black Soil': [
      'Ideal Temperature: 20-30°C',
      'Rainfall: 60-100 cm annually',
      'Best in: Monsoon and winter months',
      'Avoid: Excessive waterlogging'
    ],
    'Red Soil': [
      'Ideal Temperature: 22-30°C',
      'Rainfall: 50-75 cm annually',
      'Best in: Kharif and Rabi seasons',
      'Note: Needs regular irrigation'
    ],
    'Alluvial Soil': [
      'Ideal Temperature: 20-28°C',
      'Rainfall: 50-100 cm annually',
      'Best in: Monsoon and post-monsoon',
      'Note: Well-draining required'
    ],
    'Laterite Soil': [
      'Ideal Temperature: 24-32°C',
      'Rainfall: 150-250 cm annually',
      'Best in: Monsoon months (June-September)',
      'Note: High humidity suitable'
    ],
    'Sandy Soil': [
      'Ideal Temperature: 22-32°C',
      'Rainfall: 40-60 cm annually',
      'Best in: Kharif with irrigation',
      'Note: Frequent watering needed'
    ],
    'Mountain Soil': [
      'Ideal Temperature: 10-25°C',
      'Rainfall: 100-200 cm annually',
      'Best in: Spring and autumn',
      'Note: Frost can be limiting'
    ],
    'Forest Soil': [
      'Ideal Temperature: 20-28°C',
      'Rainfall: 150-300 cm annually',
      'Best in: Monsoon season',
      'Note: High moisture preferred'
    ],
    'Loamy Soil': [
      'Ideal Temperature: 18-28°C',
      'Rainfall: 60-100 cm annually',
      'Best in: Year-round (with irrigation)',
      'Note: Most versatile soil'
    ],
    'Unknown': [
      'Ideal Temperature: 20-30°C',
      'Rainfall: 60-100 cm annually',
      'Best in: Monsoon months',
      'Note: Check local weather patterns'
    ]
  };

  const crops = cropMap[soilType] || ['Vegetables', 'Pulses'];
  const waterRequirement = waterMap[soilType] || 'Medium';
  const plantingTime = plantingTimeMap[soilType] || 'June-July and October-November';
  const weatherConditions = weatherConditionsMap[soilType] || [];
  const districtTips = districtTipsMap[district] || [
    'Consult with local agricultural extension office',
    'Connect with neighboring farmers for region-specific tips',
    'Monitor weather patterns for your location',
    'Use local crop varieties suited to your area'
  ];

  React.useEffect(() => {
    let mounted = true;
    async function localize() {
      try {
        if (language && language !== 'en') {
          // Translate district tips map entry for the current district
          const originalTips = districtTipsMap[district] || [];
          const translated = await Promise.all(originalTips.map((t) => translateTextLibre(t, language)));
          if (mounted) setLocalizedDistrictTips({ [district]: translated });

          // Localize selected crop guide
          const sel = state.selectedCrop || '';
          if (sel) {
            const lg = await fetchLocalizedCropGuide(sel, language);
            if (mounted) setLocalizedSelectedGuide(lg);
          } else {
            setLocalizedSelectedGuide(null);
          }
        } else {
          if (mounted) {
            setLocalizedDistrictTips(null);
            setLocalizedSelectedGuide(null);
          }
        }
      } catch (e) {
        console.warn('[Advice] localization error', e);
      }
    }
    localize();
    return () => { mounted = false; };
  }, [language, district, state.selectedCrop]);

  const displayDistrictTips = localizedDistrictTips?.[district] || districtTips;

  const diseaseListFromLocalized = React.useMemo(() => {
    if (localizedSelectedGuide && localizedSelectedGuide.diseases) return localizedSelectedGuide.diseases;
    // fallback to English aggregation
    let diseaseList: { name: string; symptoms: string[]; remedies: string[] }[] = [];
    const selectedCrop = state.selectedCrop || '';
    if (selectedCrop) {
      const guide = getCropGuide(selectedCrop);
      if (guide && guide.diseases) diseaseList = guide.diseases;
    } else {
      const seen = new Set<string>();
      for (const c of crops) {
        const g = getCropGuide(c);
        if (g && g.diseases) {
          for (const d of g.diseases) {
            if (!seen.has(d.name)) {
              seen.add(d.name);
              diseaseList.push(d);
            }
          }
        }
      }
    }
    return diseaseList;
  }, [localizedSelectedGuide, state.selectedCrop, crops]);

  return (
    <div className="page-container">
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div />
          <div>
            <button className="btn-ghost text-sm text-gray-600" onClick={() => navigate(-1)}>← {t('common.back')}</button>
          </div>
        </div>
        {/* Location Card */}
        <Card className="shadow-elevated bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-7 h-7 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">{t('advice.yourLocation')}</p>
                <p className="text-2xl font-bold text-blue-900">{state_name} - {district}</p>
                {village && <p className="text-sm text-gray-700 mt-1">{t('location.village')}: {village}</p>}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Soil Type Card */}
        <Card className="shadow-elevated">
          <CardContent className="pt-6">
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-gray-600">{t('soil.detected')}</p>
              <p className="text-3xl font-bold text-blue-600">{soilType}</p>
            </div>
          </CardContent>
        </Card>

        {/* Main Advice Card */}
        <Card>
          <CardHeader>
            <CardTitle>{t('advice.soilAdviceCrops')}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold">{t('advice.soilAdvice')}</h3>
              <p className="mt-2 text-sm text-gray-700">{advice}</p>
            </div>

            <div>
              <h4 className="font-medium flex items-center gap-2">
                <Droplets className="w-4 h-4 text-blue-600" />
                {t('crop.waterNeeds')}
              </h4>
              <p className="text-sm mt-2">{waterRequirement}</p>
            </div>

            <div>
              <h4 className="font-medium">{t('advice.fertilizerSuggestions')}</h4>
              <ul className="list-disc pl-6 mt-2 text-sm space-y-1">
                <li>{t('advice.addCompost')}</li>
                <li>{t('advice.useNPK')}</li>
                <li>{t('advice.addOrganic')}</li>
              </ul>
            </div>

            <div>
              <h4 className="font-medium">{t('advice.dosDonts')}</h4>
              <ul className="list-disc pl-6 mt-2 text-sm space-y-1">
                <li>{t('advice.doCropRotation')}</li>
                <li>{t('advice.doMoisture')}</li>
                <li>{t('advice.dontOverwater')}</li>
                <li>{t('advice.dontExcess')}</li>
              </ul>
            </div>

            <div>
              <h4 className="font-medium">{t('advice.suitableCrops')}</h4>
              <div className="grid grid-cols-2 gap-3 mt-3">
                {crops.map((c) => (
                  <div key={c} className="p-3 border rounded bg-green-50 text-sm font-medium text-center">
                    {c}
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Planting Time Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-green-600" />
              {t('advice.bestPlanting')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <p className="text-sm text-green-900 font-semibold">{plantingTime}</p>
              <p className="text-xs text-green-700 mt-2">
                ℹ️ {t('advice.plantingNote')}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Weather Conditions Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Cloud className="w-5 h-5 text-cyan-600" />
              {t('advice.weatherConditions')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {weatherConditions.map((condition, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                  <AlertCircle className="w-4 h-4 text-cyan-600 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-gray-700">{condition}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Diseases & Remedies Card */}
        <Card className="border-red-200 shadow-lg bg-red-50">
          <CardHeader className="bg-red-50">
            <CardTitle className="flex items-center gap-2 text-red-800">{t('advice.diseasesRemedies')}</CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            {(!diseaseListFromLocalized || diseaseListFromLocalized.length === 0) ? (
              <p className="text-sm text-muted-foreground">{t('advice.noDiseaseData')}</p>
            ) : (
              <div className="space-y-3">
                {diseaseListFromLocalized.map((d, idx) => (
                  <div key={d.name} className="p-3 bg-white rounded-lg border border-red-100">
                    <h4 className="font-semibold text-sm text-red-800 mb-2">{d.name}</h4>
                    <p className="text-xs font-medium text-muted-foreground">{t('advice.symptoms')}</p>
                    <ul className="list-disc pl-5 text-sm my-2">
                      {d.symptoms.map((s, i) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ul>
                    <p className="text-xs font-medium text-muted-foreground">{t('advice.remedies')}</p>
                    <ol className="list-decimal pl-5 text-sm my-2">
                      {d.remedies.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* District-Specific Tips Card */}
        <Card className="border-green-200 shadow-lg">
          <CardHeader className="bg-green-50">
            <CardTitle className="flex items-center gap-2 text-green-800">
              <Lightbulb className="w-5 h-5 text-green-600" />
              Tips for {district} District
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
                <div className="space-y-3">
              {displayDistrictTips.map((tip, idx) => (
                <div key={idx} className="flex items-start gap-3 p-4 bg-green-50 rounded-lg border border-green-200 hover:bg-green-100 transition-colors">
                  <div className="w-6 h-6 rounded-full bg-green-600 text-white flex items-center justify-center flex-shrink-0 text-sm font-bold">
                    {idx + 1}
                  </div>
                  <p className="text-sm text-gray-800 font-medium">{tip}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pro Tips Card */}
        <Card>
          <CardHeader>
            <CardTitle>🌱 General Pro Tips for Better Yield</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc pl-6 space-y-2 text-sm">
              <li>Plan your planting schedule 2-3 weeks before sowing.</li>
              <li>Check weather forecast before starting irrigation.</li>
              <li>Use drip irrigation to save water and reduce disease.</li>
              <li>Practice crop rotation to maintain soil fertility.</li>
              <li>Monitor soil moisture regularly during growing season.</li>
              <li>Use organic methods for pest and disease management when possible.</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
