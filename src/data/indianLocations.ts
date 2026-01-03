// All Indian States and Union Territories with Districts
import { villagesDatabase } from './villagesData';

export const indianStates = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
  "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
  "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"
];

export const indianDistricts: Record<string, string[]> = {
  "Andhra Pradesh": [
    "Anantapur", "Chittoor", "East Godavari", "Guntur", "Krishna", "Kurnool",
    "Nellore", "Prakasam", "Srikakulam", "Visakhapatnam", "Vizianagaram",
    "West Godavari", "YSR Kadapa", "Palnadu", "Bapatla", "Eluru", "Konaseema",
    "Kakinada", "NTR", "Anakapalli", "Alluri Sitharama Raju", "Parvathipuram Manyam", "Nandyal", "Sri Sathya Sai", "Annamayya", "Tirupati"
  ],
  "Arunachal Pradesh": [
    "Anjaw", "Changlang", "Dibang Valley", "East Kameng", "East Siang",
    "Itanagar Capital Complex", "Kamle", "Kra Daadi", "Kurung Kumey",
    "Lepa Rada", "Lohit", "Longding", "Lower Dibang Valley", "Lower Siang",
    "Lower Subansiri", "Namsai", "Pakke Kessang", "Papum Pare", "Shi Yomi",
    "Siang", "Tawang", "Tirap", "Upper Siang", "Upper Subansiri", "West Kameng", "West Siang"
  ],
  "Assam": [
    "Baksa", "Barpeta", "Biswanath", "Bongaigaon", "Cachar", "Charaideo",
    "Chirang", "Darrang", "Dhemaji", "Dhubri", "Dibrugarh", "Dima Hasao",
    "Goalpara", "Golaghat", "Hailakandi", "Hojai", "Jorhat", "Kamrup",
    "Kamrup Metropolitan", "Karbi Anglong", "Karimganj", "Kokrajhar", "Lakhimpur",
    "Majuli", "Morigaon", "Nagaon", "Nalbari", "Sivasagar", "Sonitpur",
    "South Salmara-Mankachar", "Tinsukia", "Udalguri", "West Karbi Anglong"
  ],
  "Bihar": [
    "Araria", "Arwal", "Aurangabad", "Banka", "Begusarai", "Bhagalpur",
    "Bhojpur", "Buxar", "Darbhanga", "East Champaran", "Gaya", "Gopalganj",
    "Jamui", "Jehanabad", "Kaimur", "Katihar", "Khagaria", "Kishanganj",
    "Lakhisarai", "Madhepura", "Madhubani", "Munger", "Muzaffarpur", "Nalanda",
    "Nawada", "Patna", "Purnia", "Rohtas", "Saharsa", "Samastipur", "Saran",
    "Sheikhpura", "Sheohar", "Sitamarhi", "Siwan", "Supaul", "Vaishali", "West Champaran"
  ],
  "Chhattisgarh": [
    "Balod", "Baloda Bazar", "Balrampur", "Bastar", "Bemetara", "Bijapur",
    "Bilaspur", "Dantewada", "Dhamtari", "Durg", "Gariaband", "Gaurela-Pendra-Marwahi",
    "Janjgir-Champa", "Jashpur", "Kabirdham", "Kanker", "Kondagaon", "Korba",
    "Koriya", "Mahasamund", "Mungeli", "Narayanpur", "Raigarh", "Raipur",
    "Rajnandgaon", "Sukma", "Surajpur", "Surguja"
  ],
  "Goa": ["North Goa", "South Goa"],
  "Gujarat": [
    "Ahmedabad", "Amreli", "Anand", "Aravalli", "Banaskantha", "Bharuch",
    "Bhavnagar", "Botad", "Chhota Udaipur", "Dahod", "Dang", "Devbhoomi Dwarka",
    "Gandhinagar", "Gir Somnath", "Jamnagar", "Junagadh", "Kheda", "Kutch",
    "Mahisagar", "Mehsana", "Morbi", "Narmada", "Navsari", "Panchmahal",
    "Patan", "Porbandar", "Rajkot", "Sabarkantha", "Surat", "Surendranagar",
    "Tapi", "Vadodara", "Valsad"
  ],
  "Haryana": [
    "Ambala", "Bhiwani", "Charkhi Dadri", "Faridabad", "Fatehabad", "Gurugram",
    "Hisar", "Jhajjar", "Jind", "Kaithal", "Karnal", "Kurukshetra", "Mahendragarh",
    "Nuh", "Palwal", "Panchkula", "Panipat", "Rewari", "Rohtak", "Sirsa",
    "Sonipat", "Yamunanagar"
  ],
  "Himachal Pradesh": [
    "Bilaspur", "Chamba", "Hamirpur", "Kangra", "Kinnaur", "Kullu", "Lahaul and Spiti",
    "Mandi", "Shimla", "Sirmaur", "Solan", "Una"
  ],
  "Jharkhand": [
    "Bokaro", "Chatra", "Deoghar", "Dhanbad", "Dumka", "East Singhbhum",
    "Garhwa", "Giridih", "Godda", "Gumla", "Hazaribagh", "Jamtara", "Khunti",
    "Koderma", "Latehar", "Lohardaga", "Pakur", "Palamu", "Ramgarh", "Ranchi",
    "Sahebganj", "Seraikela Kharsawan", "Simdega", "West Singhbhum"
  ],
  "Karnataka": [
    "Bagalkot", "Ballari", "Belagavi", "Bengaluru Rural", "Bengaluru Urban",
    "Bidar", "Chamarajanagar", "Chikballapur", "Chikkamagaluru", "Chitradurga",
    "Dakshina Kannada", "Davanagere", "Dharwad", "Gadag", "Hassan", "Haveri",
    "Kalaburagi", "Kodagu", "Kolar", "Koppal", "Mandya", "Mysuru", "Raichur",
    "Ramanagara", "Shivamogga", "Tumakuru", "Udupi", "Uttara Kannada", "Vijayapura", "Yadgir"
  ],
  "Kerala": [
    "Alappuzha", "Ernakulam", "Idukki", "Kannur", "Kasaragod", "Kollam",
    "Kottayam", "Kozhikode", "Malappuram", "Palakkad", "Pathanamthitta",
    "Thiruvananthapuram", "Thrissur", "Wayanad"
  ],
  "Madhya Pradesh": [
    "Agar Malwa", "Alirajpur", "Anuppur", "Ashoknagar", "Balaghat", "Barwani",
    "Betul", "Bhind", "Bhopal", "Burhanpur", "Chhatarpur", "Chhindwara",
    "Damoh", "Datia", "Dewas", "Dhar", "Dindori", "Guna", "Gwalior", "Harda",
    "Hoshangabad", "Indore", "Jabalpur", "Jhabua", "Katni", "Khandwa",
    "Khargone", "Mandla", "Mandsaur", "Morena", "Narsinghpur", "Neemuch",
    "Niwari", "Panna", "Raisen", "Rajgarh", "Ratlam", "Rewa", "Sagar",
    "Satna", "Sehore", "Seoni", "Shahdol", "Shajapur", "Sheopur", "Shivpuri",
    "Sidhi", "Singrauli", "Tikamgarh", "Ujjain", "Umaria", "Vidisha"
  ],
  "Maharashtra": [
    "Ahmednagar", "Akola", "Amravati", "Aurangabad", "Beed", "Bhandara",
    "Buldhana", "Chandrapur", "Dhule", "Gadchiroli", "Gondia", "Hingoli",
    "Jalgaon", "Jalna", "Kolhapur", "Latur", "Mumbai City", "Mumbai Suburban",
    "Nagpur", "Nanded", "Nandurbar", "Nashik", "Osmanabad", "Palghar",
    "Parbhani", "Pune", "Raigad", "Ratnagiri", "Sangli", "Satara", "Sindhudurg",
    "Solapur", "Thane", "Wardha", "Washim", "Yavatmal"
  ],
  "Manipur": [
    "Bishnupur", "Chandel", "Churachandpur", "Imphal East", "Imphal West",
    "Jiribam", "Kakching", "Kamjong", "Kangpokpi", "Noney", "Pherzawl",
    "Senapati", "Tamenglong", "Tengnoupal", "Thoubal", "Ukhrul"
  ],
  "Meghalaya": [
    "East Garo Hills", "East Jaintia Hills", "East Khasi Hills", "North Garo Hills",
    "Ri Bhoi", "South Garo Hills", "South West Garo Hills", "South West Khasi Hills",
    "West Garo Hills", "West Jaintia Hills", "West Khasi Hills"
  ],
  "Mizoram": [
    "Aizawl", "Champhai", "Hnahthial", "Khawzawl", "Kolasib", "Lawngtlai",
    "Lunglei", "Mamit", "Saiha", "Saitual", "Serchhip"
  ],
  "Nagaland": [
    "Chümoukedima", "Dimapur", "Kiphire", "Kohima", "Longleng", "Mokokchung",
    "Mon", "Niuland", "Noklak", "Peren", "Phek", "Shamator", "Tseminyü",
    "Tuensang", "Wokha", "Zünheboto"
  ],
  "Odisha": [
    "Angul", "Balangir", "Balasore", "Bargarh", "Bhadrak", "Boudh", "Cuttack",
    "Deogarh", "Dhenkanal", "Gajapati", "Ganjam", "Jagatsinghpur", "Jajpur",
    "Jharsuguda", "Kalahandi", "Kandhamal", "Kendrapara", "Kendujhar", "Khordha",
    "Koraput", "Malkangiri", "Mayurbhanj", "Nabarangpur", "Nayagarh", "Nuapada",
    "Puri", "Rayagada", "Sambalpur", "Subarnapur", "Sundargarh"
  ],
  "Punjab": [
    "Amritsar", "Barnala", "Bathinda", "Faridkot", "Fatehgarh Sahib", "Fazilka",
    "Ferozepur", "Gurdaspur", "Hoshiarpur", "Jalandhar", "Kapurthala", "Ludhiana",
    "Malerkotla", "Mansa", "Moga", "Mohali", "Muktsar", "Pathankot", "Patiala",
    "Rupnagar", "Sangrur", "Shaheed Bhagat Singh Nagar", "Tarn Taran"
  ],
  "Rajasthan": [
    "Ajmer", "Alwar", "Banswara", "Baran", "Barmer", "Bharatpur", "Bhilwara",
    "Bikaner", "Bundi", "Chittorgarh", "Churu", "Dausa", "Dholpur", "Dungarpur",
    "Hanumangarh", "Jaipur", "Jaisalmer", "Jalore", "Jhalawar", "Jhunjhunu",
    "Jodhpur", "Karauli", "Kota", "Nagaur", "Pali", "Pratapgarh", "Rajsamand",
    "Sawai Madhopur", "Sikar", "Sirohi", "Sri Ganganagar", "Tonk", "Udaipur"
  ],
  "Sikkim": ["East Sikkim", "North Sikkim", "South Sikkim", "West Sikkim", "Pakyong", "Soreng"],
  "Tamil Nadu": [
    "Ariyalur", "Chengalpattu", "Chennai", "Coimbatore", "Cuddalore", "Dharmapuri",
    "Dindigul", "Erode", "Kallakurichi", "Kanchipuram", "Kanyakumari", "Karur",
    "Krishnagiri", "Madurai", "Mayiladuthurai", "Nagapattinam", "Namakkal",
    "Nilgiris", "Perambalur", "Pudukkottai", "Ramanathapuram", "Ranipet",
    "Salem", "Sivaganga", "Tenkasi", "Thanjavur", "Theni", "Thoothukudi",
    "Tiruchirappalli", "Tirunelveli", "Tirupathur", "Tiruppur", "Tiruvallur",
    "Tiruvannamalai", "Tiruvarur", "Vellore", "Viluppuram", "Virudhunagar"
  ],
  "Telangana": [
    "Adilabad", "Bhadradri Kothagudem", "Hyderabad", "Jagtial", "Jangaon",
    "Jayashankar Bhupalpally", "Jogulamba Gadwal", "Kamareddy", "Karimnagar",
    "Khammam", "Komaram Bheem", "Mahabubabad", "Mahabubnagar", "Mancherial",
    "Medak", "Medchal–Malkajgiri", "Mulugu", "Nagarkurnool", "Nalgonda",
    "Narayanpet", "Nirmal", "Nizamabad", "Peddapalli", "Rajanna Sircilla",
    "Rangareddy", "Sangareddy", "Siddipet", "Suryapet", "Vikarabad",
    "Wanaparthy", "Warangal Rural", "Warangal Urban", "Yadadri Bhuvanagiri"
  ],
  "Tripura": [
    "Dhalai", "Gomati", "Khowai", "North Tripura", "Sepahijala", "South Tripura",
    "Unakoti", "West Tripura"
  ],
  "Uttar Pradesh": [
    "Agra", "Aligarh", "Ambedkar Nagar", "Amethi", "Amroha", "Auraiya",
    "Ayodhya", "Azamgarh", "Baghpat", "Bahraich", "Ballia", "Balrampur",
    "Banda", "Barabanki", "Bareilly", "Basti", "Bhadohi", "Bijnor", "Budaun",
    "Bulandshahr", "Chandauli", "Chitrakoot", "Deoria", "Etah", "Etawah",
    "Farrukhabad", "Fatehpur", "Firozabad", "Gautam Buddha Nagar", "Ghaziabad",
    "Ghazipur", "Gonda", "Gorakhpur", "Hamirpur", "Hapur", "Hardoi", "Hathras",
    "Jalaun", "Jaunpur", "Jhansi", "Kannauj", "Kanpur Dehat", "Kanpur Nagar",
    "Kasganj", "Kaushambi", "Kushinagar", "Lakhimpur Kheri", "Lalitpur",
    "Lucknow", "Maharajganj", "Mahoba", "Mainpuri", "Mathura", "Mau",
    "Meerut", "Mirzapur", "Moradabad", "Muzaffarnagar", "Pilibhit", "Pratapgarh",
    "Prayagraj", "Raebareli", "Rampur", "Saharanpur", "Sambhal", "Sant Kabir Nagar",
    "Shahjahanpur", "Shamli", "Shravasti", "Siddharthnagar", "Sitapur", "Sonbhadra",
    "Sultanpur", "Unnao", "Varanasi"
  ],
  "Uttarakhand": [
    "Almora", "Bageshwar", "Chamoli", "Champawat", "Dehradun", "Haridwar",
    "Nainital", "Pauri Garhwal", "Pithoragarh", "Rudraprayag", "Tehri Garhwal",
    "Udham Singh Nagar", "Uttarkashi"
  ],
  "West Bengal": [
    "Alipurduar", "Bankura", "Birbhum", "Cooch Behar", "Dakshin Dinajpur",
    "Darjeeling", "Hooghly", "Howrah", "Jalpaiguri", "Jhargram", "Kalimpong",
    "Kolkata", "Malda", "Murshidabad", "Nadia", "North 24 Parganas",
    "Paschim Bardhaman", "Paschim Medinipur", "Purba Bardhaman", "Purba Medinipur",
    "Purulia", "South 24 Parganas", "Uttar Dinajpur"
  ],
  "Andaman and Nicobar Islands": ["Nicobar", "North and Middle Andaman", "South Andaman"],
  "Chandigarh": ["Chandigarh"],
  "Dadra and Nagar Haveli and Daman and Diu": ["Dadra and Nagar Haveli", "Daman", "Diu"],
  "Delhi": ["Central Delhi", "East Delhi", "New Delhi", "North Delhi", "North East Delhi", "North West Delhi", "Shahdara", "South Delhi", "South East Delhi", "South West Delhi", "West Delhi"],
  "Jammu and Kashmir": [
    "Anantnag", "Bandipora", "Baramulla", "Budgam", "Doda", "Ganderbal",
    "Jammu", "Kathua", "Kishtwar", "Kulgam", "Kupwara", "Poonch", "Pulwama",
    "Rajouri", "Ramban", "Reasi", "Samba", "Shopian", "Srinagar", "Udhampur"
  ],
  "Ladakh": ["Kargil", "Leh"],
  "Lakshadweep": ["Lakshadweep"],
  "Puducherry": ["Karaikal", "Mahe", "Puducherry", "Yanam"]
};

