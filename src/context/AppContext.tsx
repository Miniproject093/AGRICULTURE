import { createContext, useContext, useState } from "react";

type AppContextType = {
  selectedCrop: string | null;
  setSelectedCrop: (crop: string | null) => void;
};

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [selectedCrop, setSelectedCrop] = useState<string | null>(null);

  return (
    <AppContext.Provider value={{ selectedCrop, setSelectedCrop }}>
      {children}
    </AppContext.Provider>
  );
}

export const useAppContext = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppContext must be used inside AppProvider");
  return ctx;
};
