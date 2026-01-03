import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Wheat, Flower2, TreeDeciduous, Leaf } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import SelectionCard from "@/components/SelectionCard";
import { useFarming } from "@/context/FarmingContext";
import { useTranslation } from "@/hooks/useTranslation";
import { cropCategories, getRecommendedCropsForSoil, getRecommendedCropsByLocation } from "@/data/indianLocations";

const iconMap: Record<string, React.ReactNode> = {
  Wheat: <Wheat className="w-10 h-10" />,
  Flower2: <Flower2 className="w-10 h-10" />,
  TreeDeciduous: <TreeDeciduous className="w-10 h-10" />,
  Leaf: <Leaf className="w-10 h-10" />,
};

import { useLanguage } from "@/context/LanguageContext";
import { teluguCrops } from "@/data/teluguLocations";

const CropSelection = () => {
  const navigate = useNavigate();
  const { state: farmingState, setSelectedCrop } = useFarming();
  const { t } = useTranslation();
  const { language } = useLanguage();

  const [selected, setSelected] = useState(farmingState.selectedCrop);
  const [activeCategory, setActiveCategory] =
    useState<"food" | "cash" | "horticulture">("food");

  const handleSelect = (crop: string) => {
    setSelected(crop);
    setSelectedCrop(crop);
    setTimeout(() => {
      navigate("/crop-guidance");
    }, 300);
  };

  const getCrops = () => {
    // If soil type detected, show only recommended crops for that soil
    // Prefer location-based recommendations (district/state)
    const stateName = farmingState.location.state;
    const districtName = farmingState.location.district;
    // Determine category defaults
    const categoryDefaults =
      activeCategory === "food"
        ? cropCategories.foodCrops
        : activeCategory === "cash"
        ? cropCategories.cashCrops
        : cropCategories.horticultureCrops;

    // 1) Try location-based recommendations, then filter to active category
    if (stateName && districtName) {
      const recByLoc = getRecommendedCropsByLocation(stateName, districtName, farmingState.soilType) || [];
      if (recByLoc.length > 0) {
        const filtered = recByLoc.filter((c) =>
          categoryDefaults.some((d) => d.name.toLowerCase() === c.name.toLowerCase())
        );
        if (filtered.length > 0) return filtered;
        // If none of the recommended crops belong to the active category,
        // fall back to the recommended list (so user still sees location-specific picks)
        return recByLoc;
      }
    }

    // 2) Fallback: soil-based recommendations (limited), filtered by category
    const soil = farmingState.soilType;
    if (soil) {
      const recommended = getRecommendedCropsForSoil(soil) || [];
      if (recommended.length > 0) {
        const filtered = recommended.filter((c) =>
          categoryDefaults.some((d) => d.name.toLowerCase() === c.name.toLowerCase())
        );
        if (filtered.length > 0) return filtered.slice(0, 6);
        return recommended.slice(0, 6);
      }
    }

    // 3) Final fallback: return the category default list
    return categoryDefaults;
  };

  const categories = [
    {
      id: "food" as const,
      label: t('crop.foodCrops'),
      icon: <Wheat className="w-4 h-4" />,
    },
    {
      id: "cash" as const,
      label: t('crop.cashCrops'),
      icon: <TreeDeciduous className="w-4 h-4" />,
    },
    {
      id: "horticulture" as const,
      label: t('crop.horticulture'),
      icon: <Flower2 className="w-4 h-4" />,
    },
  ];

  return (
    <div className="page-container animate-page">
      <div className="content-wrapper min-h-screen">
        <PageHeader
          title={t('crop.select')}
          subtitle={t('crop.selectDesc')}
          currentStep={2}
          totalSteps={5}
        />

        <main className="py-8">
          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-8 animate-fade-in">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium transition-all duration-300 ${
                  activeCategory === category.id
                    ? "gradient-hero text-primary-foreground shadow-soft"
                    : "bg-card text-muted-foreground hover:bg-secondary"
                }`}
              >
                {category.icon}
                {category.label}
              </button>
            ))}
          </div>

          {/* Crops Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
            {getCrops().map((crop, index) => (
              <div
                key={crop.name}
                style={{ animationDelay: `${index * 0.05}s` }}
                className="animate-scale-in"
              >
                <SelectionCard
                  title={language === 'te' && teluguCrops[crop.name] ? teluguCrops[crop.name] : crop.name}
                  description={crop.description}
                  icon={iconMap[crop.icon]}
                  selected={selected === crop.name}
                  onClick={() => handleSelect(crop.name)}
                />
              </div>
            ))}
          </div>

          {/* Soil Info */}
          {farmingState.soilType && (
            <div className="mt-8 p-4 rounded-xl bg-card shadow-soft border border-border animate-fade-in">
              <p className="text-sm text-muted-foreground text-center">
                {t('crop.detectedSoil')}{" "}
                <span className="font-semibold text-primary">
                  {farmingState.soilType}
                </span>{" "}
                {t('crop.soilLocation')} {farmingState.location.district},{" "}
                {farmingState.location.state}
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default CropSelection;