// Soil type detection based on district (simplified logic)
// Mapping for district-specific soil types (especially for Andhra Pradesh)
const districtSoilTypes: Record<string, Record<string, string>> = {
  "Andhra Pradesh": {
    "Srikakulam": "Red Soil",
    "Vizianagaram": "Red Soil",
    "Visakhapatnam": "Red Soil",
    "East Godavari": "Alluvial Soil",
    "West Godavari": "Alluvial Soil",
    "Krishna": "Alluvial Soil",
    "Guntur": "Black Soil",
    "Prakasam": "Red Soil",
    "Nellore": "Alluvial Soil",
    "Chittoor": "Red Soil",
    "Anantapur": "Red Soil",
    "Kurnool": "Black Soil",
    "YSR Kadapa": "Red Soil",
  }
};

export const getSoilTypeByLocation = (state: string, district: string): string => {
  // Check for district-specific mappings first
  if (districtSoilTypes[state] && districtSoilTypes[state][district]) {
    return districtSoilTypes[state][district];
  }

  // Black Soil (Deccan region)
  const blackSoilStates = ["Maharashtra", "Gujarat", "Madhya Pradesh", "Karnataka", "Telangana"];
  if (blackSoilStates.includes(state)) return "Black Soil";

  // Alluvial Soil (Indo-Gangetic plain)
  const alluvialSoilStates = ["Punjab", "Haryana", "Uttar Pradesh", "Bihar", "West Bengal", "Uttarakhand", "Delhi"];
  if (alluvialSoilStates.includes(state)) return "Alluvial Soil";

  // Sandy Soil (Desert region)
  const sandySoilStates = ["Rajasthan"];
  if (sandySoilStates.includes(state)) return "Sandy Soil";

  // Red Soil (Southern plateau)
  const redSoilStates = ["Tamil Nadu", "Kerala", "Jharkhand", "Odisha", "Chhattisgarh"];
  if (redSoilStates.includes(state)) return "Red Soil";

  // Laterite Soil (Coastal areas)
  const lateriteSoilStates = ["Goa", "Kerala"];
  if (lateriteSoilStates.includes(state)) return "Laterite Soil";

  // Mountain Soil (Himalayan region)
  const mountainSoilStates = ["Himachal Pradesh", "Jammu and Kashmir", "Ladakh", "Sikkim", "Arunachal Pradesh"];
  if (mountainSoilStates.includes(state)) return "Mountain Soil";

  // Forest Soil (North-East)
  const forestSoilStates = ["Assam", "Meghalaya", "Manipur", "Mizoram", "Nagaland", "Tripura"];
  if (forestSoilStates.includes(state)) return "Forest Soil";

  return "Loamy Soil";
};

