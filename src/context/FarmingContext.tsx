import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
  useCallback,
} from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/context/AuthContext";

interface FarmingState {
  location: {
    state: string;
    district: string;
    village?: string;
  };
  soilType: string;
  soilAdvice?: string;
  selectedCrop: string;
  selectedSeason: string;
  isSuitable: boolean | null;
  currentStage: number;
  completedStages: number[];
}

interface FarmingContextType {
  state: FarmingState;
  setLocation: (location: { state: string; district: string; village?: string }) => Promise<void>;
  setSoilType: (soil: string) => Promise<void>;
  setSoilAdvice: (advice: string) => void;
  setSelectedCrop: (crop: string) => void;
  setSelectedSeason: (season: string) => void;
  setSuitability: (suitable: boolean) => void;
  setCurrentStage: (stage: number) => void;
  setCompletedStages: (stages: number[]) => void;

  resetCropAndSeason: () => void; // ✅ NEW
  resetState: () => void;

  loadingProgress: boolean;
}

const initialState: FarmingState = {
  location: { state: "", district: "", village: "" },
  soilType: "",
  soilAdvice: undefined,
  selectedCrop: "",
  selectedSeason: "",
  isSuitable: null,
  currentStage: 0,
  completedStages: [],
};

const FarmingContext = createContext<FarmingContextType | undefined>(undefined);

export const FarmingProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const [state, setState] = useState<FarmingState>(initialState);
  const [loadingProgress, setLoadingProgress] = useState(false);

  useEffect(() => {
    if (user) {
      loadUserProgress();
    } else {
      setState(initialState);
    }
  }, [user]);

  const loadUserProgress = async () => {
    if (!user) return;

    setLoadingProgress(true);
    try {
      const { data } = await supabase
        .from("user_progress")
        .select("*")
        .eq("user_id", user.id)
        .maybeSingle();

      if (data) {
        console.log("[FarmingContext] Loaded saved progress from Supabase:", data.location_state, data.location_district, data.location_village);
        setState({
          location: {
            state: data.location_state || "",
            district: data.location_district || "",
            village: data.location_village || "",
          },
          soilType: data.soil_type || "",
          soilAdvice: data.soil_advice || undefined,
          selectedCrop: data.selected_crop || "",
          selectedSeason: data.selected_season || "",
          isSuitable: data.is_suitable,
          currentStage: data.current_stage || 0,
          completedStages: data.completed_stages || [],
        });
      } else {
        console.log("[FarmingContext] No saved progress found, starting fresh");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingProgress(false);
    }
  };

  const saveProgress = useCallback(
    async (newState: FarmingState) => {
      if (!user) {
        console.log("[FarmingContext] No user logged in, skipping save");
        return;
      }

      try {
        console.log("[FarmingContext] Saving progress to Supabase for user:", user.id);
        await supabase.from("user_progress").upsert(
          {
            user_id: user.id,
            location_state: newState.location.state,
            location_district: newState.location.district,
            location_village: newState.location.village || "",
            soil_type: newState.soilType,
            soil_advice: (newState as any).soilAdvice || null,
            selected_crop: newState.selectedCrop,
            selected_season: newState.selectedSeason,
            is_suitable: newState.isSuitable,
            current_stage: newState.currentStage,
            completed_stages: newState.completedStages,
          },
          { onConflict: "user_id" }
        );
        console.log("[FarmingContext] Save successful");
      } catch (error) {
        console.error("[FarmingContext] Error saving progress:", error);
      }
    },
    [user]
  );

  const setLocation = (location: { state: string; district: string; village?: string }): Promise<void> => {
    return new Promise((resolve) => {
      console.log("[FarmingContext] setLocation called with:", location);
      const newState = { ...state, location } as FarmingState;
      setState(newState);
      
      // Save to Supabase
      saveProgress(newState).then(() => {
        console.log("[FarmingContext] Location saved to Supabase successfully");
        // Add a small delay to ensure React state update is processed
        setTimeout(() => resolve(), 100);
      }).catch((err) => {
        console.error("[FarmingContext] Error saving location:", err);
        setTimeout(() => resolve(), 100);
      });
    });
  };

  const setSoilAdvice = (soilAdvice: string) => {
    const newState = { ...state, soilAdvice } as FarmingState;
    setState(newState);
    saveProgress(newState);
  };

  const setSelectedCrop = (selectedCrop: string) => {
    const newState = { ...state, selectedCrop };
    setState(newState);
    saveProgress(newState);
  };

  const setSelectedSeason = (selectedSeason: string) => {
    const newState = { ...state, selectedSeason };
    setState(newState);
    saveProgress(newState);
  };

  const setSuitability = (isSuitable: boolean) => {
    const newState = { ...state, isSuitable };
    setState(newState);
    saveProgress(newState);
  };

  const setCurrentStage = (currentStage: number) => {
    const newState = { ...state, currentStage };
    setState(newState);
    saveProgress(newState);
  };

  const setCompletedStages = (completedStages: number[]) => {
    const newState = { ...state, completedStages };
    setState(newState);
    saveProgress(newState);
  };

  // ✅ SAFE RESET (DOES NOT CLEAR LOCATION)
  const resetCropAndSeason = () => {
    const newState = {
      ...state,
      selectedCrop: "",
      selectedSeason: "",
      isSuitable: null,
      currentStage: 0,
      completedStages: [],
    };
    setState(newState);
    saveProgress(newState);
  };

  // ❌ FULL RESET (ONLY FOR LOGOUT)
  const resetState = () => {
    setState(initialState);
    if (user) saveProgress(initialState);
  };

  return (
    <FarmingContext.Provider
      value={{
        state,
        setLocation,
        setSoilType: (soil: string): Promise<void> => {
          return new Promise((resolve) => {
            console.log("[FarmingContext] setSoilType called with:", soil);
            const newState = { ...state, soilType: soil } as FarmingState;
            setState(newState);
            saveProgress(newState).then(() => {
              console.log("[FarmingContext] Soil type saved to Supabase successfully");
              setTimeout(() => resolve(), 100);
            }).catch((err) => {
              console.error("[FarmingContext] Error saving soil type:", err);
              setTimeout(() => resolve(), 100);
            });
          });
        },
        setSoilAdvice,
        setSelectedCrop,
        setSelectedSeason,
        setSuitability,
        setCurrentStage,
        setCompletedStages,
        resetCropAndSeason,
        resetState,
        loadingProgress,
      }}
    >
      {children}
    </FarmingContext.Provider>
  );
};

export const useFarming = () => {
  const context = useContext(FarmingContext);
  if (!context) {
    throw new Error("useFarming must be used within FarmingProvider");
  }
  return context;
};
