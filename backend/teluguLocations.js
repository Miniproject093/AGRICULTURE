// Minimal backend Telugu mappings and sample village/city details
export const engToTelugu = {
  "Andhra Pradesh": {
    "stateTelugu": "ఆంధ్ర ప్రదేశ్",
    "districts": {
      "Anakapalli": { "telugu": "అనకాపల్లి" },
      "Anantapur": { "telugu": "అనంతపూర్" },
      "Visakhapatnam": { "telugu": "విశాఖపట్నం" }
    }
  },
  "Telangana": {
    "stateTelugu": "తెలంగాణ",
    "districts": {
      "Hyderabad": { "telugu": "హైదరాబాదు" },
      "Nalgonda": { "telugu": "నల్గొండ" },
      "Khammam": { "telugu": "ఖమ్మం" }
    }
  },
  "Maharashtra": {
    "stateTelugu": "మహారాష్ట్ర",
    "districts": {
      "Pune": { "telugu": "పూణే" },
      "Nagpur": { "telugu": "నాగ్‌పూర్" }
    }
  }
};

// Sample additional details for some villages/cities. Keys use English names.
export const villageDetails = {
  "Anakapalli": { population: 82000, type: 'city', lat: 17.65, lon: 83.01, teluguName: 'అనకాపల్లి' },
  "Visakhapatnam": { population: 2340000, type: 'city', lat: 17.6868, lon: 83.2185, teluguName: 'విశాఖపట్నం' },
  "Hyderabad": { population: 6800000, type: 'city', lat: 17.3850, lon: 78.4867, teluguName: 'హైదరాబాదు' },
  "Pune": { population: 3120000, type: 'city', lat: 18.5204, lon: 73.8567, teluguName: 'పూణే' },
  "Nalgonda": { population: 135000, type: 'town', lat: 17.0528, lon: 79.2670, teluguName: 'నల్గొండ' }
};

export default { engToTelugu, villageDetails };