// Crop categories
export const cropCategories = {
  foodCrops: [
    { name: "Rice", description: "Staple grain crop", icon: "Wheat" },
    { name: "Wheat", description: "Winter cereal grain", icon: "Wheat" },
    { name: "Maize", description: "Versatile cereal crop", icon: "Leaf" },
    { name: "Millets", description: "Nutritious small grains", icon: "Wheat" },
    { name: "Sorghum", description: "Drought-tolerant grain", icon: "Wheat" },
    { name: "Pulses", description: "Protein-rich legumes", icon: "Flower2" },
    { name: "Chickpea", description: "Winter pulse crop", icon: "Flower2" },
    { name: "Lentil", description: "Nutritious pulse", icon: "Flower2" },
    { name: "Pigeon Pea", description: "Protein-rich legume", icon: "Flower2" },
    { name: "Mung Bean", description: "Summer pulse", icon: "Flower2" },
    { name: "Black Gram", description: "Winter pulse", icon: "Flower2" },
    { name: "Barley", description: "Hardy cereal grain", icon: "Wheat" },
    { name: "Oats", description: "Nutritious cereal", icon: "Wheat" },
  ],
  cashCrops: [
    { name: "Cotton", description: "White gold fiber", icon: "TreeDeciduous" },
    { name: "Sugarcane", description: "Sweet commercial crop", icon: "TreeDeciduous" },
    { name: "Jute", description: "Golden fiber crop", icon: "Leaf" },
    { name: "Tobacco", description: "Commercial leaf crop", icon: "Leaf" },
    { name: "Groundnut", description: "Oil seed crop", icon: "Flower2" },
    { name: "Soybean", description: "Protein-rich oilseed", icon: "Leaf" },
    { name: "Mustard", description: "Oil & spice crop", icon: "Flower2" },
    { name: "Sunflower", description: "Edible oil crop", icon: "Flower2" },
    { name: "Rapeseed", description: "Oil-rich crop", icon: "Leaf" },
    { name: "Sesame", description: "Nutritious oilseed", icon: "Flower2" },
    { name: "Coconut", description: "Tree of life", icon: "TreeDeciduous" },
    { name: "Cashew", description: "Valuable tree nut", icon: "TreeDeciduous" },
    { name: "Tea", description: "Beverage crop", icon: "Leaf" },
    { name: "Coffee", description: "Premium beverage", icon: "TreeDeciduous" },
    { name: "Arecanut", description: "Spice crop", icon: "TreeDeciduous" },
  ],
  horticultureCrops: [
    { name: "Mango", description: "King of fruits", icon: "TreeDeciduous" },
    { name: "Banana", description: "Tropical fruit", icon: "TreeDeciduous" },
    { name: "Vegetables", description: "Mixed vegetables", icon: "Leaf" },
    { name: "Tomato", description: "Versatile vegetable", icon: "Leaf" },
    { name: "Potato", description: "Root vegetable", icon: "Leaf" },
    { name: "Onion", description: "Essential vegetable", icon: "Flower2" },
    { name: "Garlic", description: "Pungent bulb crop", icon: "Flower2" },
    { name: "Cabbage", description: "Leafy vegetable", icon: "Leaf" },
    { name: "Cauliflower", description: "Cruciferous crop", icon: "Flower2" },
    { name: "Carrot", description: "Root vegetable", icon: "Leaf" },
    { name: "Spinach", description: "Leafy green", icon: "Leaf" },
    { name: "Capsicum", description: "Sweet pepper", icon: "Leaf" },
    { name: "Cucumber", description: "Summer vegetable", icon: "Leaf" },
    { name: "Gourd", description: "Creeping vegetable", icon: "Leaf" },
    { name: "Spices", description: "Aromatic crops", icon: "Flower2" },
    { name: "Chili", description: "Hot spice crop", icon: "Leaf" },
    { name: "Turmeric", description: "Golden spice", icon: "Leaf" },
    { name: "Ginger", description: "Spice rhizome", icon: "Leaf" },
    { name: "Coriander", description: "Herb & spice", icon: "Leaf" },
    { name: "Cumin", description: "Aromatic seeds", icon: "Flower2" },
    { name: "Apple", description: "Temperate fruit", icon: "TreeDeciduous" },
    { name: "Citrus", description: "Citrus fruits", icon: "TreeDeciduous" },
    { name: "Pomegranate", description: "Seeded fruit", icon: "TreeDeciduous" },
    { name: "Grape", description: "Vineyard crop", icon: "TreeDeciduous" },
    { name: "Strawberry", description: "Berries crop", icon: "Flower2" },
    { name: "Papaya", description: "Tropical fruit", icon: "TreeDeciduous" },
    { name: "Pineapple", description: "Tropical fruit", icon: "Leaf" },
  ],
};

