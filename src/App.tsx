import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/context/AuthContext";
import { FarmingProvider } from "@/context/FarmingContext";
import { LanguageProvider, useLanguage } from "@/context/LanguageContext";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import Profile from "./pages/Profile";
import LocationSelection from "./pages/LocationSelection";
import SoilDetails from "./pages/SoilDetails";
import Advice from "./pages/Advice";
import CropGuidance from "./pages/CropGuidance";
import CropSelection from "./pages/CropSelection";
import SeasonSelection from "./pages/SeasonSelection";
import SuitabilityResult from "./pages/SuitabilityResult";
import FarmingGuidance from "./pages/FarmingGuidance";
import Reminders from "./pages/Reminders";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <LanguageProvider>
        <AuthProvider>
          <FarmingProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <Routes>
              <Route path="/" element={<Auth />} />
              <Route path="/home" element={<Index />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/location" element={<LocationSelection />} />
              <Route path="/soil-details" element={<SoilDetails />} />
              <Route path="/advice" element={<Advice />} />
              <Route path="/crop-selection" element={<CropSelection />} />
              <Route path="/crop-guidance" element={<CropGuidance />} />
              <Route path="/season-selection" element={<SeasonSelection />} />
              <Route path="/suitability-result" element={<SuitabilityResult />} />
              <Route path="/farming-guidance" element={<FarmingGuidance />} />
              <Route path="/reminders" element={<Reminders />} />
              
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </FarmingProvider>
      </AuthProvider>
      </LanguageProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
