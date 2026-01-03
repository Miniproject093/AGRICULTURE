import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useTranslation } from "@/hooks/useTranslation";
import { useLanguage } from "@/context/LanguageContext";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import PageHeader from "@/components/PageHeader";
import { useFarming } from "@/context/FarmingContext";
import { indianStates, indianDistricts, getSoilTypeByLocation, getVillagesByLocation, loadVillagesFromCSV } from "@/data/indianLocations";
import { getLocalizedStates, getLocalizedDistricts, teluguToEnglishState, englishToTeluguState } from "@/lib/localizationUtils";

const LocationSelection = () => {
  const navigate = useNavigate();
  const { state: farmingState, setLocation, setSoilType } = useFarming();
  const { t } = useTranslation();
  const { language } = useLanguage();
  const [backendVillageDetails, setBackendVillageDetails] = useState<Record<string, any>>({});
  
  useEffect(() => {
    loadVillagesFromCSV().catch(() => {});
  }, []);

  // Fetch village details from backend when language changes (backend may include extra info)
  useEffect(() => {
    const apiBase = (window as any).__APP_API_URL || 'http://localhost:3001';
    const url = `${apiBase}/get-locations?lang=${language}`;
    let mounted = true;
    fetch(url)
      .then((r) => r.json())
      .then((j) => {
        if (!mounted) return;
        // backend returns villageDetails keyed by English village name
        setBackendVillageDetails(j.villageDetails || {});
      })
      .catch(() => {
        if (!mounted) return;
        setBackendVillageDetails({});
      });
    return () => { mounted = false; };
  }, [language]);
  
  const [selectedState, setSelectedState] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [selectedVillage, setSelectedVillage] = useState('');
  const [displayState, setDisplayState] = useState(''); // Store display version (localized)
  const [displayDistrict, setDisplayDistrict] = useState(''); // Store display version (localized)

  // When user changes state, reset district and village
  const handleStateChange = (value: string) => {
    console.log("[LocationSelection] State changed to:", value);
    // value is the localized display value, convert to English if needed
    const englishState = language === 'te' ? teluguToEnglishState(value) : value;
    setSelectedState(englishState);
    setDisplayState(value);
    setSelectedDistrict('');
    setDisplayDistrict('');
    setSelectedVillage('');
  };

  // When user changes district, reset village
  const handleDistrictChange = (value: string) => {
    console.log("[LocationSelection] District changed to:", value);
    // value is the localized display value, convert to English if needed
    const englishDistrict = language === 'te' ? teluguToEnglishState(value) : value;
    setSelectedDistrict(englishDistrict);
    setDisplayDistrict(value);
    setSelectedVillage('');
  };

  const handleContinue = async () => {
    if (selectedState && selectedDistrict && selectedVillage) {
      const soilType = getSoilTypeByLocation(selectedState, selectedDistrict);
      console.log("[LocationSelection] Continuing with:", { selectedState, selectedDistrict, selectedVillage, soilType });
      
      try {
        // Save to localStorage immediately as backup
        const locationData = { state: selectedState, district: selectedDistrict, village: selectedVillage, soilType };
        localStorage.setItem('lastLocationData', JSON.stringify(locationData));
        console.log("[LocationSelection] Saved to localStorage:", locationData);
        
        // Update location and soil type in context - wait for both to save
        await setLocation({ state: selectedState, district: selectedDistrict, village: selectedVillage });
        await setSoilType(soilType);

        console.log("[LocationSelection] Both location and soil type saved. Navigating to soil-details");
        // Pass the selected location via router state as immediate source of truth for next page
        const locationDataForNav = { state: selectedState, district: selectedDistrict, village: selectedVillage, soilType };
        navigate('/soil-details', { state: locationDataForNav });
      } catch (error) {
        console.error("[LocationSelection] Error saving location/soil type:", error);
      }
    }
  };

  const availableDistricts = selectedState ? indianDistricts[selectedState] || [] : [];
  const availableVillages = selectedDistrict ? getVillagesByLocation(selectedState, selectedDistrict) : [];
  const detectedSoilType = selectedState && selectedDistrict ? getSoilTypeByLocation(selectedState, selectedDistrict) : "";
  
  // Get localized display lists based on current language
  const localizedStates = getLocalizedStates(language);
  const localizedDistricts = getLocalizedDistricts(language, selectedState);

  // Debug logging
  useEffect(() => {
    if (selectedState && selectedDistrict && availableVillages.length > 0) {
      console.log(`[LocationSelection] State: ${selectedState}, District: ${selectedDistrict}, Villages: ${availableVillages.length}`);
    }
  }, [selectedState, selectedDistrict, availableVillages]);

  return (
    <div className="page-container animate-page-enter">
      <div className="content-wrapper min-h-screen flex flex-col">
        <PageHeader
          title={t('location.select')}
          subtitle={t('location.detectSoil')}
          currentStep={1}
          totalSteps={5}
        />

        <main className="flex-1 flex items-start justify-center py-8">
          <div className="w-full max-w-lg">
            <div className="bg-card rounded-2xl shadow-elevated p-8 animate-slide-up card-hover-lift">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-foreground">{t('soil.location')}</h2>
                  <p className="text-sm text-muted-foreground">{t('location.selectNote')}</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="state" className="text-base font-medium">{t('location.state')}</Label>
                  <Select value={displayState || selectedState} onValueChange={handleStateChange}>
                    <SelectTrigger id="state" className="h-12 text-base bg-background">
                      <SelectValue placeholder={t('location.selectState')} />
                    </SelectTrigger>
                    <SelectContent className="bg-popover border border-border max-h-[300px]">
                      {localizedStates.map((state) => (
                        <SelectItem key={state} value={state} className="text-base">
                          {state}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="district" className="text-base font-medium">{t('location.district')}</Label>
                  <Select
                    value={displayDistrict || selectedDistrict}
                    onValueChange={handleDistrictChange}
                    disabled={!selectedState}
                  >
                    <SelectTrigger id="district" className="h-12 text-base bg-background">
                      <SelectValue placeholder={selectedState ? t('location.selectDistrict') : t('location.selectStateFirst')} />
                    </SelectTrigger>
                    <SelectContent className="bg-popover border border-border max-h-[300px]">
                      {localizedDistricts.map((district) => (
                        <SelectItem key={district} value={district} className="text-base">
                          {district}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Village Selector */}
                <div className="space-y-2">
                  <Label htmlFor="village" className="text-base font-medium">{t('location.village')}</Label>
                  <Select
                    value={selectedVillage}
                    onValueChange={setSelectedVillage}
                    disabled={!selectedDistrict}
                  >
                    <SelectTrigger id="village" className="h-12 text-base bg-background">
                      <SelectValue placeholder={selectedDistrict ? t('location.selectVillage') : t('location.selectDistrictFirst')} />
                    </SelectTrigger>
                    <SelectContent className="bg-popover border border-border max-h-[300px]">
                      {availableVillages.map((village) => (
                        <SelectItem key={village} value={village} className="text-base">
                          {village}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {selectedDistrict && availableVillages.length > 0 && (
                  <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 animate-fade-in">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Leaf className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">{t('soil.detected')}</p>
                        <p className="text-lg font-semibold text-primary">
                          {detectedSoilType}
                        </p>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground mt-3">
                      {t('location.autoDetectNote')}
                    </p>
                    {/* Show village/city details if available from backend (keyed by English village name) */}
                    {selectedVillage && backendVillageDetails[selectedVillage] && (
                      <div className="mt-3 text-sm text-muted-foreground">
                        <div><strong>Population:</strong> {backendVillageDetails[selectedVillage].population?.toLocaleString?.() ?? backendVillageDetails[selectedVillage].population}</div>
                        <div><strong>Type:</strong> {backendVillageDetails[selectedVillage].type}</div>
                        {backendVillageDetails[selectedVillage].lat && backendVillageDetails[selectedVillage].lon && (
                          <div><strong>Coordinates:</strong> {backendVillageDetails[selectedVillage].lat}, {backendVillageDetails[selectedVillage].lon}</div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>

              <Button
                variant="hero"
                size="lg"
                className="w-full mt-8 hover-lift btn-hover-glow"
                disabled={!selectedState || !selectedDistrict || !selectedVillage}
                onClick={handleContinue}
              >
                {t('common.continue')}
              </Button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default LocationSelection;