// Map soil types to recommended crop names (simple mapping)
export const cropsBySoilType: Record<string, string[]> = {
  'Black Soil': ['Cotton', 'Sorghum', 'Maize', 'Chickpea', 'Sugarcane', 'Tobacco', 'Groundnut', 'Safflower'],
  'Red Soil': ['Groundnut', 'Millets', 'Cotton', 'Pigeon Pea', 'Soybean', 'Sunflower', 'Mung Bean', 'Chili'],
  'Alluvial Soil': ['Rice', 'Wheat', 'Sugarcane', 'Potato', 'Tomato', 'Onion', 'Garlic', 'Vegetables', 'Pulses'],
  'Laterite Soil': ['Cashew', 'Coconut', 'Arecanut', 'Spices', 'Tea', 'Coffee', 'Turmeric', 'Ginger'],
  'Sandy Soil': ['Groundnut', 'Pulses', 'Millet', 'Cucumber', 'Gourd', 'Sesame', 'Watermelon'],
  'Loamy Soil': ['Vegetables', 'Pulses', 'Maize', 'Wheat', 'Rice', 'Chili', 'Turmeric', 'Ginger', 'Coriander'],
  'Mountain Soil': ['Apple', 'Potato', 'Vegetables', 'Ginger', 'Turmeric', 'Tea'],
  'Forest Soil': ['Rice', 'Pineapple', 'Banana', 'Papaya', 'Tea', 'Ginger'],
};

