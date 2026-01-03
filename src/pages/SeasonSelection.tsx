import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sun, Cloud, CloudRain } from "lucide-react";
import { Button } from "@/components/ui/button";
import PageHeader from "@/components/PageHeader";
import SelectionCard from "@/components/SelectionCard";
import { useFarming } from "@/context/FarmingContext";
import { useTranslation } from "@/hooks/useTranslation";

const seasons = [
  {
    name: "Kharif",
    description: "Monsoon season (June - October). Crops grown during rainy season with high humidity.",
    icon: <CloudRain className="w-10 h-10" />,
  },
  {
    name: "Rabi",
    description: "Winter season (November - April). Crops grown in cooler months with irrigation.",
    icon: <Cloud className="w-10 h-10" />,
  },
  {
    name: "Zaid",
    description: "Summer season (March - June). Short duration crops grown between Rabi and Kharif.",
    icon: <Sun className="w-10 h-10" />,
  },
];

// Suitability logic
const suitabilityMap: Record<string, Record<string, string[]>> = {
  "Black Soil": {
    Kharif: ["Cotton", "Groundnut", "Maize", "Sugarcane", "Soybean", "Vegetables"],
    Rabi: ["Wheat", "Groundnut", "Pulses", "Vegetables"],
    Zaid: ["Groundnut", "Vegetables", "Fruits"],
  },
  "Alluvial Soil": {
    Kharif: ["Rice", "Maize", "Sugarcane", "Cotton", "Soybean", "Vegetables", "Fruits"],
    Rabi: ["Wheat", "Groundnut", "Pulses", "Vegetables"],
    Zaid: ["Rice", "Vegetables", "Fruits"],
  },
  "Sandy Soil": {
    Kharif: ["Groundnut", "Maize", "Vegetables"],
    Rabi: ["Wheat", "Pulses"],
    Zaid: ["Groundnut", "Vegetables"],
  },
  "Red Soil": {
    Kharif: ["Groundnut", "Cotton", "Maize", "Soybean", "Vegetables"],
    Rabi: ["Wheat", "Groundnut", "Pulses"],
    Zaid: ["Groundnut", "Vegetables", "Fruits"],
  },
  "Loamy Soil": {
    Kharif: ["Rice", "Maize", "Cotton", "Groundnut", "Sugarcane", "Soybean", "Vegetables", "Fruits"],
    Rabi: ["Wheat", "Groundnut", "Pulses", "Vegetables"],
    Zaid: ["Rice", "Groundnut", "Vegetables", "Fruits"],
  },
};

const SeasonSelection = () => {
  const navigate = useNavigate();
  const { state: farmingState, setSelectedSeason, setSuitability } = useFarming();
  const { t } = useTranslation();
  const [selected, setSelected] = useState(farmingState.selectedSeason);

  const handleSelect = (season: string) => {
    setSelected(season);
    setSelectedSeason(season);
  };

  const handleCheckSuitability = () => {
    if (!selected) return;

    const soilType = farmingState.soilType || "Loamy Soil";
    const suitableCrops = suitabilityMap[soilType]?.[selected] || [];
    const isSuitable = suitableCrops.includes(farmingState.selectedCrop);
    
    setSuitability(isSuitable);
    navigate("/suitability-result");
  };

  return (
    <div className="page-container">
      <div className="content-wrapper min-h-screen">
        <PageHeader
          title={t('season.select')}
          subtitle={t('season.selectDesc')}
          currentStep={3}
          totalSteps={5}
        />

        <main className="py-8">
          <div className="max-w-3xl mx-auto">
            <div className="grid md:grid-cols-3 gap-4 lg:gap-6 animate-fade-in">
              {seasons.map((season, index) => (
                <div
                  key={season.name}
                  style={{ animationDelay: `${index * 0.1}s` }}
                  className="animate-scale-in"
                >
                  <SelectionCard
                    title={season.name}
                    description={season.description}
                    icon={season.icon}
                    selected={selected === season.name}
                    onClick={() => handleSelect(season.name)}
                  />
                </div>
              ))}
            </div>

            {farmingState.selectedCrop && (
              <div className="mt-8 p-4 rounded-xl bg-card shadow-soft border border-border animate-fade-in">
                <p className="text-sm text-muted-foreground text-center">
                  {t('season.selectedCrop')}: <span className="font-semibold text-primary">{farmingState.selectedCrop}</span>
                  {" "}• {t('soil.soilType')}: <span className="font-semibold text-primary">{farmingState.soilType}</span>
                </p>
              </div>
            )}

            <div className="mt-8 flex justify-center">
              <Button
                variant="hero"
                size="lg"
                disabled={!selected}
                onClick={handleCheckSuitability}
                className="min-w-[200px]"
              >
                {t('season.checkSuitability')}
              </Button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default SeasonSelection;
