// Utility function to get localized location data based on language
import { Language } from '@/context/LanguageContext';
import { indianStates, indianDistricts, getVillagesByLocation } from '@/data/indianLocations';
import { teluguStates, teluguDistricts } from '@/data/teluguLocations';
import { engToTeluguDistricts } from '@/data/districtsMap';
import { teluguVillagesDatabase } from '@/data/villagesDataTelugu';

export const getLocalizedStates = (language: Language): string[] => {
  return language === 'te' ? teluguStates : indianStates;
};

export const getLocalizedDistricts = (language: Language, state: string): string[] => {
  if (language === 'te') {
    // Prefer an explicit English->Telugu mapping when available
    const mapping = engToTeluguDistricts[state];
    if (mapping) {
      // Preserve the same ordering as the English district list when possible
      const engList = indianDistricts[state] || [];
      const ordered = engList.map(d => mapping[d] || d).filter(Boolean);
      if (ordered.length > 0) return ordered;
    }

    // Fallback to teluguDistricts keyed by Telugu state name
    const teState = englishToTeluguState(state);
    return teluguDistricts[teState] || [];
  }
  return indianDistricts[state] || [];
};

export const getLocalizedVillages = (language: Language, state: string, district: string): string[] => {
  // For now, villages database doesn't have Telugu versions, so return English villages
  // In the future, this can be extended to support Telugu village names
  if (language === 'te') {
    try {
      const teState = englishToTeluguState(state);
      // Attempt to map english district -> telugu district by index within state's district list
      const engDistricts = indianDistricts[state] || [];
      const idx = engDistricts.findIndex(d => d === district);
      let teDistrict = '';
      if (idx >= 0 && teluguDistricts[teState] && teluguDistricts[teState].length > idx) {
        teDistrict = teluguDistricts[teState][idx];
      } else {
        // fallback: try to find a matching district name in teluguDistricts by lowercasing comparisons
        const possible = (teluguDistricts[teState] || []).find(() => false);
        teDistrict = teDistrict || district;
      }

      const teVillages = teluguVillagesDatabase[teState]?.[teDistrict];
      if (teVillages && teVillages.length > 0) return teVillages;
    } catch (err) {
      // ignore and fallback to English
    }
  }
  return getVillagesByLocation(state, district) || [];
};

// Helper function to convert English state to Telugu
export const englishToTeluguState = (englishState: string): string => {
  const stateMap: Record<string, string> = {
    "Andhra Pradesh": "ఆంధ్ర ప్రదేశ్",
    "Arunachal Pradesh": "అరుణాచల్ ప్రదేశ్",
    "Assam": "అసోమ్",
    "Bihar": "బిహార్",
    "Chhattisgarh": "ఛత్తీస్‌గడ్",
    "Goa": "గోవా",
    "Gujarat": "గుజరాత్",
    "Haryana": "హరియాణా",
    "Himachal Pradesh": "హిమాచల్ ప్రదేశ్",
    "Jharkhand": "జార్ఖండ్",
    "Karnataka": "కర్నాటక",
    "Kerala": "కేరళ",
    "Madhya Pradesh": "మధ్య ప్రదేశ్",
    "Maharashtra": "మహారాష్ట్ర",
    "Manipur": "మణిపూర్",
    "Meghalaya": "మెఘాలయ",
    "Mizoram": "మిజోరమ్",
    "Nagaland": "నాగాలాండ్",
    "Odisha": "ఒడిసా",
    "Punjab": "పంజాబ్",
    "Rajasthan": "రాజస్థాన్",
    "Sikkim": "సిక్కిమ్",
    "Tamil Nadu": "తమిళ్నాడు",
    "Telangana": "తెలంగాణ",
    "Tripura": "త్రిపుర",
    "Uttar Pradesh": "ఉత్తర ప్రదేశ్",
    "Uttarakhand": "ఉత్తరాఖండ్",
    "West Bengal": "పశ్చిమ బెంగాల్",
  };
  return stateMap[englishState] || englishState;
};

// Helper function to convert Telugu state to English
export const teluguToEnglishState = (teluguState: string): string => {
  const stateMap: Record<string, string> = {
    "ఆంధ్ర ప్రదేశ్": "Andhra Pradesh",
    "అరుణాచల్ ప్రదేశ్": "Arunachal Pradesh",
    "అసోమ్": "Assam",
    "బిహార్": "Bihar",
    "ఛత్తీస్‌గడ్": "Chhattisgarh",
    "గోవా": "Goa",
    "గుజరాత్": "Gujarat",
    "హరియాణా": "Haryana",
    "హిమాచల్ ప్రదేశ్": "Himachal Pradesh",
    "జార్ఖండ్": "Jharkhand",
    "కర్నాటక": "Karnataka",
    "కేరళ": "Kerala",
    "మధ్య ప్రదేశ్": "Madhya Pradesh",
    "మహారాష్ట్ర": "Maharashtra",
    "మణిపూర్": "Manipur",
    "మెఘాలయ": "Meghalaya",
    "మిజోరమ్": "Mizoram",
    "నాగాలాండ్": "Nagaland",
    "ఒడిసా": "Odisha",
    "పంజాబ్": "Punjab",
    "రాజస్థాన్": "Rajasthan",
    "సిక్కిమ్": "Sikkim",
    "తమిళ్నాడు": "Tamil Nadu",
    "తెలంగాణ": "Telangana",
    "త్రిపుర": "Tripura",
    "ఉత్తర ప్రదేశ్": "Uttar Pradesh",
    "ఉత్తరాఖండ్": "Uttarakhand",
    "పశ్చిమ బెంగాల్": "West Bengal",
  };
  return stateMap[teluguState] || teluguState;
};