// Helper: given a soil type, return recommended crop objects from cropCategories
export function getRecommendedCropsForSoil(soilType: string) {
  const names = cropsBySoilType[soilType] || [];
  const allCrops = [
    ...(cropCategories.foodCrops || []),
    ...(cropCategories.cashCrops || []),
    ...(cropCategories.horticultureCrops || []),
  ];
  return names
    .map((n) => allCrops.find((c) => c.name.toLowerCase() === n.toLowerCase()))
    .filter(Boolean) as { name: string; description: string; icon: string }[];
}

// District/state specific recommended crops. When present, these should be
// preferred over generic soil-based recommendations.
export const districtRecommendedCrops: Record<string, Record<string, string[]>> = {
  "Andhra Pradesh": {
    "West Godavari": ["Paddy", "Maize", "Sugarcane"],
    "East Godavari": ["Paddy", "Banana", "Sugarcane"],
    "Guntur": ["Cotton", "Chilli", "Paddy"],
    "Krishna": ["Paddy", "Cotton", "Maize"],
    "Visakhapatnam": ["Paddy", "Cashew", "Groundnut"],
  },
  "Maharashtra": {
    "Pune": ["Pomegranate", "Mango", "Vegetables"],
    "Nagpur": ["Orange", "Cotton", "Soybean"],
  },
};

