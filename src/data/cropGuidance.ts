// Comprehensive crop guidance data for Indian farmers
export interface CropGuide {
  name: string;
  description: string;
  waterNeeds: string;
  seasons: string[];
  soilType: string[];
  temperature: string;
  harvestDays: string;
  yield: string;
  doList: string[];
  dontList: string[];
  tips: string[];
  fertilizer: string;
  pests: string[];
  controlMeasures: string[];
  diseases?: {
    name: string;
    symptoms: string[];
    remedies: string[];
  }[];
}

export const cropGuideData: Record<string, CropGuide> = {
  "Rice": {
    name: "Rice",
    description: "Staple cereal crop, ideal for wet areas and monsoon regions",
    diseases: [
      {
        name: "Blast (Pyricularia oryzae)",
        symptoms: [
          "Small diamond-shaped lesions on leaves",
          "Neck rot leading to empty grains",
          "Lesions may coalesce causing leaf drying"
        ],
        remedies: [
          "Use resistant varieties",
          "Maintain balanced nitrogen levels",
          "Spray tricyclazole or validamycin as per label",
          "Avoid dense planting and improve air circulation"
        ]
      },
      {
        name: "Bacterial Leaf Blight",
        symptoms: ["Water-soaked lesions at leaf tips", "Yellowing and wilting of leaves"],
        remedies: ["Use disease-free seed", "Avoid excessive nitrogen", "Apply copper-based bactericide in early stages"]
      }
    ],
    waterNeeds: "High - requires standing water during growing season",
    seasons: ["Kharif (Monsoon)"],
    soilType: ["Alluvial Soil", "Loamy Soil"],
    temperature: "20-30°C",
    harvestDays: "120-150 days",
    yield: "50-60 quintals/hectare",
    doList: [
      "Maintain 5cm water level during vegetative stage",
      "Use certified seeds for better yield",
      "Apply NPK fertilizer as per soil test",
      "Control weeds at 45 days",
      "Harvest when 70% grains turn golden",
    ],
    dontList: [
      "Don't delay transplanting beyond 45 days of nursery",
      "Don't apply excess nitrogen",
      "Don't harvest when grains are wet",
      "Don't store wet paddy",
    ],
    tips: [
      "SRI method increases yield by 20-30%",
      "Alternate wetting and drying saves water",
      "Use weedicide to control water weeds",
      "Spray fungicide if leaf blast appears",
    ],
    fertilizer: "60:40:40 NPK per hectare",
    pests: ["Stem borer", "Leaf folder", "Gall midge"],
    controlMeasures: [
      "Use light traps for adult moths",
      "Spray chlorantraniliprole for stem borer",
      "Remove infected tillers manually",
    ],
  },
  "Wheat": {
    name: "Wheat",
    description: "Winter cereal crop, main food grain of India",
    waterNeeds: "Medium - 4-6 irrigations in Indo-Gangetic plains",
    seasons: ["Rabi (Winter)"],
    soilType: ["Alluvial Soil", "Loamy Soil"],
    temperature: "15-20°C",
    harvestDays: "120-150 days",
    yield: "45-50 quintals/hectare",
    doList: [
      "Sow in November-December for best yield",
      "Use certified seeds at 100 kg/hectare",
      "First irrigation at CRI (Crown Root Initiation)",
      "Apply DAP at sowing and urea at growth stages",
      "Harvest when moisture is 10-12%",
    ],
    dontList: [
      "Don't sow late (after December 25)",
      "Don't use old or mixed variety seeds",
      "Don't skip irrigation during critical stages",
      "Don't harvest with high moisture",
    ],
    tips: [
      "Combine planting methods save labor",
      "Use drip for water-scarce areas",
      "Rotate with legumes for soil health",
      "Store in cool, dry place after harvest",
    ],
    fertilizer: "120:60:40 NPK per hectare",
    pests: ["Armyworm", "Aphids", "Termites"],
    controlMeasures: [
      "Spray monocrotophos for armyworm",
      "Use yellow sticky traps for aphids",
      "Treat seed with chlorpyrifos for termites",
    ],
  },
  "Maize": {
    name: "Maize",
    description: "Versatile cereal crop for food, feed, and industry",
    waterNeeds: "Medium-High - 500-600mm depending on season",
    seasons: ["Kharif", "Rabi", "Summer"],
    soilType: ["Black Soil", "Red Soil", "Loamy Soil"],
    temperature: "18-27°C",
    harvestDays: "90-120 days",
    yield: "40-50 quintals/hectare",
    doList: [
      "Use hybrid seeds for better yield",
      "Sow at 20kg/hectare seed rate",
      "Spacing: 60cm x 25cm for single cross hybrids",
      "Apply 150:75:40 NPK per hectare",
      "Intercrop with pulses or beans",
    ],
    dontList: [
      "Don't use low-quality seeds",
      "Don't exceed seed rate",
      "Don't skip weeding at 20-40 DAS",
      "Don't harvest immature cobs",
    ],
    tips: [
      "Timely detasseling in hybrid production",
      "Push/pull technology for pest management",
      "Summer maize gives higher prices",
      "Use improved varieties for each season",
    ],
    fertilizer: "150:75:40 NPK per hectare",
    pests: ["Stem borer", "Fall armyworm", "Shoot fly"],
    controlMeasures: [
      "Use Bt maize hybrids where available",
      "Spray spinosad for fall armyworm",
      "Apply carbofuran at sowing for shoot fly",
    ],
  },
  "Cotton": {
    name: "Cotton",
    description: "Cash crop, white gold of India",
    waterNeeds: "High - 7-10 irrigations or 600-900mm rainfall",
    seasons: ["Kharif"],
    soilType: ["Black Soil", "Red Soil"],
    temperature: "21-30°C",
    harvestDays: "150-180 days",
    yield: "15-20 quintals/hectare (seed cotton)",
    doList: [
      "Sow Bt cotton varieties",
      "Maintain 90 x 60cm spacing",
      "Apply 120:60:60 NPK per hectare",
      "Irrigate at critical stages",
      "Pick mature bolls regularly",
    ],
    dontList: [
      "Don't grow conventional cotton if Bt available",
      "Don't harvest wet cotton",
      "Don't mix different varieties",
      "Don't skip irrigation during flower/boll stage",
    ],
    tips: [
      "Spray neem oil for whiteflies",
      "Use pheromone traps for bollworms",
      "Avoid cotton monoculture",
      "Diversify with sugarcane or pulses",
    ],
    fertilizer: "120:60:60 NPK per hectare",
    pests: ["Bollworm", "Whitefly", "Thrips"],
    controlMeasures: [
      "Use pheromone traps",
      "Spray insecticides only when needed",
      "Encourage natural enemies",
    ],
    diseases: [
      {
        name: "Bacterial Blight",
        symptoms: ["Angular water-soaked lesions on leaves", "Defoliation and boll rot"],
        remedies: ["Use certified disease-free seed", "Rotate crops", "Apply copper fungicides as advised"]
      },
      {
        name: "Verticillium Wilt",
        symptoms: ["Yellowing of lower leaves", "Stunted growth and wilting"],
        remedies: ["Use resistant varieties", "Avoid infected fields", "Practice crop rotation and soil solarization"]
      }
    ],
  },
  "Groundnut": {
    name: "Groundnut",
    description: "Oil seed and food crop, rich in protein and oil",
    waterNeeds: "Medium - 500-600mm rainfall",
    seasons: ["Kharif", "Rabi"],
    soilType: ["Sandy Soil", "Red Soil", "Loamy Soil"],
    temperature: "20-28°C",
    harvestDays: "90-130 days",
    yield: "20-30 quintals/hectare (pod yield)",
    doList: [
      "Use Spanish or Valencia varieties",
      "Sow at 100 kg/hectare seed rate",
      "Spacing: 30cm x 10cm",
      "Apply 20:40:40 NPK per hectare",
      "Harvest when 70% pods are mature",
    ],
    dontList: [
      "Don't plant in waterlogged areas",
      "Don't delay harvest after maturity",
      "Don't expose harvested pods to rain",
      "Don't store with high moisture",
    ],
    tips: [
      "Harvest manually for better quality",
      "Dry to 8-10% moisture before storage",
      "Use pod quality grading for export",
      "Intercrop with finger millet or cotton",
    ],
    fertilizer: "20:40:40 NPK per hectare",
    pests: ["Leaf folder", "Tikka disease", "Stem rot"],
    controlMeasures: [
      "Use disease-resistant varieties",
      "Spray mancozeb for leaf spots",
      "Avoid water stagnation",
    ],
    diseases: [
      {
        name: "Tikka (Early Leaf Spot)",
        symptoms: ["Small brown spots on leaves", "Premature leaf drop and reduced photosynthesis"],
        remedies: ["Use resistant varieties", "Apply mancozeb or chlorothalonil", "Remove and destroy infected residues"]
      },
      {
        name: "Stem Rot",
        symptoms: ["Stem decay at collar region", "Wilting and plant collapse"],
        remedies: ["Avoid waterlogging", "Deep summer ploughing to expose sclerotia", "Apply recommended fungicides"]
      }
    ],
  },
  "Sugarcane": {
    name: "Sugarcane",
    description: "Cash crop, sugar and jaggery production",
    waterNeeds: "High - 1200-2500mm rainfall or irrigation",
    seasons: ["Kharif", "Rabi"],
    soilType: ["Alluvial Soil", "Loamy Soil"],
    temperature: "20-30°C",
    harvestDays: "12-18 months",
    yield: "60-70 tonnes/hectare",
    doList: [
      "Use 2-3 bud setts for planting",
      "Row spacing: 90-120cm",
      "Apply 150:75:75 NPK per hectare",
      "Harvest at 11-12 months for juice",
      "Apply gypsum if soil is alkaline",
    ],
    dontList: [
      "Don't use diseased setts",
      "Don't flood immediately after planting",
      "Don't harvest immature canes",
      "Don't store cane for long before crushing",
    ],
    tips: [
      "Vinasse application improves soil health",
      "Use bio-fertilizers for sustainability",
      "Press mud compost reduces fertilizer need",
      "Intercrop with legumes in first season",
    ],
    fertilizer: "150:75:75 NPK per hectare",
    pests: ["Shoot borer", "Scale insect", "Wilt disease"],
    controlMeasures: [
      "Burn crop residue to reduce pest carryover",
      "Use neem-based insecticides",
      "Plant disease-free material",
    ],
  },
  "Tomato": {
    name: "Tomato",
    description: "High-value vegetable crop",
    waterNeeds: "Medium - 450-600mm rainfall",
    seasons: ["Kharif (Monsoon)", "Rabi (Winter)"],
    soilType: ["Loamy Soil", "Alluvial Soil"],
    temperature: "20-25°C",
    harvestDays: "60-90 days (from transplanting)",
    yield: "25-40 tonnes/hectare",
    doList: [
      "Raise nursery 4-6 weeks before transplanting",
      "Plant spacing: 60x45cm",
      "Support plants with stakes/strings",
      "Apply 80:40:40 NPK per hectare",
      "Pick red-ripe fruits for better price",
    ],
    dontList: [
      "Don't use diseased nursery plants",
      "Don't plant in heavy rainfall areas without drainage",
      "Don't overirregate at flowering stage",
      "Don't harvest green tomatoes",
    ],
    tips: [
      "Spray neem oil for whiteflies",
      "Use drip irrigation for water efficiency",
      "Mulching reduces water stress",
      "Intercrop with basil for pest control",
    ],
    fertilizer: "80:40:40 NPK per hectare",
    pests: ["Whitefly", "Fruit borer", "Early blight"],
    controlMeasures: [
      "Spray spinosad for fruit borer",
      "Use yellow sticky traps",
      "Spray mancozeb for blight",
    ],
    diseases: [
      {
        name: "Early Blight (Alternaria)",
        symptoms: ["Brown concentric lesions on older leaves", "Fruit spotting and reduced yield"],
        remedies: ["Remove infected leaves", "Apply mancozeb or chlorothalonil", "Rotate crops and avoid excessive nitrogen"]
      },
      {
        name: "Late Blight (Phytophthora)",
        symptoms: ["Water-soaked lesions on leaves and stems", "Rapid collapse in cool wet weather"],
        remedies: ["Use resistant varieties", "Apply copper-based fungicides promptly", "Ensure good drainage and avoid overhead irrigation"]
      }
    ],
  },
  "Onion": {
    name: "Onion",
    description: "Bulb vegetable, spice crop",
    waterNeeds: "Medium - 450-500mm rainfall",
    seasons: ["Kharif (Monsoon)", "Rabi (Winter)"],
    soilType: ["Loamy Soil", "Well-drained Sandy Loam"],
    temperature: "13-24°C",
    harvestDays: "120-150 days",
    yield: "25-40 tonnes/hectare",
    doList: [
      "Use certified seeds or quality sets",
      "Spacing: 30 x 10cm for seed crop, 15 x 10cm for sets",
      "Apply 100:50:50 NPK per hectare",
      "Harvest when foliage dies back and bends",
      "Cure bulbs in shade for 2-3 weeks",
    ],
    dontList: [
      "Don't plant in waterlogged areas",
      "Don't use unblemished seed rates",
      "Don't harvest immature bulbs",
      "Don't expose cured bulbs to sun",
    ],
    tips: [
      "Mulching conserves moisture",
      "Organic mulch improves soil",
      "Store in cool, well-ventilated place",
      "Crop rotation prevents disease buildup",
    ],
    fertilizer: "100:50:50 NPK per hectare",
    pests: ["Thrips", "Purple blotch", "Basal rot"],
    controlMeasures: [
      "Spray imidacloprid for thrips",
      "Use disease-free sets",
      "Avoid waterlogging for basal rot",
    ],
  },
  "Chili": {
    name: "Chili",
    description: "Spice crop, high-value vegetable",
    waterNeeds: "Medium - 600-750mm rainfall",
    seasons: ["Kharif"],
    soilType: ["Red Soil", "Loamy Soil"],
    temperature: "20-30°C",
    harvestDays: "150-180 days",
    yield: "2-3 tonnes/hectare (dry chili)",
    doList: [
      "Raise nursery in raised beds",
      "Transplant after 45-60 days",
      "Spacing: 60 x 45cm",
      "Apply 60:40:40 NPK per hectare",
      "Harvest at maturity for red color",
    ],
    dontList: [
      "Don't plant in shade",
      "Don't allow water stagnation",
      "Don't harvest unripe chilis",
      "Don't stack wet chilis for drying",
    ],
    tips: [
      "Drip irrigation is ideal",
      "Leaf curl virus is a major concern - control whitefly",
      "Intercrop with pulses",
      "Dry chilis at 60-70°C for quality",
    ],
    fertilizer: "60:40:40 NPK per hectare",
    pests: ["Whitefly", "Leaf curl virus", "Anthracnose"],
    controlMeasures: [
      "Control whitefly with neem spray",
      "Remove infected plants to prevent spread",
      "Use disease-free seeds",
    ],
    diseases: [
      {
        name: "Anthracnose",
        symptoms: ["Sunken dark lesions on fruits", "Fruit rot during storage"],
        remedies: ["Use well-drained beds", "Spray carbendazim or mancozeb", "Harvest and store carefully to avoid bruising"]
      },
      {
        name: "Leaf Curl Virus",
        symptoms: ["Curling and yellowing of leaves", "Stunted growth and reduced fruiting"],
        remedies: ["Control whitefly vectors", "Remove and destroy infected plants", "Use resistant varieties"]
      }
    ],
  },
  "Potato": {
    name: "Potato",
    description: "Important vegetable and carbohydrate source",
    waterNeeds: "Medium - 450-600mm",
    seasons: ["Rabi (Winter)"],
    soilType: ["Loamy Soil", "Sandy Loam"],
    temperature: "15-20°C",
    harvestDays: "90-120 days",
    yield: "25-30 tonnes/hectare",
    doList: [
      "Use certified seed potato (20-25g)",
      "Spacing: 60 x 20cm",
      "Apply 60:40:40 NPK per hectare",
      "Ridge planting improves yield",
      "Harvest when foliage dries completely",
    ],
    dontList: [
      "Don't use undersized or diseased seed",
      "Don't plant in acidic soils",
      "Don't harvest with knife (use spade)",
      "Don't expose harvested potatoes to light",
    ],
    tips: [
      "Earthing up 2-3 times improves yield",
      "Spray on green foliage for nutrients",
      "Store in cool, dark, well-ventilated room",
      "Crop rotation prevents pest buildup",
    ],
    fertilizer: "60:40:40 NPK per hectare",
    pests: ["Leaf hopper", "Late blight", "Bacterial wilt"],
    controlMeasures: [
      "Spray mancozeb weekly during monsoon",
      "Remove affected leaves",
      "Use certified disease-free seed",
    ],
    diseases: [
      {
        name: "Late Blight (Phytophthora infestans)",
        symptoms: ["Dark lesions on leaves and stems", "Tubers develop firm brown rot"],
        remedies: ["Use certified seed tubers", "Spray contact and systemic fungicides (e.g., mancozeb + metalaxyl)", "Avoid prolonged leaf wetness"]
      },
      {
        name: "Bacterial Wilt",
        symptoms: ["Sudden wilting of plants", "Brown discoloration in vascular tissue"],
        remedies: ["Use clean seed", "Avoid planting in infected fields", "Rotate with non-host crops"]
      }
    ],
  },
  "Banana": {
    name: "Banana",
    description: "Tropical fruit crop, high income",
    waterNeeds: "High - 1500-2250mm rainfall",
    seasons: ["Year-round"],
    soilType: ["Loamy Soil", "Alluvial Soil"],
    temperature: "20-30°C",
    harvestDays: "9-12 months (planting to harvest)",
    yield: "40-50 tonnes/hectare",
    doList: [
      "Use tissue culture plants for disease resistance",
      "Spacing: 2.5 x 2.5m",
      "Apply 150:100:200 NPK per hectare per year",
      "Remove weeds regularly",
      "Harvest when fingers turn yellow-green",
    ],
    dontList: [
      "Don't use suckers from diseased plants",
      "Don't allow water stagnation",
      "Don't harvest green fruits",
      "Don't damage fingers during harvest",
    ],
    tips: [
      "Intercrop with ginger or turmeric in first year",
      "Mulching improves soil moisture",
      "Use drip irrigation for efficiency",
      "Store at 13-16°C for ripening",
    ],
    fertilizer: "150:100:200 NPK per hectare per year",
    pests: ["Sigatoka leaf spot", "Banana weevil", "Scale insect"],
    controlMeasures: [
      "Remove and burn infected leaves",
      "Spray mancozeb for leaf spot",
      "Use pheromone traps for weevil",
    ],
    diseases: [
      {
        name: "Panama Wilt (Fusarium)",
        symptoms: ["Yellowing, wilting and internal vascular browning", "Plants die slowly over months"],
        remedies: ["Use tolerant tissue-cultured planting material", "Avoid infected soil and practice strict sanitation", "Remove and destroy infected plants"]
      }
    ],
  },
  "Mango": {
    name: "Mango",
    description: "King of fruits, high-value fruit crop",
    waterNeeds: "Medium - 600-1000mm rainfall",
    seasons: ["Spring flowering, summer harvest"],
    soilType: ["Red Soil", "Loamy Soil"],
    temperature: "24-30°C",
    harvestDays: "3-4 years to first harvest",
    yield: "40-80 tonnes/hectare (mature orchard)",
    doList: [
      "Plant grafted saplings for early fruiting",
      "Spacing: 10 x 10m or 8 x 8m",
      "Apply 500:250:500 NPK per hectare per year",
      "Pruning shapes tree and improves yield",
      "Harvest at mature stage for better quality",
    ],
    dontList: [
      "Don't plant in waterlogged areas",
      "Don't over-prune young trees",
      "Don't harvest immature fruits",
      "Don't neglect major pests",
    ],
    tips: [
      "Drip irrigation improves yield and quality",
      "Panicle initiation spray for better flowering",
      "Intercrop with coconut or spices",
      "Maintain cool storage for longer shelf life",
    ],
    fertilizer: "500:250:500 NPK per hectare per year",
    pests: ["Stone weevil", "Hopper", "Anthracnose"],
    controlMeasures: [
      "Spray neem oil during flowering",
      "Prune and burn infected branches",
      "Use pheromone traps",
    ],
  },
  "Millets": {
    name: "Millets",
    description: "Group of small-grained cereals (ragi, bajra, jowar) drought-tolerant",
    waterNeeds: "Low - suited to low rainfall areas",
    seasons: ["Kharif", "Rabi"],
    soilType: ["Red Soil", "Black Soil", "Sandy Soil"],
    temperature: "20-32°C",
    harvestDays: "60-120 days depending on type",
    yield: "8-20 quintals/hectare",
    doList: [
      "Use local tolerant varieties",
      "Sow at recommended spacing",
      "Apply modest N and full P & K based on soil test",
      "Use timely weeding",
    ],
    dontList: ["Don't over-irrigate", "Don't use excessive nitrogen"],
    tips: ["Millets improve soil health and require low inputs"],
    fertilizer: "20:40:20 NPK per hectare (varies by crop)",
    pests: ["Shoot fly", "Stem borer"],
    controlMeasures: ["Use tolerant varieties", "Seed treatment with carbendazim"]
  },
  "Sorghum": {
    name: "Sorghum",
    description: "Drought-tolerant cereal (jowar) used for grain and fodder",
    waterNeeds: "Low-Medium",
    seasons: ["Kharif", "Rabi"],
    soilType: ["Black Soil", "Red Soil", "Loamy Soil"],
    temperature: "22-30°C",
    harvestDays: "90-120 days",
    yield: "10-25 quintals/hectare",
    doList: ["Use certified hybrid seed", "Maintain 45-60cm row spacing", "Apply balanced fertilizer"],
    dontList: ["Don't transplant sorghum; direct sowing is preferred"],
    tips: ["Conservation agriculture boosts yields in dry areas"],
    fertilizer: "40:30:20 NPK per hectare",
    pests: ["Stem borer", "Shoot fly"],
    controlMeasures: ["Use pheromone traps", "Seed treatment with imidacloprid"]
  },
  "Pulses": {
    name: "Pulses",
    description: "Generic group of legume crops (lentils, chickpea, pigeon pea) that fix nitrogen",
    waterNeeds: "Low-Medium",
    seasons: ["Rabi", "Kharif"],
    soilType: ["Loamy Soil", "Black Soil", "Alluvial Soil"],
    temperature: "15-30°C depending on species",
    harvestDays: "60-150 days",
    yield: "6-18 quintals/hectare",
    doList: ["Inoculate seed with Rhizobium where needed", "Use recommended spacing and timely weeding"],
    dontList: ["Don't over-apply nitrogen fertilizers"],
    tips: ["Pulses improve soil fertility in rotations"],
    fertilizer: "20:40:20 NPK per hectare (species dependent)",
    pests: ["Pod borer", "Aphids"],
    controlMeasures: ["Use biocontrol and trap cropping", "Spray Bt formulations for pod borer"]
  },
  "Chickpea": {
    name: "Chickpea",
    description: "Cool-season pulse crop (Bengal gram) important for protein",
    waterNeeds: "Low - suited to rainfed and residual moisture",
    seasons: ["Rabi"],
    soilType: ["Loamy Soil", "Black Soil"],
    temperature: "15-25°C",
    harvestDays: "90-120 days",
    yield: "8-12 quintals/hectare",
    doList: ["Use certified seed", "Sow at recommended depth and spacing", "Use Rhizobium inoculant"],
    dontList: ["Don't apply high doses of nitrogen"],
    tips: ["Deep sowing in light soils helps establishment"],
    fertilizer: "20:40:20 NPK per hectare",
    pests: ["Pod borer", "Helicoverpa"],
    controlMeasures: ["Use pheromone traps", "Apply spinosad if thresholds exceeded"]
  },
  "Lentil": {
    name: "Lentil",
    description: "Short-duration cool-season pulse (masoor)",
    waterNeeds: "Low",
    seasons: ["Rabi"],
    soilType: ["Loamy Soil", "Alluvial Soil"],
    temperature: "10-25°C",
    harvestDays: "80-120 days",
    yield: "6-10 quintals/hectare",
    doList: ["Use early-maturing varieties", "Avoid waterlogging"],
    dontList: ["Don't sow late into warm season"],
    tips: ["Combine sowing and thinning to save labor"],
    fertilizer: "Minimal P as needed; inoculate with Rhizobium",
    pests: ["Aphids", "Pod borer"],
    controlMeasures: ["Use neem seed extract for aphids", "Seed treatment for damping off"]
  },
  "Pigeon Pea": {
    name: "Pigeon Pea",
    description: "Long-duration pulse (tur) used in semi-arid regions",
    waterNeeds: "Low-Medium",
    seasons: ["Kharif", "Rabi (in irrigated areas)"],
    soilType: ["Red Soil", "Loamy Soil"],
    temperature: "20-35°C",
    harvestDays: "150-180 days (long duration)",
    yield: "6-12 quintals/hectare",
    doList: ["Use long-duration varieties where rainfall reliable", "Plant on ridges in light soils"],
    dontList: ["Don't waterlog roots"],
    tips: ["Intercropping with cereals improves land use"],
    fertilizer: "20:40:20 NPK per hectare",
    pests: ["Pod borer", "Leaf miner"],
    controlMeasures: ["Use biopesticides and timely picking", "Pheromone traps for pod borer"]
  },
  "Mung Bean": {
    name: "Mung Bean",
    description: "Short-duration summer pulse (green gram)",
    waterNeeds: "Low-Medium",
    seasons: ["Kharif", "Summer"],
    soilType: ["Loamy Soil", "Sandy Loam"],
    temperature: "25-35°C",
    harvestDays: "60-90 days",
    yield: "6-12 quintals/hectare",
    doList: ["Sow in warm soils", "Use inoculant for nitrogen fixation"],
    dontList: ["Don't sow in waterlogged fields"],
    tips: ["Short duration allows catch cropping"],
    fertilizer: "Minimal; P as needed",
    pests: ["White fly", "Aphids"],
    controlMeasures: ["Use sticky traps and neem sprays"]
  },
  "Black Gram": {
    name: "Black Gram",
    description: "Urad bean, important Rabi pulse in India",
    waterNeeds: "Low-Medium",
    seasons: ["Rabi", "Kharif (short-duration)"],
    soilType: ["Loamy Soil", "Alluvial Soil"],
    temperature: "20-30°C",
    harvestDays: "70-100 days",
    yield: "6-10 quintals/hectare",
    doList: ["Use quality seed", "Inoculate seed for better N fixation"],
    dontList: ["Don't delay harvest to avoid shattering"],
    tips: ["Small area rotations help break pest cycles"],
    fertilizer: "Light P; avoid heavy N",
    pests: ["Bruchids", "Aphids"],
    controlMeasures: ["Dry seed thoroughly before storage", "Use diatomaceous earth in storage"]
  },
  "Barley": {
    name: "Barley",
    description: "Cold-season cereal used for fodder and malting",
    waterNeeds: "Low-Medium",
    seasons: ["Rabi"],
    soilType: ["Loamy Soil", "Alluvial Soil"],
    temperature: "10-20°C",
    harvestDays: "90-120 days",
    yield: "20-30 quintals/hectare",
    doList: ["Sow early in winter regions", "Use recommended seed rate"],
    dontList: ["Don't over-irrigate"],
    tips: ["Useful as a short-duration break crop"],
    fertilizer: "60:30:20 NPK per hectare",
    pests: ["Armyworm", "Aphids"],
    controlMeasures: ["Monitor and spray as needed"]
  },
  "Oats": {
    name: "Oats",
    description: "Cereal for fodder and human food (oatmeal)",
    waterNeeds: "Medium",
    seasons: ["Rabi", "Winter"],
    soilType: ["Loamy Soil"],
    temperature: "10-25°C",
    harvestDays: "90-120 days",
    yield: "20-30 quintals/hectare",
    doList: ["Use for green fodder and grain production"],
    dontList: ["Don't plant in very hot areas"],
    tips: ["Good for soil cover and erosion control"],
    fertilizer: "50:30:20 NPK per hectare",
    pests: ["Aphids"],
    controlMeasures: ["Use integrated pest management"]
  },
  "Jute": {
    name: "Jute",
    description: "Fiber crop grown in humid, alluvial soils",
    waterNeeds: "High - requires standing water in early stages",
    seasons: ["Kharif"],
    soilType: ["Alluvial Soil"],
    temperature: "20-35°C",
    harvestDays: "100-150 days",
    yield: "3-4 tonnes fiber/ha",
    doList: ["Ensure puddled, well-prepared seedbed", "Timely retting for fiber quality"],
    dontList: ["Don't expose retted fiber to rain"],
    tips: ["Crop needs humid conditions for best fiber"],
    fertilizer: "60:30:30 NPK per hectare",
    pests: ["Jute semilooper", "Stem rot"],
    controlMeasures: ["Rotate with cereals", "Use recommended fungicides"]
  },
  "Tobacco": {
    name: "Tobacco",
    description: "Commercial leaf crop requiring careful curing",
    waterNeeds: "Medium",
    seasons: ["Kharif", "Rabi depending on type"],
    soilType: ["Loamy Soil"],
    temperature: "20-30°C",
    harvestDays: "90-140 days",
    yield: "2-3 tonnes dry leaf/ha",
    doList: ["Use disease-free seedlings", "Cure leaves properly after harvest"],
    dontList: ["Don't irrigate heavily before harvest"],
    tips: ["Curing quality determines market price"],
    fertilizer: "100:50:50 NPK per hectare",
    pests: ["Tobacco caterpillar", "Aphids"],
    controlMeasures: ["Use pheromone traps and selective insecticides"]
  },
  "Soybean": {
    name: "Soybean",
    description: "Protein-rich oilseed crop used for food and oil",
    waterNeeds: "Medium",
    seasons: ["Kharif"],
    soilType: ["Black Soil", "Loamy Soil"],
    temperature: "20-30°C",
    harvestDays: "90-120 days",
    yield: "10-20 quintals/hectare",
    doList: ["Inoculate seed with Bradyrhizobium", "Use 40-50 cm spacing"],
    dontList: ["Don't over-irrigate"],
    tips: ["Harvest when pods are dry for best quality"],
    fertilizer: "Light N; P and K as per soil test",
    pests: ["Pod borer", "Aphids"],
    controlMeasures: ["Use biopesticides and traps"]
  },
  "Mustard": {
    name: "Mustard",
    description: "Oilseed crop suited to cool climates",
    waterNeeds: "Low-Medium",
    seasons: ["Rabi"],
    soilType: ["Loamy Soil"],
    temperature: "10-25°C",
    harvestDays: "90-120 days",
    yield: "8-12 quintals/hectare",
    doList: ["Sow at recommended seed rate", "Use sulfur-containing fertilizers if needed"],
    dontList: ["Don't delay sowing"],
    tips: ["Good partner in crop rotation"],
    fertilizer: "60:30:20 NPK per hectare",
    pests: ["Aphids", "Stem rot"],
    controlMeasures: ["Use tolerant varieties and seed treatment"]
  },
  "Sunflower": {
    name: "Sunflower",
    description: "Oilseed crop tolerant to drought",
    waterNeeds: "Low-Medium",
    seasons: ["Kharif", "Rabi (irrigated)"],
    soilType: ["Loamy Soil", "Black Soil"],
    temperature: "20-30°C",
    harvestDays: "90-120 days",
    yield: "8-15 quintals/hectare",
    doList: ["Use hybrid seeds for higher yield", "Protect from birds at flowering"],
    dontList: ["Don't waterlog roots"],
    tips: ["Helps diversify cropping systems"],
    fertilizer: "80:40:40 NPK per hectare",
    pests: ["Stem rot", "Sunflower moth"],
    controlMeasures: ["Rotate crops and use seed treatment"]
  },
  "Rapeseed": {
    name: "Rapeseed",
    description: "Oilseed (canola family) similar to mustard",
    waterNeeds: "Low-Medium",
    seasons: ["Rabi"],
    soilType: ["Loamy Soil"],
    temperature: "10-25°C",
    harvestDays: "100-140 days",
    yield: "8-12 quintals/hectare",
    doList: ["Use recommended varieties", "Timely weed control"],
    dontList: ["Don't over-fertilize with N"],
    tips: ["Good for cool areas with short winters"],
    fertilizer: "60:30:20 NPK per hectare",
    pests: ["Aphids"],
    controlMeasures: ["Use IPM and resistant varieties"]
  },
  "Sesame": {
    name: "Sesame",
    description: "Drought-tolerant oilseed used for oil and seeds",
    waterNeeds: "Low",
    seasons: ["Kharif"],
    soilType: ["Sandy Soil", "Loamy Soil"],
    temperature: "25-35°C",
    harvestDays: "90-120 days",
    yield: "4-8 quintals/hectare",
    doList: ["Harvest when capsules turn brown", "Dry seeds thoroughly before storage"],
    dontList: ["Don't store with high moisture"],
    tips: ["Low input crop suitable for marginal lands"],
    fertilizer: "Light P and K",
    pests: ["Capsule borer"],
    controlMeasures: ["Harvest promptly and sun-dry"]
  },
  "Coconut": {
    name: "Coconut",
    description: "Perennial palm crop for oil and copra",
    waterNeeds: "High",
    seasons: ["Year-round"],
    soilType: ["Laterite", "Sandy Loam"],
    temperature: "25-30°C",
    harvestDays: "3-6 years to bearing; continuous harvest",
    yield: "8-12 tonnes copra/ha (varies)",
    doList: ["Plant high-yielding varieties", "Maintain irrigation and fertilization"],
    dontList: ["Don't plant in waterlogged soils"],
    tips: ["Intercrop with banana and pineapple in early years"],
    fertilizer: "200:100:300 NPK per hectare per year",
    pests: ["Rhinoceros beetle", "Red palm weevil"],
    controlMeasures: ["Sanitation and pheromone traps"]
  },
  "Cashew": {
    name: "Cashew",
    description: "Tree nut crop suited to lateritic soils",
    waterNeeds: "Low-Medium",
    seasons: ["Year-round"],
    soilType: ["Laterite", "Sandy Loam"],
    temperature: "20-30°C",
    harvestDays: "3-5 years to first yield; full bearing after 8-10 years",
    yield: "1-2 tonnes kernel/ha (varies)",
    doList: ["Plant on well-drained soils", "Prune for light penetration"],
    dontList: ["Don't over-irrigate"],
    tips: ["Use mulch and organic amendments"],
    fertilizer: "50:25:50 NPK per hectare per year",
    pests: ["Tea mosquito bug", "Stem borer"],
    controlMeasures: ["Regular monitoring and neem oil sprays"]
  },
  "Tea": {
    name: "Tea",
    description: "Perennial beverage crop grown in hilly, acidic soils",
    waterNeeds: "High",
    seasons: ["Year-round (plucking cycles)"],
    soilType: ["Acidic Laterite"],
    temperature: "18-28°C",
    harvestDays: "3 years to establish; continuous plucking thereafter",
    yield: "Varies by leaf grade and region",
    doList: ["Pluck two leaves and bud", "Maintain shade and mulching"],
    dontList: ["Don't allow waterlogging"],
    tips: ["Good drainage and regular pruning increase yields"],
    fertilizer: "Split applications of NPK as per soil test",
    pests: ["Tea mosquito bug", "Looper caterpillars"],
    controlMeasures: ["Use biopesticides and field sanitation"]
  },
  "Coffee": {
    name: "Coffee",
    description: "Shade-loving perennial beverage crop (arabica/robusta)",
    waterNeeds: "Medium-High",
    seasons: ["Year-round"],
    soilType: ["Well-drained Loam", "Laterite"],
    temperature: "15-28°C",
    harvestDays: "3-4 years to first yield; continuous thereafter",
    yield: "Varies widely by system",
    doList: ["Provide shade and mulching", "Use organic manures"],
    dontList: ["Don't expose seedlings to direct harsh sun"],
    tips: ["Intercrop with legumes and spice trees"],
    fertilizer: "Split NPK applications and organic manures",
    pests: ["Berry borer", "Nematodes"],
    controlMeasures: ["Sanitation, traps, and biological control"]
  },
  "Arecanut": {
    name: "Arecanut",
    description: "Tropical palm crop used for betel nut production",
    waterNeeds: "High",
    seasons: ["Year-round"],
    soilType: ["Laterite", "Loamy"],
    temperature: "20-30°C",
    harvestDays: "3-5 years to bearing; continuous harvest",
    yield: "Varies; 4-8 tonnes/ha of nuts (fresh)",
    doList: ["Maintain shade and regular irrigation"],
    dontList: ["Don't allow root rot via poor drainage"],
    tips: ["Intercrop with coconut and pepper in early years"],
    fertilizer: "200:100:200 NPK per hectare per year",
    pests: ["Mahogany shoot borer"],
    controlMeasures: ["Pheromone traps and sanitation"]
  },
  "Vegetables": {
    name: "Vegetables",
    description: "Mixed vegetable group; management depends on species",
    waterNeeds: "Medium-High",
    seasons: ["Year-round (crop-specific)"],
    soilType: ["Loamy Soil", "Alluvial Soil"],
    temperature: "Varies by crop",
    harvestDays: "Varies",
    yield: "Varies",
    doList: ["Follow crop-specific nursery and spacing guidelines", "Use drip irrigation and mulching"],
    dontList: ["Don't mix incompatible varieties in same bed"],
    tips: ["Rotate crops and use organic matter for soil health"],
    fertilizer: "Follow crop-specific recommendations",
    pests: ["Varies (aphids, whiteflies, caterpillars)"],
    controlMeasures: ["Integrated pest management and traps"]
  },
  "Garlic": {
    name: "Garlic",
    description: "Bulb crop used as spice and medicine",
    waterNeeds: "Low-Medium",
    seasons: ["Rabi"],
    soilType: ["Loamy", "Well-drained Sandy Loam"],
    temperature: "10-20°C",
    harvestDays: "90-180 days depending on planting time",
    yield: "8-15 tonnes/ha (green and cured bulbs)",
    doList: ["Plant disease-free cloves", "Avoid waterlogging"],
    dontList: ["Don't plant in very acidic soils"],
    tips: ["Cure bulbs well before storage"],
    fertilizer: "60:40:40 NPK per hectare",
    pests: ["Onion thrips"],
    controlMeasures: ["Use reflective mulch and neem oil"]
  },
  "Cabbage": {
    name: "Cabbage",
    description: "Leafy cole crop for temperate and subtropical regions",
    waterNeeds: "Medium",
    seasons: ["Rabi", "Kharif (highland)"],
    soilType: ["Loamy Soil"],
    temperature: "15-25°C",
    harvestDays: "70-120 days",
    yield: "30-50 tonnes/ha",
    doList: ["Transplant uniform seedlings", "Keep consistent moisture"],
    dontList: ["Don't allow aphid buildup"],
    tips: ["Use row covers for early season protection"],
    fertilizer: "100:50:50 NPK per hectare",
    pests: ["Diamondback moth", "Aphids"],
    controlMeasures: ["Use Bacillus thuringiensis and neem"]
  },
  "Cauliflower": {
    name: "Cauliflower",
    description: "Cruciferous vegetable; needs cool climate for curd formation",
    waterNeeds: "Medium",
    seasons: ["Rabi"],
    soilType: ["Loamy Soil"],
    temperature: "12-20°C",
    harvestDays: "80-120 days",
    yield: "20-40 tonnes/ha",
    doList: ["Provide even moisture and avoid heat stress"],
    dontList: ["Don't let curds discolor from heat"],
    tips: ["Use blanching/tying for white curds"],
    fertilizer: "120:60:60 NPK per hectare",
    pests: ["Aphids", "Cabbage butterfly"],
    controlMeasures: ["Bt sprays and row covers"]
  },
  "Carrot": {
    name: "Carrot",
    description: "Root vegetable valued for beta-carotene",
    waterNeeds: "Medium",
    seasons: ["Rabi", "Kharif in cooler areas"],
    soilType: ["Sandy Loam"],
    temperature: "10-25°C",
    harvestDays: "70-120 days",
    yield: "20-40 tonnes/ha",
    doList: ["Use deep, stone-free seedbeds", "Thin seedlings for root development"],
    dontList: ["Don't transplant carrots"],
    tips: ["Keep consistent soil moisture for straight roots"],
    fertilizer: "60:40:40 NPK per hectare",
    pests: ["Carrot fly"],
    controlMeasures: ["Use crop covers and timely harvest"]
  },
  "Spinach": {
    name: "Spinach",
    description: "Fast-growing leafy green for local markets",
    waterNeeds: "Medium-High",
    seasons: ["Year-round (cool season best)"],
    soilType: ["Loamy Soil"],
    temperature: "10-25°C",
    harvestDays: "30-45 days (cut-and-come-again)",
    yield: "20-40 tonnes/ha (multiple harvests)",
    doList: ["Succession sow for steady supply", "Keep beds weed-free"],
    dontList: ["Don't let soils dry during leaf expansion"],
    tips: ["Use light shade in hot season"],
    fertilizer: "Light NPK for leaf yields",
    pests: ["Leaf miner"],
    controlMeasures: ["Remove affected leaves and use neem sprays"]
  },
  "Capsicum": {
    name: "Capsicum",
    description: "Bell pepper; high-value vegetable",
    waterNeeds: "Medium",
    seasons: ["Rabi", "Kharif (with irrigation)"],
    soilType: ["Loamy Soil"],
    temperature: "20-28°C",
    harvestDays: "70-120 days",
    yield: "15-30 tonnes/ha",
    doList: ["Use protected nurseries and transplant well", "Stake plants if tall varieties"],
    dontList: ["Don't over-fertilize nitrogen as it reduces fruiting"],
    tips: ["Mulch and drip irrigation improve quality"],
    fertilizer: "100:60:60 NPK per hectare",
    pests: ["Thrips", "Aphids"],
    controlMeasures: ["Use yellow sticky traps and neem"]
  },
  "Cucumber": {
    name: "Cucumber",
    description: "Vining summer vegetable",
    waterNeeds: "Medium-High",
    seasons: ["Kharif", "Summer"],
    soilType: ["Sandy Loam"],
    temperature: "20-30°C",
    harvestDays: "50-70 days",
    yield: "15-25 tonnes/ha",
    doList: ["Provide trellis for vines", "Harvest frequently for tender fruits"],
    dontList: ["Don't let fruits over-mature on vine"],
    tips: ["Harvest in morning for best shelf life"],
    fertilizer: "80:40:40 NPK per hectare",
    pests: ["Cucumber mosaic virus spread by aphids"],
    controlMeasures: ["Control aphids and rogue infected plants"]
  },
  "Gourd": {
    name: "Gourd",
    description: "Group of creeping vegetables (bitter gourd, bottle gourd)",
    waterNeeds: "Medium",
    seasons: ["Kharif", "Rabi depending on local climate"],
    soilType: ["Loamy Soil"],
    temperature: "20-30°C",
    harvestDays: "50-90 days",
    yield: "10-25 tonnes/ha",
    doList: ["Provide trellis and regular pruning"],
    dontList: ["Don't let vines become overcrowded"],
    tips: ["Intercrop with legumes for soil fertility"],
    fertilizer: "80:40:40 NPK per hectare",
    pests: ["Fruit flies"],
    controlMeasures: ["Use traps and timely harvest"]
  },
  "Spices": {
    name: "Spices",
    description: "Generic spices group (cumin, coriander, turmeric, ginger etc.)",
    waterNeeds: "Varies",
    seasons: ["Kharif", "Rabi", "Year-round depending on crop"],
    soilType: ["Loamy", "Laterite"],
    temperature: "Varies",
    harvestDays: "Varies",
    yield: "Varies",
    doList: ["Follow crop-specific nursery and spacing guidelines"],
    dontList: ["Don't use a one-size-fits-all approach"],
    tips: ["Consult crop-specific manuals for spices"],
    fertilizer: "Crop-specific",
    pests: ["Varies"],
    controlMeasures: ["IPM and cultural controls"]
  },
  "Turmeric": {
    name: "Turmeric",
    description: "Rhizome spice crop used for powder and medicine",
    waterNeeds: "Medium-High",
    seasons: ["Kharif"],
    soilType: ["Loamy", "Laterite"],
    temperature: "20-30°C",
    harvestDays: "7-9 months",
    yield: "10-25 quintals/ha (cured rhizome)",
    doList: ["Plant disease-free rhizomes", "Maintain mulch and moisture"],
    dontList: ["Don't expose rhizomes to sun during drying"],
    tips: ["Use FYM and good grading for market"],
    fertilizer: "100:50:100 NPK per hectare",
    pests: ["Rhizome rot"],
    controlMeasures: ["Seed treatment and fungicide dips"]
  },
  "Ginger": {
    name: "Ginger",
    description: "Rhizome spice crop for fresh and dried markets",
    waterNeeds: "Medium-High",
    seasons: ["Kharif"],
    soilType: ["Loamy", "Well-drained"],
    temperature: "22-30°C",
    harvestDays: "8-10 months",
    yield: "10-20 quintals/ha (dry ginger)",
    doList: ["Use clean seed rhizomes", "Maintain mulch and shade where necessary"],
    dontList: ["Don't plant in waterlogged soils"],
    tips: ["Intercrop with banana in initial years"],
    fertilizer: "120:60:120 NPK per hectare",
    pests: ["Rhizome rot"],
    controlMeasures: ["Use fungicide-treated seed"]
  },
  "Coriander": {
    name: "Coriander",
    description: "Herb and spice for seeds and leaves",
    waterNeeds: "Low-Medium",
    seasons: ["Rabi", "Kharif (cool areas)"],
    soilType: ["Loamy Soil"],
    temperature: "15-25°C",
    harvestDays: "60-90 days",
    yield: "6-10 quintals/ha (seed)",
    doList: ["Sow shallow and thin seedlings"],
    dontList: ["Don't delay harvest to avoid shattering"],
    tips: ["Dry seeds quickly and store in airtight containers"],
    fertilizer: "Light NPK",
    pests: ["Aphids"],
    controlMeasures: ["Use natural predators and neem"]
  },
  "Cumin": {
    name: "Cumin",
    description: "Aromatic seed spice for temperate-dry regions",
    waterNeeds: "Low",
    seasons: ["Kharif (late)"],
    soilType: ["Sandy Loam"],
    temperature: "20-30°C",
    harvestDays: "100-120 days",
    yield: "6-8 quintals/ha",
    doList: ["Keep weed-free fields", "Harvest in dry weather"],
    dontList: ["Don't expose seeds to moisture after harvest"],
    tips: ["High value but requires careful drying"],
    fertilizer: "Low N, moderate P & K",
    pests: ["Stem rot"],
    controlMeasures: ["Crop rotation and seed treatment"]
  },
  "Apple": {
    name: "Apple",
    description: "Temperate fruit grown in hill regions",
    waterNeeds: "Medium",
    seasons: ["Year-round management; flowering in spring"],
    soilType: ["Loamy, well-drained"],
    temperature: "0-25°C (chill requirement for many varieties)",
    harvestDays: "3-5 years to bearing; seasonal harvests",
    yield: "Varies widely by orchard management",
    doList: ["Choose site with chill hours", "Prune and manage pests"],
    dontList: ["Don't plant in frost pockets without protection"],
    tips: ["Thinning fruits improves size and quality"],
    fertilizer: "Split NPK and organic amendments",
    pests: ["Codling moth", "Aphids"],
    controlMeasures: ["Trapping and IPM"]
  },
  "Citrus": {
    name: "Citrus",
    description: "Orange, lemon, and related fruits for fresh market and juice",
    waterNeeds: "Medium-High",
    seasons: ["Year-round management; harvest varies by type"],
    soilType: ["Loamy, well-drained"],
    temperature: "15-30°C",
    harvestDays: "3-5 years to bearing; recurring harvests",
    yield: "Varies by species",
    doList: ["Provide regular irrigation and micronutrients"],
    dontList: ["Don't allow waterlogging"],
    tips: ["Grafting improves rootstock vigor and disease resistance"],
    fertilizer: "Split NPK and micronutrients",
    pests: ["Citrus psyllid", "Scaling insects"],
    controlMeasures: ["Use horticultural oils and biological controls"]
  },
  "Pomegranate": {
    name: "Pomegranate",
    description: "Drought-tolerant fruit crop with long shelf life",
    waterNeeds: "Low-Medium",
    seasons: ["Year-round management with summer fruiting"],
    soilType: ["Loamy, well-drained"],
    temperature: "20-35°C",
    harvestDays: "2-4 years to bearing; harvest season-specific",
    yield: "10-20 tonnes/ha (varies)",
    doList: ["Prune for vase-shape", "Protect from fruit cracking by balanced irrigation"],
    dontList: ["Don't over-irrigate before harvest"],
    tips: ["Mulch and drip irrigation improve quality"],
    fertilizer: "100:50:100 NPK per hectare",
    pests: ["Fruit borer"],
    controlMeasures: ["Bagging fruit and pheromone traps"]
  },
  "Grape": {
    name: "Grape",
    description: "Vineyard crop for table grapes and wine",
    waterNeeds: "Medium",
    seasons: ["Seasonal training and pruning; fruiting season varies"],
    soilType: ["Loamy, well-drained"],
    temperature: "15-30°C",
    harvestDays: "2-3 years to bearing; seasonal harvests",
    yield: "Varies greatly by cultivar and trellis system",
    doList: ["Provide trellis and regular pruning", "Protect from powdery mildew"],
    dontList: ["Don't over-fertilize with nitrogen"],
    tips: ["Cluster thinning improves quality"],
    fertilizer: "Split NPK and micronutrients",
    pests: ["Powdery mildew", "Fruit flies"],
    controlMeasures: ["Fungicidal sprays and netting"]
  },
  "Strawberry": {
    name: "Strawberry",
    description: "High-value berry crop needing protected cultivation in many regions",
    waterNeeds: "Medium-High",
    seasons: ["Winter in many Indian plains; year-round in protected systems"],
    soilType: ["Sandy Loam"],
    temperature: "8-25°C",
    harvestDays: "6-10 months to first substantial yield in new plantings",
    yield: "Varies by system (protected highest)",
    doList: ["Use raised beds and plastic mulch", "Protect from birds"],
    dontList: ["Don't expose roots to high heat"],
    tips: ["Protected tunnels increase yield and quality"],
    fertilizer: "Balanced NPK with micronutrients",
    pests: ["Grey mold"],
    controlMeasures: ["Sanitation and timely fungicide"]
  },
  "Papaya": {
    name: "Papaya",
    description: "Quick-fruiting tropical fruit for local and export markets",
    waterNeeds: "Medium-High",
    seasons: ["Year-round in tropics"],
    soilType: ["Loamy, well-drained"],
    temperature: "20-30°C",
    harvestDays: "6-12 months to first harvest depending on planting material",
    yield: "20-50 tonnes/ha (varies)",
    doList: ["Use disease-free papaya planting material", "Protect from wind"],
    dontList: ["Don't plant in waterlogged soils"],
    tips: ["Staking and regular pruning improve wind stability"],
    fertilizer: "100:60:100 NPK per hectare",
    pests: ["Papaya ringspot virus (vector aphids)"],
    controlMeasures: ["Use virus-free seedlings and rogue infected plants"]
  },
  "Pineapple": {
    name: "Pineapple",
    description: "Tropical fruit grown on smallholders for fresh and canning markets",
    waterNeeds: "Medium",
    seasons: ["Year-round"],
    soilType: ["Sandy Loam", "Laterite"],
    temperature: "20-30°C",
    harvestDays: "18-24 months for ratoon systems earlier",
    yield: "20-40 tonnes/ha",
    doList: ["Use well-drained beds", "Control weeds early"],
    dontList: ["Don't over-water causing root rot"],
    tips: ["Use organic mulch and fertilizer banding"],
    fertilizer: "100:50:100 NPK per hectare",
    pests: ["Mealy bugs"],
    controlMeasures: ["Use biological control and sanitation"]
  },
};

