import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import PageHeader from '@/components/PageHeader';
import { useFarming } from '@/context/FarmingContext';
import { useTranslation } from '@/hooks/useTranslation';
import { getCropGuide, assessCropSuitability, ForecastMonth, fetchLocalizedCropGuide } from '@/data/cropGuidance';
import { useLanguage } from '@/context/LanguageContext';
import { Droplets, Thermometer, Calendar, TrendingUp, CheckCircle, AlertCircle, Lightbulb, Bug, MapPin, Info } from 'lucide-react';

export default function CropGuidance() {
  const navigate = useNavigate();
  const { state } = useFarming();
  const { t } = useTranslation();
  const cropName = state.selectedCrop || 'Unknown Crop';
  const guide = getCropGuide(cropName);
  const { language } = useLanguage();
  const [localizedGuide, setLocalizedGuide] = React.useState<typeof guide | null>(null);
  const [localizing, setLocalizing] = React.useState(false);
  const displayGuide = localizedGuide || guide;
  
  // Get district from context or localStorage fallback
  let displayDistrict = state.location.district || '';
  let displayState = state.location.state || '';
  
  if (!displayState || !displayDistrict) {
    const savedData = localStorage.getItem('lastLocationData');
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        displayState = displayState || parsed.state;
        displayDistrict = displayDistrict || parsed.district;
      } catch (e) {
        console.error("[CropGuidance] Error parsing localStorage:", e);
      }
    }
  }
  
  // Use the actual district for map lookups (from context)
  const district = state.location.district || '';
  const state_name = state.location.state || '';

  // Upcoming 6-month forecast (load from localStorage). Use state so UI updates when set.
  const [upcomingForecast, setUpcomingForecast] = React.useState<ForecastMonth[] | null>(null);

  React.useEffect(() => {
    try {
      const raw = localStorage.getItem('upcomingForecast');
      if (raw) setUpcomingForecast(JSON.parse(raw) as ForecastMonth[]);
    } catch (e) {
      console.warn('[CropGuidance] invalid upcomingForecast in localStorage');
    }
  }, []);

  const suitability = upcomingForecast ? assessCropSuitability(cropName, upcomingForecast) : null;

  // Load localized guide when language or crop changes
  React.useEffect(() => {
    let mounted = true;
    async function load() {
      if (!cropName || cropName === 'Unknown Crop') return;
      setLocalizing(true);
      try {
        const lg = await fetchLocalizedCropGuide(cropName, language);
        if (mounted) setLocalizedGuide(lg);
      } catch (e) {
        console.warn('[CropGuidance] localization failed', e);
      } finally {
        if (mounted) setLocalizing(false);
      }
    }
    load();
    return () => { mounted = false; };
  }, [cropName, language]);

  // Location-specific tips for crops in AP districts
  const districtCropTipsMap: Record<string, Record<string, string[]>> = {
    'Srikakulam': {
      'Paddy': ['Use coastal-friendly rice varieties', 'Salt water intrusion control in coastal areas', 'Plant during June-July for Kharif'],
      'Groundnut': ['Choose drought-tolerant varieties', 'Use drip irrigation for better yield', 'Harvest before Northeast monsoon']
    },
    'Vizianagaram': {
      'Millet': ['Ideal crop for this Red soil region', 'Requires minimal water and fertilizer', 'Harvest during November-December'],
      'Groundnut': ['Red soil is perfect for groundnuts', 'Apply extra irrigation in dry months', 'Use organic pest management']
    },
    'Visakhapatnam': {
      'Cashew': ['Suited to hillsides and well-drained soils', 'Plant on slopes to prevent erosion', 'Takes 5-6 years to produce'],
      'Paddy': ['Grow in plains with good irrigation', 'Use flood water management techniques', 'Avoid waterlogging on slopes']
    },
    'East Godavari': {
      'Paddy': ['Delta region - most fertile for rice', 'Use canal irrigation available here', 'Two crops possible - Kharif and Rabi'],
      'Sugarcane': ['Excellent sugar content in this region', 'Use drip irrigation for efficiency', 'Harvest after 10-14 months']
    },
    'West Godavari': {
      'Paddy': ['High fertility Alluvial soils', 'Manage water carefully in monsoon', 'Crop rotation with maize recommended'],
      'Maize': ['Grows well in this region', 'Plant in June for Kharif season', 'Rotate with paddy for soil health']
    },
    'Krishna': {
      'Cotton': ['Black soil cotton belt', 'Plant in June for Kharif season', 'Use drip irrigation system'],
      'Paddy': ['Grow in low areas with Alluvial soils', 'Both Kharif and Rabi possible', 'Maintain field bunds']
    },
    'Guntur': {
      'Cotton': ['Most profitable in this district', 'Use improved varieties for better yield', 'Pest management is crucial'],
      'Chilli': ['High market demand crop', 'Requires good water management', 'Plant in May-June']
    },
    'Prakasam': {
      'Groundnut': ['Suited to Red soils here', 'Use organic farming for better price', 'Harvest in November-December'],
      'Pulses': ['Profitable alternative crop', 'Crop rotation with groundnut recommended', 'Requires less water']
    },
    'Nellore': {
      'Paddy': ['Primary crop in this region', 'Good water availability for irrigation', 'Year-round farming possible'],
      'Sugarcane': ['Profitable crop for this region', 'Use efficient irrigation methods', 'High yields achievable']
    },
    'Chittoor': {
      'Groundnut': ['Suitable for Red soils and slopes', 'Use terracing on hillsides', 'Drought-resistant variety recommended'],
      'Mango': ['Orchard crop suited to this region', 'Long-term income source', 'Requires 5-6 years for production']
    },
    'Anantapur': {
      'Groundnut': ['Semi-arid crop for this region', 'Water harvesting essential', 'Low-cost farming approach'],
      'Millet': ['Drought-resistant traditional crop', 'Needs minimal irrigation', 'Good market value']
    },
    'Kurnool': {
      'Cotton': ['Suited to Black soils here', 'Plant in June-July', 'Pest monitoring critical'],
      'Sunflower': ['Profitable cash crop', 'Plant in September-October', 'Requires 80-90 days']
    },
    'YSR Kadapa': {
      'Groundnut': ['Red soil region', 'Semi-arid climate crop', 'Use improved varieties'],
      'Pulses': ['Sustainable crop option', 'Helps soil conservation', 'Good market value']
    }
  };

  if (!guide) {
    return (
      <div className="page-container">
        <div className="max-w-lg mx-auto p-6">
          <Card>
            <CardContent className="p-8 text-center">
              <p className="text-lg font-semibold text-muted-foreground mb-4">
                {t('crop.noGuidance')} {cropName}
              </p>
              <Button onClick={() => navigate('/crop-selection')}>{t('crop.selectAnother')}</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container animate-page-enter">
      <div className="content-wrapper min-h-screen">
        <PageHeader
          title={`${displayGuide?.name} ${t('crop.guide')}`}
          subtitle={t('crop.completeGuidance')}
          currentStep={3}
          totalSteps={5}
        />

        <div className="max-w-4xl mx-auto mt-2 mb-4 flex">
          <button className="btn-ghost text-sm text-gray-600" onClick={() => navigate(-1)}>← {t('common.back')}</button>
          {localizing && <span className="ml-4 text-sm text-gray-500">{t('crop.translating')}</span>}
        </div>

        <main className="py-8">
          <div className="max-w-4xl mx-auto space-y-6">
            
            {/* Location Context Card */}
            <Card className="shadow-lg bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">{t('crop.guidanceFor')} {displayState} - {displayDistrict}</p>
                    <p className="text-xl font-bold text-blue-900">{t('crop.growing')} {cropName}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* Main Description */}
            <Card className="shadow-elevated">
              <CardHeader>
                <CardTitle className="text-2xl text-primary">{displayGuide?.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg text-foreground mb-4">{(localizedGuide || guide).description}</p>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                    <div className="flex items-center gap-2 mb-2">
                      <Droplets className="w-5 h-5 text-primary" />
                      <span className="font-semibold">{t('crop.waterNeeds')}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{(localizedGuide || guide).waterNeeds}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
                    <div className="flex items-center gap-2 mb-2">
                      <Thermometer className="w-5 h-5 text-blue-600" />
                      <span className="font-semibold">{t('crop.temperature')}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{(localizedGuide || guide).temperature}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-green-50 border border-green-200">
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="w-5 h-5 text-green-600" />
                      <span className="font-semibold">{t('crop.duration')}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{(localizedGuide || guide).harvestDays}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-amber-50 border border-amber-200">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="w-5 h-5 text-amber-600" />
                      <span className="font-semibold">{t('crop.yield')}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{(localizedGuide || guide).yield}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Season & Soil */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">{t('crop.bestSeasons')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {displayGuide?.seasons?.map((season) => (
                      <div key={season} className="p-3 bg-secondary rounded-lg text-sm font-medium">
                        {season}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">{t('crop.suitableSoil')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {displayGuide?.soilType?.map((soil) => (
                      <div key={soil} className="p-3 bg-secondary rounded-lg text-sm font-medium">
                        {soil}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Fertilizer */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">{t('crop.fertilizer')}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-base font-semibold text-primary mb-2">{t('crop.npkDosage')}:</p>
                <p className="text-lg font-bold text-foreground">{displayGuide?.fertilizer}</p>
              </CardContent>
            </Card>

            {/* Do's and Don'ts */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="border-green-200 bg-green-50/30">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2 text-green-700">
                    <CheckCircle className="w-5 h-5" />
                    {t('crop.dos')}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {displayGuide?.doList?.map((item, idx) => (
                      <li key={idx} className="flex gap-3 text-sm">
                        <span className="text-green-600 font-bold">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-red-200 bg-red-50/30">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2 text-red-700">
                    <AlertCircle className="w-5 h-5" />
                    {t('crop.donts')}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {displayGuide?.dontList?.map((item, idx) => (
                      <li key={idx} className="flex gap-3 text-sm">
                        <span className="text-red-600 font-bold">✕</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Tips */}
            <Card className="border-blue-200 bg-blue-50/30">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2 text-blue-700">
                  <Lightbulb className="w-5 h-5" />
                  Farming Tips
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {displayGuide?.tips?.map((tip, idx) => (
                    <li key={idx} className="flex gap-3 text-sm">
                      <span className="text-blue-600">•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Pests & Control */}
            <Card className="border-orange-200 bg-orange-50/30">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2 text-orange-700">
                  <Bug className="w-5 h-5" />
                  Common Pests & Control Measures
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <p className="font-semibold text-sm text-foreground mb-2">Pests:</p>
                  <div className="flex flex-wrap gap-2">
                    {displayGuide?.pests?.map((pest) => (
                      <span key={pest} className="px-3 py-1 bg-orange-100 text-orange-900 rounded-full text-sm font-medium">
                        {pest}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="font-semibold text-sm text-foreground mb-2">Control Measures:</p>
                  <ul className="space-y-2">
                    {displayGuide?.controlMeasures?.map((measure, idx) => (
                      <li key={idx} className="flex gap-3 text-sm">
                        <span className="text-orange-600">→</span>
                        <span>{measure}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Suitability for next 6 months */}
            <Card className="border-indigo-200 bg-indigo-50/40">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2 text-indigo-700">
                  <Info className="w-5 h-5" />
                  Suitability for Next 6 Months
                </CardTitle>
              </CardHeader>
              <CardContent>
                {!upcomingForecast && (
                  <div className="text-sm text-muted-foreground">
                    No upcoming forecast found.
                    <div className="mt-2">
                      <button
                        className="px-3 py-2 bg-primary text-white rounded mr-3"
                        onClick={() => {
                          const demo = [
                            { month: 'Dec', avgTemp: 25, rainfallMM: 100 },
                            { month: 'Jan', avgTemp: 24, rainfallMM: 20 },
                            { month: 'Feb', avgTemp: 27, rainfallMM: 10 },
                            { month: 'Mar', avgTemp: 30, rainfallMM: 5 },
                            { month: 'Apr', avgTemp: 32, rainfallMM: 2 },
                            { month: 'May', avgTemp: 33, rainfallMM: 0 },
                          ];
                          try {
                            localStorage.setItem('upcomingForecast', JSON.stringify(demo));
                            setUpcomingForecast(demo);
                          } catch (e) {
                            console.warn('[CropGuidance] could not save demo forecast', e);
                          }
                        }}
                      >
                        Load Demo Forecast
                      </button>
                      <button
                        className="px-3 py-2 border rounded"
                        onClick={() => {
                          try {
                            localStorage.removeItem('upcomingForecast');
                            setUpcomingForecast(null);
                          } catch (e) {}
                        }}
                      >
                        Clear Forecast
                      </button>
                    </div>
                  </div>
                )}

                {upcomingForecast && suitability && (
                  <div>
                    <p className={`font-semibold ${suitability.suitable ? 'text-green-700' : 'text-red-700'}`}>
                      {suitability.suitable ? 'Suitable' : 'Not Suitable'} ({suitability.score}%)
                    </p>
                    {suitability.reasons && suitability.reasons.length > 0 && (
                      <ul className="mt-2 list-disc pl-5 text-sm">
                        {suitability.reasons.map((r, i) => (
                          <li key={i}>{r}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Diseases & Remedies */}
            {displayGuide?.diseases && displayGuide.diseases.length > 0 && (
              <Card className="border-red-200 bg-red-50/30">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2 text-red-700">
                    <AlertCircle className="w-5 h-5" />
                    Diseases & Remedies
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {displayGuide!.diseases!.map((disease) => (
                      <div key={disease.name} className="p-3 bg-white rounded-lg border border-red-100">
                        <h4 className="font-semibold text-sm text-red-800 mb-2">{disease.name}</h4>
                        <div className="mb-2">
                          <p className="text-xs font-medium text-muted-foreground">Symptoms</p>
                          <ul className="list-disc pl-5 text-sm mt-1">
                            {disease.symptoms.map((s, i) => (
                              <li key={i}>{s}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-muted-foreground">Solutions / Remedies</p>
                          <ul className="list-decimal pl-5 text-sm mt-1">
                            {disease.remedies.map((r, i) => (
                              <li key={i}>{r}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* District-Specific Tips Card */}
            {districtCropTipsMap[district] && districtCropTipsMap[district][cropName] && (
              <Card className="border-green-300 shadow-lg bg-green-50">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2 text-green-800">
                    <Info className="w-5 h-5" />
                    Tips for Growing {cropName} in {district}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {districtCropTipsMap[district][cropName].map((tip, idx) => (
                      <li key={idx} className="flex gap-3 p-3 bg-white rounded-lg border border-green-200">
                        <span className="text-green-600 font-bold text-lg flex-shrink-0">{idx + 1}</span>
                        <span className="text-sm text-gray-800 font-medium">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            {/* Navigation */}
            <div className="flex gap-4 mt-8">
              <Button
                variant="outline"
                onClick={() => navigate('/crop-selection')}
                className="flex-1"
              >
                Select Another Crop
              </Button>
              <Button
                onClick={() => navigate('/season-selection')}
                className="flex-1"
              >
                Continue to Season Selection
              </Button>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}