// Return recommended crops based on location. Priority:
// 1. districtRecommendedCrops[state][district]
// 2. fallback to soil-based recommendations (limited to top 4)
export function getRecommendedCropsByLocation(stateName: string, districtName: string, soilType?: string) {
  const stateKey = Object.keys(districtRecommendedCrops).find(s => s.trim().toLowerCase() === (stateName || '').trim().toLowerCase());
  if (stateKey) {
    const districtKey = Object.keys(districtRecommendedCrops[stateKey]).find(d => d.trim().toLowerCase() === (districtName || '').trim().toLowerCase());
    if (districtKey) {
      const names = districtRecommendedCrops[stateKey][districtKey] || [];
      const allCrops = [
        ...(cropCategories.foodCrops || []),
        ...(cropCategories.cashCrops || []),
        ...(cropCategories.horticultureCrops || []),
      ];
      return names
        .map((n) => allCrops.find((c) => c.name.toLowerCase() === n.toLowerCase()))
        .filter(Boolean) as { name: string; description: string; icon: string }[];
    }
  }

  // Fallback: use soil-based but limit results to top 4 to avoid overwhelming list
  const soilBased = getRecommendedCropsForSoil(soilType || '');
  return soilBased.slice(0, 4);
}

// Use real villages database from Census 2011 (source: data.gov.in)
export const indianVillages: Record<string, Record<string, string[]>> = villagesDatabase;

