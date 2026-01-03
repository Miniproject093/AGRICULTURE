// Translation keys and values for English and Telugu
// Default language is Telugu (te)
// Add new translation keys here when adding new UI text

type Language = 'en' | 'te';

export const translations: Record<Language, Record<string, string>> = {
  en: {
    // App and Common
    'app.name': 'AgriAssist',
    'common.language': 'Language',
    'common.signOut': 'Sign Out',
    'common.back': 'Back to Home',
    'common.profile': 'Profile',
    'common.continue': 'Continue',
    'common.select': 'Select',
    'common.submit': 'Submit',
    'common.cancel': 'Cancel',

    // Authentication
    'auth.signup': 'Sign Up',
    'auth.login': 'Login',
    'auth.email': 'Email',
    'auth.password': 'Password',
    'auth.forgotPassword': 'Forgot Password?',

    // Home Page
    'home.welcome': 'Welcome to AgriAssist',
    'home.subtitle': 'Your personal farming advisor powered by AI',
    'home.getStarted': 'Get Started',
    'home.features': 'Features',

    // Location
    'location.select': 'Select Your Location',
    'location.state': 'State',
    'location.district': 'District',
    'location.village': 'City / Village',
    'location.detectedSoil': 'Detected Soil Type',

    // Soil
    'soil.details': 'Soil Details & Recommended Crops',
    'soil.location': 'Your Location',
    'soil.type': 'Detected Soil Type',
    'soil.recommendation': 'Recommended Crops for',

    // Crop
    'crop.select': 'Select Your Crop',
    'crop.guidance': 'Farming Guide',
    'crop.waterNeeds': 'Water Needs',
    'crop.temperature': 'Temperature',
    'crop.duration': 'Duration',
    'crop.yield': 'Yield',
    'crop.seasons': 'Best Seasons',
    'crop.soilType': 'Suitable Soil Types',
    'crop.fertilizer': 'Fertilizer Recommendation',
    'crop.dos': 'Do\'s',
    'crop.donts': 'Don\'t\'s',
    'crop.tips': 'Farming Tips',
    'crop.pests': 'Common Pests & Control Measures',
    'crop.diseases': 'Diseases & Remedies',
    'crop.suitability': 'Suitability for Next 6 Months',

    // Advice
    'advice.title': 'Soil Advice & Crop Suggestions',
    'advice.soilAdvice': 'Soil-based Advice',
    'advice.waterRequirement': 'Water Requirement',
    'advice.fertilizer': 'Fertilizer Suggestions',
    'advice.dosDonts': 'Do\'s and Don\'t\'s',
    'advice.suitableCrops': 'Suitable Crops',
    'advice.plantingTime': 'Best Time for Sowing/Planting',
    'advice.weather': 'Ideal Weather Conditions',
    'advice.districtTips': 'Tips for District',
    'advice.diseases': 'Diseases & Remedies',
    'advice.proTips': 'General Pro Tips for Better Yield',

    // Seasons
    'season.select': 'Select Season',
    'season.kharif': 'Kharif (Monsoon)',
    'season.rabi': 'Rabi (Winter)',
    'season.summer': 'Summer',

    // Reminders
    'reminder.title': 'Reminders',
    'reminder.wateringSchedule': 'Watering Schedule',
    'reminder.fertilizerApply': 'Apply Fertilizer',
    'reminder.pestControl': 'Pest Control',

    // Additional Common
    'common.of': 'of',
    'common.step': 'Step',

    // Additional Location
    'location.detectSoil': 'We\'ll detect the soil type based on your region',
    'location.selectState': 'Select your state',
    'location.selectDistrict': 'Select your district',
    'location.selectVillage': 'Select your city / village',
    'location.selectStateFirst': 'First select a state',
    'location.selectDistrictFirst': 'First select district',
    'location.selectNote': 'Select state and district',
    'location.autoDetectNote': 'Soil type is automatically identified based on your location',

    // Additional Soil
    'soil.cropsForSoil': 'Crops suitable for your detected soil type',
    'soil.viewAdvice': 'View Soil Advice Details',
    'soil.selectCrop': 'Select & View Crop Guidance',
    'soil.soilType': 'Soil Type',

    // Additional Crop
    'crop.selectDesc': 'Choose the crop you want to grow this season',
    'crop.foodCrops': 'Food Crops',
    'crop.cashCrops': 'Cash Crops',
    'crop.horticulture': 'Horticulture',
    'crop.detectedSoil': 'Your detected soil type:',
    'crop.soilLocation': 'in',
    'crop.completeGuidance': 'Complete guidance for growing this crop',
    'crop.translating': 'Translating content...',
    'crop.noGuidance': 'Guidance not available for',
    'crop.selectAnother': 'Select Another Crop',
    'crop.guidanceFor': 'Guidance for',
    'crop.growing': 'Growing',
    'crop.bestSeasons': 'Best Seasons',
    'crop.suitableSoil': 'Suitable Soil Types',
    'crop.npkDosage': 'NPK Dosage',

    // Additional Advice
    'advice.yourLocation': 'Your Selected Location',
    'advice.soilAdviceCrops': 'Soil Advice & Crop Suggestions',
    'advice.fertilizerSuggestions': 'Fertilizer Suggestions',
    'advice.addCompost': 'Apply compost or farmyard manure before planting.',
    'advice.useNPK': 'Use balanced NPK fertiliser as per crop recommendation.',
    'advice.addOrganic': 'Add organic matter regularly to improve soil health.',
    'advice.doCropRotation': 'Do: Add organic matter and follow crop rotation.',
    'advice.doMoisture': 'Do: Monitor soil moisture before irrigation.',
    'advice.dontOverwater': 'Don\'t: Overwater in poorly drained soils.',
    'advice.dontExcess': 'Don\'t: Use excess fertilizer which can harm crops.',
    'advice.bestPlanting': 'Best Time for Sowing/Planting',
    'advice.plantingNote': 'Planting time varies with season. Kharif (June-October) is for monsoon crops, Rabi (October-March) for winter crops.',
    'advice.weatherConditions': 'Ideal Weather Conditions',
    'advice.diseasesRemedies': 'Diseases & Remedies',
    'advice.noDiseaseData': 'No disease data available for the selected or suggested crops.',
    'advice.symptoms': 'Symptoms',
    'advice.remedies': 'Remedies',

    // Season
    'season.selectDesc': 'Choose when you plan to grow your crop',
    'season.selectedCrop': 'Selected crop',
    'season.checkSuitability': 'Check Suitability',

    // Suitability
    'suitability.result': 'Crop Suitability Result',
    'suitability.resultDesc': 'Based on your soil type and selected crop',
    'suitability.greatChoice': 'Great Choice!',
    'suitability.notRecommended': 'Not Recommended',
    'suitability.suitableFor': 'is suitable for',
    'suitability.suitableIn': 'in your location during',
    'suitability.season': 'season',
    'suitability.notRecommendedFor': 'is not recommended for',
    'suitability.during': 'during',
    'suitability.startGuidance': 'Start Farming Guidance',
    'suitability.selectAnother': 'Please select another crop that is suitable for your soil type.',
    'suitability.changeCrop': 'Change Crop',

    // Profile
    'profile.backHome': 'Back to Home',

    // NotFound
    'notfound.oops': 'Oops! Page not found',
    'notfound.returnHome': 'Return to Home',

    // Farming Guidance
    'farming.guidance': 'Step-by-Step Farming Guidance',
    'farming.growing': 'Growing',
    'farming.inSeason': 'in',
    'farming.reminderSet': 'Reminder Set!',
    'farming.reminderWill': 'You\'ll be reminded about',
    'farming.alreadySet': 'Already Set',
    'farming.reminderAlready': 'Reminder for',
    'farming.completed': 'Stage Completed!',
    'farming.markedComplete': 'has been marked as complete',
    'farming.congratulations': 'Congratulations! 🎉',
    'farming.completedAll': 'You\'ve completed all farming guidance stages for',
    'farming.completeInSeason': 'in',
    'farming.progressSummary': 'Your Progress Summary',
    'farming.stagesCompleted': 'stages completed',
    'farming.remindersSet': 'reminders set',
    'farming.location': 'Location',
  },
  te: {
    // App and Common
    'app.name': 'కృషి సహాయకుడు',
    'common.language': 'భాష',
    'common.signOut': 'సైన్ అవుట్',
    'common.back': 'హోమ్‌కు తిరిగి',
    'common.profile': 'ప్రోఫైల్',
    'common.continue': 'కొనసాగించండి',
    'common.select': 'ఎంచుకోండి',
    'common.submit': 'సమర్పించండి',
    'common.cancel': 'రద్దు చేయండి',

    // Authentication
    'auth.signup': 'సైన్ అప్',
    'auth.login': 'లాగిన్',
    'auth.email': 'ఇమెయిల్',
    'auth.password': 'పాస్‌వర్డ్',
    'auth.forgotPassword': 'పాస్‌వర్డ్ మర్చిపోయారా?',

    // Home Page
    'home.welcome': 'కృషి సహాయకుడుకు స్వాగతం',
    'home.subtitle': 'మీ వ్యక్తిగత వ్యవసాయ సలహాదారు',
    'home.getStarted': 'ప్రారంభించండి',
    'home.features': 'లక్షణాలు',

    // Location
    'location.select': 'మీ స్థానాన్ని ఎంచుకోండి',
    'location.state': 'రాష్ట్రం',
    'location.district': 'జిల్లా',
    'location.village': 'నగరం / గ్రామం',
    'location.detectedSoil': 'గుర్తించిన మట్టి రకం',

    // Soil
    'soil.details': 'నేల వివరాలు మరియు సిఫారసు చేసిన పంటలు',
    'soil.location': 'మీ స్థానం',
    'soil.type': 'గుర్తించిన మట్టి రకం',
    'soil.recommendation': 'కోసం సిఫారసు చేసిన పంటలు',

    // Crop
    'crop.select': 'మీ పంటను ఎంచుకోండి',
    'crop.guidance': 'వ్యవసాయ గైడ్',
    'crop.waterNeeds': 'నీటి అవసరాలు',
    'crop.temperature': 'ఉష్ణోగ్రత',
    'crop.duration': 'వ్యవధి',
    'crop.yield': 'దిగుబడి',
    'crop.seasons': 'ఉత్తమ సీజన్‌లు',
    'crop.soilType': 'అనుకూల నేల రకాలు',
    'crop.fertilizer': 'ఎరువు సిఫారసు',
    'crop.dos': 'చేయాలిసిన పనులు',
    'crop.donts': 'చేయకూడని పనులు',
    'crop.tips': 'వ్యవసాయ చిట్కాలు',
    'crop.pests': 'సాధారణ తెగుళ్లు మరియు నియంత్రణ చర్యలు',
    'crop.diseases': 'వ్యాధులు మరియు నిరాకరణలు',
    'crop.suitability': 'తరువాత 6 నెలల సరిఅయ్యే సామర్థ్యం',

    // Advice
    'advice.title': 'నేల సలహా మరియు పంట సిఫారసులు',
    'advice.soilAdvice': 'నేల ఆధారిత సలహా',
    'advice.waterRequirement': 'నీటి అవసరం',
    'advice.fertilizer': 'ఎరువు సిఫారసులు',
    'advice.dosDonts': 'చేయాలిసిన మరియు చేయకూడని పనులు',
    'advice.suitableCrops': 'అనుకూల పంటలు',
    'advice.plantingTime': 'వ్యవసాయానికి సరైన సమయం',
    'advice.weather': 'ఆదర్శ వాతావరణ పరిస్థితులు',
    'advice.districtTips': 'జిల్లా కోసం చిట్కాలు',
    'advice.diseases': 'వ్యాధులు మరియు నిరాకరణలు',
    'advice.proTips': 'మెరుగైన దిగుబడి కోసం సాధారణ సలహాలు',

    // Seasons
    'season.select': 'సీజన్‌ను ఎంచుకోండి',
    'season.kharif': 'ఖరీఫ్ (రుతుపవన)',
    'season.rabi': 'రబీ (శీతకాలం)',
    'season.summer': 'వేసవి',

    // Reminders
    'reminder.title': 'రిమైండర్‌లు',
    'reminder.wateringSchedule': 'నీటిపోత షెడ్యూల్',
    'reminder.fertilizerApply': 'ఎరువు వర్తించండి',
    'reminder.pestControl': 'తెగుళ్ల నియంత్రణ',

    // Additional Common
    'common.of': 'యొక్క',
    'common.step': 'దశ',

    // Additional Location
    'location.detectSoil': 'మీ ప్రాంతం ఆధారంగా మేము నేల రకాన్ని గుర్తిస్తాము',
    'location.selectState': 'మీ రాష్ట్రాన్ని ఎంచుకోండి',
    'location.selectDistrict': 'మీ జిల్లాను ఎంచుకోండి',
    'location.selectVillage': 'మీ నగరం / గ్రామాన్ని ఎంచుకోండి',
    'location.selectStateFirst': 'మొదట రాష్ట్రాన్ని ఎంచుకోండి',
    'location.selectDistrictFirst': 'మొదట జిల్లాను ఎంచుకోండి',
    'location.selectNote': 'రాష్ట్రం మరియు జిల్లాను ఎంచుకోండి',
    'location.autoDetectNote': 'నేల రకం మీ స్థానం ఆధారంగా స్వయంచాలకంగా గుర్తించబడుతుంది',

    // Additional Soil
    'soil.cropsForSoil': 'మీ గుర్తించిన నేల రకానికి అనుకూలమైన పంటలు',
    'soil.viewAdvice': 'నేల సలహా వివరాలను చూడండి',
    'soil.selectCrop': 'పంటను ఎంచుకోండి & పంటల గైడెన్స్ చూడండి',
    'soil.soilType': 'నేల రకం',

    // Additional Crop
    'crop.selectDesc': 'ఈ సీజనులో పెంచాలనుకుంటున్న పంటను ఎంచుకోండి',
    'crop.foodCrops': 'ఆహార పంటలు',
    'crop.cashCrops': 'నగదు పంటలు',
    'crop.horticulture': 'తోటపెంపక',
    'crop.detectedSoil': 'మీ గుర్తించిన నేల రకం:',
    'crop.soilLocation': 'లో',
    'crop.completeGuidance': 'ఈ పంటను పెంచడానికి సంపూర్ణ గైడెన్స్',
    'crop.translating': 'కంటెంట్‌ను అనువదిస్తున్నాయి...',
    'crop.noGuidance': 'కోసం గైడెన్స్ అందుబాటులో లేదు',
    'crop.selectAnother': 'మరొక పంటను ఎంచుకోండి',
    'crop.guidanceFor': 'కోసం గైడెన్స్',
    'crop.growing': 'పెంచుతున్న',
    'crop.bestSeasons': 'ఉత్తమ సీజన్‌లు',
    'crop.suitableSoil': 'అనుకూల నేల రకాలు',
    'crop.npkDosage': 'NPK మోతాదు',

    // Additional Advice
    'advice.yourLocation': 'మీ ఎంపిక చేసిన స్థానం',
    'advice.soilAdviceCrops': 'నేల సలహా & పంట సిఫారసులు',
    'advice.fertilizerSuggestions': 'ఎరువు సిఫారసులు',
    'advice.addCompost': 'నాటకముందు కంపోస్ట్ లేదా పశుపంటలను సెంపిని కలపండి.',
    'advice.useNPK': 'పంట సిఫారసు ప్రకారం సమతుల్య NPK ఎరువును ఉపయోగించండి.',
    'advice.addOrganic': 'నేల ఆరోగ్యాన్ని మెరుగుపర్చడానికి క్రమం తప్పకుండా సేంద్రీయ పదార్థాన్ని కలపండి.',
    'advice.doCropRotation': 'చేయండి: సేంద్రీయ పదార్థం కలపండి మరియు పంటల భ్రమణను అనుసరించండి.',
    'advice.doMoisture': 'చేయండి: నీటిపోత ముందు నేల తేమను పర్యవేక్షించండి.',
    'advice.dontOverwater': 'చేయవద్దు: పేలవంగా నీటిపోతను గ్రహించే నేలలలో నీటిపోత చేయవద్దు.',
    'advice.dontExcess': 'చేయవద్దు: పంటలకు హాని కలిగించే ఎక్కువ ఎరువును ఉపయోగించవద్దు.',
    'advice.bestPlanting': 'నేతృత్వానికి / నాటడానికి సరైన సమయం',
    'advice.plantingNote': 'నాటడం సమయం సీజన్‌ను బట్టి మారుతుంది. ఖరీఫ్ (జూన్-అక్టోబర్) రుతుపవన పంటలకు, రబీ (అక్టోబర్-మార్చ్) శీతకాల పంటలకు.',
    'advice.weatherConditions': 'ఆదర్శ వాతావరణ పరిస్థితులు',
    'advice.diseasesRemedies': 'వ్యాధులు & నిరాకరణలు',
    'advice.noDiseaseData': 'ఎంపిక చేసిన లేదా సూచించిన పంటలకు రోగ డేటా అందుబాటులో లేదు.',
    'advice.symptoms': 'లక్షణాలు',
    'advice.remedies': 'నిరాకరణలు',

    // Season
    'season.selectDesc': 'మీ పంటను పెంచాలనుకుంటున్న సమయాన్ని ఎంచుకోండి',
    'season.selectedCrop': 'ఎంపిక చేసిన పంట',
    'season.checkSuitability': 'సరిఅయ్యే సామర్థ్యాన్ని తనిఖీ చేయండి',

    // Suitability
    'suitability.result': 'పంట సరిఅయ్యే సామర్థ్య ఫలితం',
    'suitability.resultDesc': 'మీ నేల రకం మరియు ఎంపిక చేసిన పంట ఆధారంగా',
    'suitability.greatChoice': 'గొప్ప ఎంపిక!',
    'suitability.notRecommended': 'సిఫారసు చేయబడలేదు',
    'suitability.suitableFor': 'కు సరిఅయ్యేది',
    'suitability.suitableIn': 'మీ స్థానంలో సమయంలో',
    'suitability.season': 'సీజన్‌',
    'suitability.notRecommendedFor': 'కు సిఫారసు చేయబడలేదు',
    'suitability.during': 'సమయంలో',
    'suitability.startGuidance': 'వ్యవసాయ గైడెన్స్ ప్రారంభించండి',
    'suitability.selectAnother': 'దయచేసి మీ నేల రకానికి సరిఅయ్యే మరొక పంటను ఎంచుకోండి.',
    'suitability.changeCrop': 'పంటను మార్చండి',

    // Profile
    'profile.backHome': 'హోమ్‌కు తిరిగి',

    // NotFound
    'notfound.oops': 'ఐ! పేజీ కనుగొనబడలేదు',
    'notfound.returnHome': 'హోమ్‌కు తిరిగి రండి',

    // Farming Guidance
    'farming.guidance': 'దశల్లా వ్యవసాయ గైడెన్స్',
    'farming.growing': 'పెంచుతున్న',
    'farming.inSeason': 'లో',
    'farming.reminderSet': 'రిమైండర్ సెట్ చేయబడింది!',
    'farming.reminderWill': 'మీరు గురించి రిమైండర్ పొందుతారు',
    'farming.alreadySet': 'ఇప్పటికే సెట్ చేయబడింది',
    'farming.reminderAlready': 'కోసం రిమైండర్',
    'farming.completed': 'దశ పూర్తవైనది!',
    'farming.markedComplete': 'పూర్తిగా గుర్తించబడింది',
    'farming.congratulations': 'అభినందనలు! 🎉',
    'farming.completedAll': 'మీరు కోసం అన్ని వ్యవసాయ గైడెన్స్ దశలను పూర్తి చేసారు',
    'farming.completeInSeason': 'లో',
    'farming.progressSummary': 'మీ పురోగతి సారాంశం',
    'farming.stagesCompleted': 'దశలు పూర్తిచేయబడ్డాయి',
    'farming.remindersSet': 'రిమైండర్లు సెట్ చేయబడ్డాయి',
    'farming.location': 'స్థానం',
  },
};

// Language names for UI display
export const languageNames = {
  en: 'English',
  te: 'తెలుగు',
} as const;