// Translate a block of text using LibreTranslate public instance.
// NOTE: For production use, replace with a paid/protected translation API and secure the key on the server.
export async function translateTextLibre(text: string, targetLang: string) {
  if (!text) return text;
  if (targetLang === 'en') return text;
  try {
    // Proxy translation via backend to avoid CORS/rate and to support providers with API keys
    const backend = (import.meta.env && import.meta.env.VITE_BACKEND_URL) || 'http://localhost:3001';
    const res = await fetch(`${backend}/translate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ q: text, source: 'en', target: targetLang }),
    });
    if (!res.ok) return text;
    const j = await res.json();
    return j.translatedText || text;
  } catch (e) {
    console.warn('[translateTextLibre] translation failed', e);
    return text;
  }
}

// Fetch a localized copy of a crop guide. Translations are cached in localStorage.
export async function fetchLocalizedCropGuide(name: string, lang: string): Promise<CropGuide | null> {
  if (!name) return null;
  const key = `cropGuide_${name}_${lang}`;
  try {
    const cached = localStorage.getItem(key);
    if (cached) return JSON.parse(cached) as CropGuide;
  } catch (e) {
    // ignore
  }

  const base = cropGuideData[name];
  if (!base) return null;
  if (lang === 'en') return base;

  // Build list of text segments to translate to minimize API calls.
  const segments: string[] = [];
  const push = (s?: string) => segments.push(s || '');

  push(base.name);
  push(base.description);
  push(base.waterNeeds);
  push(base.temperature);
  push(base.harvestDays);
  push(base.yield);
  push(base.fertilizer);
  base.seasons.forEach(push);
  base.soilType.forEach(push);
  base.doList.forEach(push);
  base.dontList.forEach(push);
  base.tips.forEach(push);
  base.pests.forEach(push);
  base.controlMeasures.forEach(push);
  if (base.diseases) {
    base.diseases.forEach((d) => {
      push(d.name);
      d.symptoms.forEach(push);
      d.remedies.forEach(push);
    });
  }

  // Combine into one string separated by a unique token to translate in a single request.
  const SEP = '\n---SEP---\n';
  const payload = segments.join(SEP);
  const translatedPayload = await translateTextLibre(payload, lang).catch(() => payload);
  const translatedSegments = translatedPayload.split(SEP);
  // If translation failed or returned same number of segments differ, fall back per-item translation.
  if (translatedSegments.length !== segments.length) {
    // translate items one by one (slower)
    for (let i = 0; i < segments.length; i++) {
      translatedSegments[i] = await translateTextLibre(segments[i], lang).catch(() => segments[i]);
    }
  }

  // Reconstruct the CropGuide
  let idx = 0;
  const translated: CropGuide = {
    name: translatedSegments[idx++] || base.name,
    description: translatedSegments[idx++] || base.description,
    waterNeeds: translatedSegments[idx++] || base.waterNeeds,
    temperature: translatedSegments[idx++] || base.temperature,
    harvestDays: translatedSegments[idx++] || base.harvestDays,
    yield: translatedSegments[idx++] || base.yield,
    fertilizer: translatedSegments[idx++] || base.fertilizer,
    seasons: base.seasons.map(() => translatedSegments[idx++] || ''),
    soilType: base.soilType.map(() => translatedSegments[idx++] || ''),
    doList: base.doList.map(() => translatedSegments[idx++] || ''),
    dontList: base.dontList.map(() => translatedSegments[idx++] || ''),
    tips: base.tips.map(() => translatedSegments[idx++] || ''),
    pests: base.pests.map(() => translatedSegments[idx++] || ''),
    controlMeasures: base.controlMeasures.map(() => translatedSegments[idx++] || ''),
  };

  // Diseases reconstruction
  if (base.diseases) {
    translated.diseases = base.diseases.map((d) => {
      const name = translatedSegments[idx++] || d.name;
      const symptoms = d.symptoms.map(() => translatedSegments[idx++] || '');
      const remedies = d.remedies.map(() => translatedSegments[idx++] || '');
      return { name, symptoms, remedies };
    });
  }

  // Cache result
  try {
    localStorage.setItem(key, JSON.stringify(translated));
  } catch (e) {
    // ignore
  }

  return translated;
}
export function getCropGuide(cropName: string): CropGuide | null {
  return cropGuideData[cropName] || null;
}

export type ForecastMonth = {
  month: string; // e.g., "Dec"
  avgTemp: number; // °C
  rainfallMM: number; // mm for the month
};

// Assess suitability for a crop given upcoming months forecast (6 months)
export function assessCropSuitability(cropName: string, forecast: ForecastMonth[]) {
  const guide = getCropGuide(cropName);
  if (!guide || !forecast || forecast.length === 0) return { suitable: false, reasons: ['No guide or forecast available'], score: 0 };

  // Helper: parse temperature range like "20-30°C" -> [20,30]
  const parseTempRange = (t: string) => {
    const m = t.match(/(\d{1,2})\s*-\s*(\d{1,2})/);
    if (m) return [parseInt(m[1], 10), parseInt(m[2], 10)];
    return null;
  };

  const tempRange = parseTempRange(guide.temperature || '');
  const avgTemp = forecast.reduce((s, f) => s + f.avgTemp, 0) / forecast.length;
  const totalRain = forecast.reduce((s, f) => s + (f.rainfallMM || 0), 0);

  // Determine water requirement keyword from guide.waterNeeds
  const waterRequirement = (() => {
    const w = (guide.waterNeeds || '').toLowerCase();
    if (w.includes('high')) return 'high';
    if (w.includes('low')) return 'low';
    return 'medium';
  })();

  const reasons: string[] = [];
  let score = 100;

  // Temperature suitability
  if (tempRange) {
    const [minT, maxT] = tempRange;
    if (avgTemp < minT) {
      reasons.push(`Avg temp ${avgTemp}°C is below preferred ${minT}°C`);
      score -= 30;
    } else if (avgTemp > maxT) {
      reasons.push(`Avg temp ${avgTemp}°C is above preferred ${maxT}°C`);
      score -= 30;
    }
  }

  // Rainfall suitability heuristics (6-month total)
  // thresholds (mm per 6 months)
  const rainThresholds: Record<string, { min: number; max?: number }> = {
    high: { min: 800 },
    medium: { min: 300 },
    low: { min: 0, max: 400 },
  };

  const thresh = rainThresholds[waterRequirement];
  if (thresh) {
    if (typeof thresh.min === 'number' && totalRain < thresh.min) {
      reasons.push(`Expected rainfall ${totalRain}mm over next ${forecast.length} months is low for ${waterRequirement} water needs`);
      score -= 35;
    }
    if (thresh.max && totalRain > thresh.max) {
      reasons.push(`Expected rainfall ${totalRain}mm may be too high for ${waterRequirement} water needs`);
      score -= 20;
    }
  }

  // Season compatibility: map months to seasons (simplified)
  const monthToSeason = (m: string) => {
    const mm = m.toLowerCase().slice(0, 3);
    const k = ['jun','jul','aug','sep'];
    const r = ['oct','nov','dec','jan','feb','mar'];
    const s = ['apr','may'];
    if (k.includes(mm)) return 'Kharif';
    if (r.includes(mm)) return 'Rabi';
    if (s.includes(mm)) return 'Summer';
    return '';
  };

  const forecastSeasons = Array.from(new Set(forecast.map(f => monthToSeason(f.month)).filter(Boolean)));
  const guideSeasons = (guide.seasons || []).map(s => s.split(' ')[0]);
  const seasonMatch = forecastSeasons.some(fs => guideSeasons.some(gs => fs.toLowerCase() === gs.toLowerCase()));
  if (!seasonMatch && guideSeasons.length > 0) {
    reasons.push(`Upcoming months (${forecastSeasons.join(',') || 'N/A'}) do not align with preferred seasons: ${guide.seasons.join(', ')}`);
    score -= 20;
  }

  if (score <= 40) return { suitable: false, reasons, score: Math.max(0, score) };
  return { suitable: true, reasons: reasons.length ? reasons : ['Conditions look suitable'], score: Math.min(100, score) };
}