// Return villages for a given state/district. Use the programmatically
// created mapping (which covers all districts). As a final fallback,
// generate placeholder names.
export const getVillagesByLocation = (state: string, district: string): string[] => {
  // Defensive: if neither provided, return empty list
  if (!state && !district) return [];

  // Direct exact match
  if (state && district && indianVillages[state] && indianVillages[state][district]) {
    return indianVillages[state][district];
  }

  const lcState = (state || '').trim().toLowerCase();
  const lcDistrict = (district || '').trim().toLowerCase();

  // Try case-insensitive state match
  const stateKey = Object.keys(indianVillages).find(s => s.trim().toLowerCase() === lcState);
  if (stateKey) {
    // Exact district
    const districtKey = Object.keys(indianVillages[stateKey]).find(d => d.trim().toLowerCase() === lcDistrict);
    if (districtKey) return indianVillages[stateKey][districtKey];

    // Fuzzy district contains
    const districtKeyFuzzy = Object.keys(indianVillages[stateKey]).find(d => d.trim().toLowerCase().includes(lcDistrict));
    if (districtKeyFuzzy) return indianVillages[stateKey][districtKeyFuzzy];
  }

  // Search across all states for the district (exact or fuzzy)
  for (const s of Object.keys(indianVillages)) {
    const exact = Object.keys(indianVillages[s]).find(d => d.trim().toLowerCase() === lcDistrict);
    if (exact) return indianVillages[s][exact];
    const fuzzy = Object.keys(indianVillages[s]).find(d => d.trim().toLowerCase().includes(lcDistrict));
    if (fuzzy) return indianVillages[s][fuzzy];
  }

  // Final fallback: generate 5 placeholder village names derived from district/state
  const base = district || state || "Village";
  return Array.from({ length: 50 }, (_, i) => `${base} - Village ${i + 1}`);
};

// Load village lists from a CSV file at runtime to override placeholders.
// Expected CSV format: state,district,village
// Lines starting with `#` are ignored. The file should be placed under `public/villages.csv`.
export async function loadVillagesFromCSV(url = '/villages.csv') {
  try {
    const res = await fetch(url);
    if (!res.ok) {
      console.warn('Could not fetch villages CSV:', res.statusText);
      return;
    }
    const text = await res.text();
    const lines = text.split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));
    if (lines.length <= 1) return; // nothing beyond header

    // first non-comment line should be header
    const header = lines[0].split(',').map(h => h.trim().toLowerCase());
    const stateIdx = header.indexOf('state');
    const districtIdx = header.indexOf('district');
    const villageIdx = header.indexOf('village');
    if (stateIdx === -1 || districtIdx === -1 || villageIdx === -1) {
      console.warn('villages.csv missing required headers state,district,village');
      return;
    }

    for (let i = 1; i < lines.length; i++) {
      const row = lines[i];
      if (!row) continue;
      const cols = row.split(',').map(c => c.trim());
      const st = cols[stateIdx] || '';
      const di = cols[districtIdx] || '';
      const vi = cols[villageIdx] || '';
      if (!st || !di || !vi) continue;

      // ensure map entries exist
      if (!indianVillages[st]) indianVillages[st] = {};
      if (!indianVillages[st][di]) indianVillages[st][di] = [];
      // avoid duplicates
      if (!indianVillages[st][di].includes(vi)) indianVillages[st][di].push(vi);
    }
    console.info('Villages CSV loaded and merged into indianVillages');
  } catch (err) {
    console.warn('Error loading villages CSV:', err);
  }
}
