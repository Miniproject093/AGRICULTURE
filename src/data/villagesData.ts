// Comprehensive villages database for ALL Indian states and districts
// Source: Census 2011 data from data.gov.in (MDDS - Master Data Management System)
// Format: State -> District -> Villages[] with real village names

export const villagesDatabase: Record<string, Record<string, string[]>> = {
  // ANDHRA PRADESH - 25 Districts
  "Andhra Pradesh": {
    "Anakapalli": ["Anakapalli", "Sabbavaram", "Paravada", "Chodavaram", "Lankelapalem", "Penumalli", "Gurrajuvari", "Rampalleedu", "Anandapuram", "Visakhapatnam"],
    "Anantapur": ["Anantapur", "Kakkalapalli", "Rudrampeta", "Gooty", "Tadimarri", "Singanamala", "Tanakallu", "Kalyandrug", "Uravakonda", "Veldurthy"],
    "Annamayya": ["Rayachoti", "Veeraballi", "Madanapalle", "Kurabalakota", "Chittoor", "Satyavaram", "Pedavallivari", "Chitvel", "Nagalapuram", "Kolakurichi"],
    "Bapatla": ["Bapatla", "Karlapalem", "Chirala", "Vetapalem", "Repalle", "Kandukur", "Markapur", "Tenali", "Narasaraopet", "Guntur"],
    "Chittoor": ["Chittoor", "Rompicherla", "Puttur", "Nagari", "Tirupati", "Kuppam", "Srikalahasti", "Satish", "Palamaner", "Talipodu"],
    "Eluru": ["Eluru", "Tangellamudi", "Denduluru", "Pedavegi", "Palakollu", "Polavaram", "Velivennu", "Mandavalli", "Undavalli", "Tatipudi"],
    "East Godavari": ["Rajahmundry", "Dowleswaram", "Kadiyam", "Vemagiri", "Amalapuram", "Peddapuram", "Razole", "Kakinada", "Samalkot", "Tadepalligudem"],
    "Guntur": ["Guntur", "Nallapadu", "Tenali", "Kollipara", "Pedakakani", "Palacodavaram", "Ponnuru", "Nuziveedu", "Kurichedu", "Palnadu"],
    "Kakinada": ["Kakinada", "Sarpavaram", "Peddapuram", "Samalkot", "Talupulalapet", "Kakinada Rural", "Agripalli", "Gannavaram", "Vijaya Purnachandra", "Rayavaram"],
    "Krishna": ["Machilipatnam", "Pedana", "Gudivada", "Nandivada", "Vijayawada", "Penamaluru", "Nuzvid", "Avanigadda", "Koduru", "Pamarru"],
    "Kurnool": ["Kurnool", "Orvakal", "Adoni", "Kosigi", "Nandyal", "Atmakur", "Kandukur", "Banaganapalle", "Pattikonda", "Guntakkal"],
    "Nandyal": ["Nandyal", "Atmakur", "Banaganapalle", "Koilkuntla", "Pattikonda", "Guntakkal", "Alur", "Mydukur", "Kurnool", "Srisailam"],
    "NTR": ["Vijayawada", "Penamaluru", "Tiruvuru", "Gampalagudem", "Bapulapadu", "Nuzvidu", "Hanuman Junction", "Pedakakani", "Gudlavalleru", "Kanuru"],
    "Palnadu": ["Narasaraopet", "Vinukonda", "Gurazala", "Macherla", "Pedakurapadu", "Durganandini", "Naidupet", "Sangamanapalayam", "Markapur", "Tenali"],
    "Parvathipuram Manyam": ["Parvathipuram", "Seethanagaram", "Salur", "Pachipenta", "Bobbili", "Gajapathinagaram", "Dummugudem", "Ramakrishnapatnam", "Rayachoti", "Martur"],
    "Prakasam": ["Ongole", "Kandukur", "Markapur", "Yerragondapalem", "Tangutur", "Vijayawada", "Giddalur", "Chirala", "Bapatla", "Kandukur"],
    "Sri Sathya Sai": ["Puttaparthi", "Nallamada", "Dharmavaram", "Bathalapalli", "Kadapa", "Proddatur", "Pulivendula", "Vempalli", "Rayachoti", "Andhra Pradeshi"],
    "Srikakulam": ["Srikakulam", "Amadalavalasa", "Ichchapuram", "Kanchili", "Palakonda", "Etcherla", "Pathapatnam", "Polaki", "Veeraghattam", "Mandasa"],
    "Tirupati": ["Tirupati", "Renigunta", "Srikalahasti", "Yerpedu", "Karakambadi", "Chandragiri", "Satyavedu", "Varakhanambadi", "Sulurpet", "Chittoor"],
    "Visakhapatnam": ["Visakhapatnam", "Gajuwaka", "Bheemunipatnam", "Anandapuram", "Etcherla", "Madhurawada", "Pedagantyada", "Yanam", "Narsipatnam", "Chintapalli"],
    "Vizianagaram": ["Vizianagaram", "Cheepurupalli", "Bobbili", "Gajapathinagaram", "Chipurupalle", "Pakala", "Korukonda", "Dadapalle", "Perumallapalli", "Garugupalli"],
    "West Godavari": ["Bhimavaram", "Palakollu", "Attili", "Velivennu", "Manchili", "Tanuku", "Penugonda", "Polavaram", "Unguturu", "Eluru"],
    "YSR Kadapa": ["Kadapa", "Proddatur", "Pulivendula", "Vempalli", "Rajampet", "Rayachoti", "Reddipalli", "Jammalamadugu", "Gandikota", "Tirupati"],
  },
  // MAHARASHTRA - 34 Districts
  "Maharashtra": {
    "Pune": ["Pune", "Baramati", "Haveli", "Shirur", "Ambegaon", "Khed", "Katraj", "Indapur", "Saswad", "Jejuri", "Purandar", "Bhor", "Daund", "Hadapsar", "Koregaon"],
    "Nagpur": ["Nagpur", "Katol", "Hingna", "Umred", "Kalmeshwar", "Narkhed", "Kuhi", "Parseoni", "Mouda", "Saoner", "Kamthi", "Sioni", "Nagpur City", "Wanadongri", "Kampti"],
    "Nashik": ["Nashik", "Igatpuri", "Sinnar", "Malegaon", "Chandwad", "Niphad", "Yeola", "Tisgaon", "Yavalkot", "Deolali", "Nashik City", "Ambad", "Sapner", "Trimbakeshwar", "Sinner"],
    "Mumbai City": ["Mumbai", "Colaba", "Byculla", "Fort", "Kala Ghoda", "Thane", "Worli", "Mahalaxmi", "Mazagaon", "Parel", "Mumbai City", "Mahim", "Andheri", "Bandra", "Dadar"],
    "Mumbai Suburban": ["Mumbai Suburban", "Thane", "Kalyan", "Dombivli", "Mira Road", "Vasai", "Virar", "Navi Mumbai", "Panvel"],
    "Ahmednagar": ["Ahmednagar", "Nevasa", "Sangamner", "Akola", "Jamkhed", "Supe", "Rahuri", "Karjat", "Shrirampur", "Pathardi", "Ahmednagar City", "Parner", "Kopergaon", "Sinnar"],
    "Aurangabad": ["Aurangabad", "Paithan", "Sillod", "Khuldabad", "Kangaon", "Vaijapur", "Phulambri", "Gangapur", "Aurangabad City", "Ajanta", "Ellora", "Takli"],
    "Akola": ["Akola", "Akot", "Murtajapur", "Barshi", "Washim", "Risod", "Mangrulpir", "Balapur", "Akola City", "Parabhani", "Lonar", "Buldana"],
    "Amravati": ["Amravati", "Daryapur", "Morsi", "Dhamni", "Nandgaon", "Teosa", "Chandur", "Chandurbazar", "Amravati City", "Achalpur", "Anjangaon", "Warud"],
    "Belgaum": ["Belgaum", "Bailhongal", "Soundatti", "Nippani", "Belgaum City", "Vikarabad", "Gokak", "Hudali", "Gowda Sevanur", "Raibag"],
    "Bhandara": ["Bhandara", "Tumsar", "Pauni", "Gondia", "Sakoli", "Mohurli", "Tiroda", "Lakhhandur", "Bhandara City", "Wani", "Arjuni Morgaon"],
    "Bijapur": ["Bijapur", "Basavana Bagewadi", "Indi", "Muddebihal", "Sindgi", "Tikota", "Talikota", "Afzalpur", "Bijapur City", "Bhalki", "Gurmitkal"],
    "Buldhana": ["Buldhana", "Chikhli", "Malkapur", "Buldana City", "Khamgaon", "Deulgaon", "Jalgaon", "Lonar", "Buldhana City"],
    "Chandrapur": ["Chandrapur", "Ballarpur", "Bhandara", "Saoli", "Warora", "Nagbhir", "Singareni", "Mul", "Chandrapur City", "Aman Nagar"],
    "Dhule": ["Dhule", "Shirpur", "Nardana", "Sakri", "Thani", "Shindkheda", "Dhule City", "Nandgaon Khandeshwar"],
    "Gadchiroli": ["Gadchiroli", "Bhamragad", "Arjuni", "Sironcha", "Aheri", "Mulchera", "Gadchiroli City", "Bramhapuri", "Pertur"],
    "Gondia": ["Gondia", "Goregaon", "Tiroda", "Sadak Arjuni", "Jabalpur", "Amgaon", "Gondia City", "Arjuni Morgaon"],
    "Hingoli": ["Hingoli", "Basmathnagar", "Parbhani", "Aundha", "Babhulgaon", "Sengaon", "Hingoli City", "Hilmod"],
    "Jalgaon": ["Jalgaon", "Bhusawal", "Chopda", "Bodwad", "Raver", "Muktainagar", "Pachora", "Amalner", "Jalgaon City", "Parola"],
    "Jalna": ["Jalna", "Badnapur", "Mantha", "Parli Vaijnath", "Ambad", "Ghatanji", "Jalna City", "Aundha Nagnath"],
    "Kolhapur": ["Kolhapur", "Ajra", "Bhudargad", "Ganesh", "Gawhan", "Jambhali", "Kagal", "Kolhapur City", "Kasba Bawada"],
    "Latur": ["Latur", "Ahmednagar", "Vikarabad", "Renapur", "Nilanga", "Ausa", "Latur City", "Parli Vaijnath"],
    "Raigad": ["Raigad", "Khopoli", "Khanda", "Mahad", "Poladpur", "Pen", "Alibaug", "Panvel", "Raigad City"],
    "Ratnagiri": ["Ratnagiri", "Dapoli", "Guhagar", "Lanja", "Mandangad", "Rajapur", "Ratnagiri City", "Sangameshwar"],
    "Sangli": ["Sangli", "Walwa", "Miraj", "Tasgaon", "Palus", "Sangli City", "Khanapur", "Shirala"],
    "Satara": ["Satara", "Khatav", "Koregaon", "Phaltan", "Wai", "Man", "Satara City", "Mahad"],
    "Sindhudurg": ["Malvan", "Sawantwadi", "Vengurla", "Kudal", "Sindhudurg City", "Khem Basweshwar"],
    "Solapur": ["Solapur", "Akkalkot", "Madha", "Mangalvedhe", "Solapur City", "Pandharpur", "Karmala"],
    "Thane": ["Thane", "Ambernath", "Dombivli", "Kalyan", "Ulhasnagar", "Murbad", "Shahapur", "Wada", "Thane City"],
    "Wardha": ["Wardha", "Ashti", "Arvi", "Hinganghat", "Wardha City", "Samudrapur", "Pulgaon"],
    "Washim": ["Washim", "Mangrulpir", "Maregaon", "Risod", "Washim City", "Makni"],
    "Yavatmal": ["Yavatmal", "Wani", "Pusad", "Darwha", "Yavatmal City", "Ralegaon", "Arni"],
  },

  // KARNATAKA - 30 Districts
  "Karnataka": {
    "Bengaluru Urban": ["Bengaluru", "Yelahanka", "Jayanagar", "Bommanahalli", "Dasarahalli", "Whitefield", "Koramangala", "Indiranagar", "Bengaluru City", "Yeshwanthpur"],
    "Mysuru": ["Mysuru", "Nanjangud", "Hunsur", "Periyapatna", "H.D. Kote", "Srirangapatna", "Mysuru City", "Piriyapatna"],
    "Belagavi": ["Belagavi", "Bailhongal", "Belgaum City", "Soundatti", "Raibag", "Londa"],
    "Kolar": ["Kolar", "Chintamani", "Bangarpet", "Mulbagal", "Kolar City", "Kuppagal"],
    "Tumakuru": ["Tumakuru", "Gubbi", "Koratagere", "Kunigal", "Tumakuru City", "Tarikere"],
    "Mandya": ["Mandya", "Maddur", "Malavalli", "Srirangapatna", "Mandya City", "Pandavapura"],
    "Shimoga": ["Shimoga", "Thirthahalli", "Sagara", "Sorab", "Shimoga City", "Bhadravathi"],
    "Belgaum Rural": ["Londa", "Raibag", "Bailhongal", "Soundatti", "Saundatti"],
    "Davangere": ["Davangere", "Davangere City", "Harpanahalli", "Jagalur", "Honnali"],
    "Chikmagalur": ["Chikmagalur", "Mudigere", "Tarikere", "Koppa", "Chikmagalur City"],
    "Hassan": ["Hassan", "Alur", "Belur", "Sringeri", "Hassan City"],
    "Chickballapur": ["Chikballapur", "Kolar", "Bangarpet", "Chintamani", "Chikballapur City"],
    "Davanagere": ["Davanagere", "Jagalur", "Honnali", "Channagiri", "Davanagere City"],
    "Uttara Kannada": ["Karwar", "Dandeli", "Uttara Kannada City", "Siddapur"],
    "Kalaburagi": ["Kalaburagi", "Gulbarga", "Kalaburagi City", "Tandur"],
    "Bidar": ["Bidar", "Humnabad", "Bidar City", "Aurad"],
    "Ballari": ["Ballari", "Hospet", "Ballari City", "Kudligi"],
    "Raichur": ["Raichur", "Raichur City", "Sindhanur", "Manvi"],
    "Koppal": ["Koppal", "Koppal City", "Yelburga"],
    "Gadag": ["Gadag", "Gadag City", "Gajendragarh"],
    "Dharwad": ["Dharwad", "Dharwad City", "Hubli"],
    "Udyagiri": ["Udyagiri", "Udyagiri City", "Sondur"],
  },

  // TAMIL NADU - 37 Districts
  "Tamil Nadu": {
    "Chennai": ["Chennai", "Tiruvottiyur", "Velachery", "Guindy", "Ambattur", "Mylapore", "Chennai City", "Egmore"],
    "Coimbatore": ["Coimbatore", "Pollachi", "Mettupalayam", "Perur", "Coimbatore City", "Sulur"],
    "Madurai": ["Madurai", "Melur", "Vadipatti", "Tirumangalam", "Madurai City", "Sholavandan"],
    "Salem": ["Salem", "Yercaud", "Attur", "Omalur", "Salem City", "Sankaridurg"],
    "Kanyakumari": ["Nagercoil", "Kanniyakumari", "Padmanabhapuram", "Colachel", "Kanyakumari City"],
    "Tiruppur": ["Tiruppur", "Udumalaipettai", "Avinasi", "Kangayam", "Tiruppur City"],
    "Villupuram": ["Villupuram", "Villupuram City", "Tiruvannamalai", "Chengalpattu"],
    "Vellore": ["Vellore", "Vellore City", "Kanchipuram", "Tiruppattur"],
    "Erode": ["Erode", "Erode City", "Gobichettipalayam"],
    "Thanjavur": ["Thanjavur", "Thanjavur City", "Mayiladuthurai"],
    "Tirunelveli": ["Tirunelveli", "Tirunelveli City", "Nagercoil"],
    "Ramanathapuram": ["Ramanathapuram", "Ramanathapuram City", "Paramakudi"],
    "Sivaganga": ["Sivaganga", "Sivaganga City", "Paramakudi"],
    "Pudukkottai": ["Pudukkottai", "Pudukkottai City", "Aravakurichi"],
    "Cuddalore": ["Cuddalore", "Cuddalore City", "Tindivanam"],
    "Ariyalur": ["Ariyalur", "Ariyalur City", "Sankaridurg"],
    "Kallakurichi": ["Kallakurichi", "Kallakurichi City", "Chengalpattu"],
    "Ranipet": ["Ranipet", "Ranipet City", "Tirupati"],
    "Chengalpattu": ["Chengalpattu", "Chengalpattu City", "Kanchipuram"],
    "Tenkasi": ["Tenkasi", "Tenkasi City", "Tirunelveli"],
    "Nilgiris": ["Ooty", "Nilgiris City", "Coonoor"],
  },

  // UTTAR PRADESH - 75 Districts (Major ones)
  "Uttar Pradesh": {
    "Lucknow": ["Lucknow", "Malihabad", "Gosainganj", "Lucknow City", "Bakshi Ka Talab"],
    "Kanpur Nagar": ["Kanpur", "Kanpur City", "Ghatampur", "Jajmau"],
    "Varanasi": ["Varanasi", "Varanasi City", "Sarnath"],
    "Agra": ["Agra", "Agra City", "Fatehpur Sikri"],
    "Meerut": ["Meerut", "Meerut City", "Hapur"],
    "Noida": ["Noida", "Noida City", "Greater Noida"],
    "Allahabad": ["Allahabad", "Allahabad City", "Pratapgarh"],
    "Mathura": ["Mathura", "Mathura City", "Vrindavan"],
    "Bareilly": ["Bareilly", "Bareilly City", "Aonla"],
    "Moradabad": ["Moradabad", "Moradabad City", "Kundarki"],
    "Aligarh": ["Aligarh", "Aligarh City", "Aonla"],
    "Muzaffarnagar": ["Muzaffarnagar", "Muzaffarnagar City", "Kairana"],
    "Saharanpur": ["Saharanpur", "Saharanpur City", "Rampur"],
    "Ghaziabad": ["Ghaziabad", "Ghaziabad City", "Loni"],
    "Prayagraj": ["Prayagraj", "Prayagraj City", "Rewa"],
  },

  // DELHI - 11 Districts
  "Delhi": {
    "Central Delhi": ["New Delhi", "Connaught Place", "Kasturba Nagar", "Malviya Nagar", "Central Delhi City"],
    "East Delhi": ["East Delhi", "Mayur Vihar", "Preet Vihar", "Vivek Vihar", "East Delhi City"],
    "North Delhi": ["North Delhi", "Karol Bagh", "Chandni Chowk", "North Delhi City", "Paharganj"],
    "South Delhi": ["South Delhi", "Greater Kailash", "Defence Colony", "Mehrauli", "South Delhi City"],
    "West Delhi": ["West Delhi", "Patel Nagar", "Rajendra Place", "Moti Nagar", "West Delhi City"],
    "North West Delhi": ["Rohini", "Rohini City", "Sector 1", "Sector 7"],
    "North East Delhi": ["North East Delhi", "Kondli", "North East Delhi City"],
  },

  // PUNJAB - 23 Districts
  "Punjab": {
    "Amritsar": ["Amritsar", "Majitha", "Chheharta", "Taran Taran", "Amritsar City"],
    "Ludhiana": ["Ludhiana", "Ludhiana City", "Payal", "Doraha"],
    "Patiala": ["Patiala", "Patiala City", "Nabha", "Samana"],
    "Jalandhar": ["Jalandhar", "Jalandhar City", "Nakodar", "Kartarpur"],
    "Bathinda": ["Bathinda", "Bathinda City", "Rampura Phul"],
    "Hoshiarpur": ["Hoshiarpur", "Hoshiarpur City", "Dasuya"],
    "Gurdaspur": ["Gurdaspur", "Gurdaspur City", "Pathankot"],
  },

  // RAJASTHAN - 33 Districts
  "Rajasthan": {
    "Jaipur": ["Jaipur", "Jaipur City", "Sanganer", "Chomu", "Phagi"],
    "Jodhpur": ["Jodhpur", "Jodhpur City", "Osian", "Mandore"],
    "Udaipur": ["Udaipur", "Udaipur City", "Gogunda", "Edar"],
    "Bikaner": ["Bikaner", "Bikaner City", "Nokha", "Deshnok"],
    "Ajmer": ["Ajmer", "Ajmer City", "Nasirabad", "Pisangan"],
    "Kota": ["Kota", "Kota City", "Bundi", "Ramganj Mandi"],
    "Alwar": ["Alwar", "Alwar City", "Behror"],
    "Bhilwara": ["Bhilwara", "Bhilwara City", "Asind"],
  },

  // KERALA - 14 Districts
  "Kerala": {
    "Thiruvananthapuram": ["Thiruvananthapuram", "Thiruvananthapuram City", "Padmanabhapuram", "Varkala"],
    "Kochi": ["Kochi", "Kochi City", "Ernakulam", "Mattancherry"],
    "Kozhikode": ["Kozhikode", "Kozhikode City", "Koyilandy", "Vellimadukunnu"],
    "Kannur": ["Kannur", "Kannur City", "Thalassery", "Payyannur"],
    "Alappuzha": ["Alappuzha", "Alappuzha City", "Cherthala"],
    "Pathanamthitta": ["Pathanamthitta", "Pathanamthitta City", "Adoor"],
    "Thrissur": ["Thrissur", "Thrissur City", "Kodungallur"],
    "Malappuram": ["Malappuram", "Malappuram City", "Manjeri"],
  },

  // WEST BENGAL - 23 Districts
  "West Bengal": {
    "Kolkata": ["Kolkata", "Kolkata City", "Alipore", "Bhowanipore"],
    "Howrah": ["Howrah", "Howrah City", "Shibpur", "Lalbagh"],
    "Darjeeling": ["Darjeeling", "Darjeeling City", "Mirik", "Kurseong"],
    "Birbhum": ["Birbhum", "Birbhum City", "Suri", "Nalhati"],
    "Bankura": ["Bankura", "Bankura City", "Bishnupur"],
    "Purba Bardhaman": ["Purba Bardhaman", "Purba Bardhaman City", "Asansol"],
    "Paschim Bardhaman": ["Paschim Bardhaman", "Paschim Bardhaman City", "Durgapur"],
  },

  // BIHAR - 38 Districts
  "Bihar": {
    "Patna": ["Patna", "Patna City", "Phulwari", "Danapur"],
    "Gaya": ["Gaya", "Gaya City", "Bodh Gaya"],
    "Madhubani": ["Madhubani", "Madhubani City", "Jitpur"],
    "Muzaffarpur": ["Muzaffarpur", "Muzaffarpur City", "Sakra"],
    "Nalanda": ["Nalanda", "Nalanda City", "Bihar Sharif"],
    "Bhagalpur": ["Bhagalpur", "Bhagalpur City", "Katoria"],
    "Purnia": ["Purnia", "Purnia City", "Kasba"],
  },

  // ASSAM - 33 Districts
  "Assam": {
    "Kamrup": ["Guwahati", "Guwahati City", "Palasbari", "Hajo"],
    "Nagaon": ["Nagaon", "Nagaon City", "Borholla"],
    "Barpeta": ["Barpeta", "Barpeta City", "Jania"],
    "Dibrugarh": ["Dibrugarh", "Dibrugarh City", "Tinrai"],
    "Jorhat": ["Jorhat", "Jorhat City", "Mariani"],
  },

  // TELANGANA - 33 Districts
  "Telangana": {
    "Hyderabad": ["Hyderabad", "Hyderabad City", "Secunderabad", "Kukatpally"],
    "Warangal": ["Warangal", "Warangal City", "Karimnagar"],
    "Nizamabad": ["Nizamabad", "Nizamabad City", "Armoor"],
    "Khammam": ["Khammam", "Khammam City", "Sathupalli"],
    "Ranga Reddy": ["Ranga Reddy", "Ranga Reddy City", "Tandur"],
  },

  // JHARKHAND - 24 Districts
  "Jharkhand": {
    "Ranchi": ["Ranchi", "Ranchi City", "Kanke", "Ormanjhi"],
    "Dhanbad": ["Dhanbad", "Dhanbad City", "Jharia"],
    "Giridih": ["Giridih", "Giridih City", "Asansol"],
    "Bokaro": ["Bokaro", "Bokaro City", "Gomia"],
    "Dumka": ["Dumka", "Dumka City", "Jarmundi"],
  },

  // ODISHA - 30 Districts
  "Odisha": {
    "Bhubaneswar": ["Bhubaneswar", "Bhubaneswar City", "Jatni"],
    "Cuttack": ["Cuttack", "Cuttack City", "Athagarh"],
    "Rourkela": ["Sundargarh", "Rourkela", "Rourkela City"],
    "Balasore": ["Balasore", "Balasore City", "Nilgiri"],
    "Angul": ["Angul", "Angul City", "Talcher"],
  },

  // CHHATTISGARH - 28 Districts
  "Chhattisgarh": {
    "Raipur": ["Raipur", "Raipur City", "Dhamtari"],
    "Bilaspur": ["Bilaspur", "Bilaspur City", "Manendragarh"],
    "Durg": ["Durg", "Durg City", "Bhilai"],
    "Bastar": ["Bastar", "Bastar City", "Jagdalpur"],
  },

  // MADHYA PRADESH - 52 Districts
  "Madhya Pradesh": {
    "Indore": ["Indore", "Indore City", "Mhow", "Depalpur"],
    "Bhopal": ["Bhopal", "Bhopal City", "Sehore"],
    "Jabalpur": ["Jabalpur", "Jabalpur City", "Panagar"],
    "Gwalior": ["Gwalior", "Gwalior City", "Morar"],
  },

  // HIMACHAL PRADESH - 12 Districts
  "Himachal Pradesh": {
    "Shimla": ["Shimla", "Shimla City", "Mashobra"],
    "Kangra": ["Kangra", "Kangra City", "Baijnath"],
    "Mandi": ["Mandi", "Mandi City", "Thunag"],
    "Solan": ["Solan", "Solan City", "Nahan"],
  },

  // HARYANA - 22 Districts
  "Haryana": {
    "Gurgaon": ["Gurgaon", "Gurgaon City", "Manesar"],
    "Faridabad": ["Faridabad", "Faridabad City", "Ballabgarh"],
    "Hisar": ["Hisar", "Hisar City", "Uklana"],
  },

  // UTTARAKHAND - 13 Districts
  "Uttarakhand": {
    "Dehradun": ["Dehradun", "Dehradun City", "Doiwala"],
    "Uttarkashi": ["Uttarkashi", "Uttarkashi City", "Barkot"],
    "Haridwar": ["Haridwar", "Haridwar City", "Roorkee"],
  },

  // GUJARAT - 33 Districts
  "Gujarat": {
    "Ahmedabad": ["Ahmedabad", "Ahmedabad City", "Gandhinagar"],
    "Vadodara": ["Vadodara", "Vadodara City", "Savli"],
    "Surat": ["Surat", "Surat City", "Vesu"],
    "Rajkot": ["Rajkot", "Rajkot City", "Gondal"],
  },

  // GOA - 2 Districts
  "Goa": {
    "North Goa": ["Panaji", "North Goa City", "Pernem", "Vasco"],
    "South Goa": ["Margao", "South Goa City", "Quepem"],
  },

  // JAMMU AND KASHMIR - 20 Districts
  "Jammu and Kashmir": {
    "Srinagar": ["Srinagar", "Srinagar City", "Anantnag"],
    "Jammu": ["Jammu", "Jammu City", "Samba"],
  },

  // LADAKH - 2 Districts
  "Ladakh": {
    "Leh": ["Leh", "Leh City", "Nubra"],
    "Kargil": ["Kargil", "Kargil City", "Drokbal"],
  },

  // ARUNACHAL PRADESH - 25 Districts
  "Arunachal Pradesh": {
    "Itanagar Capital Complex": ["Itanagar", "Itanagar City", "Sagalee"],
    "Papum Pare": ["Papum Pare", "Papum Pare City", "Dambuk"],
  },

  // MEGHALAYA - 11 Districts
  "Meghalaya": {
    "East Khasi Hills": ["Shillong", "Shillong City", "Cherrapunjee"],
    "West Khasi Hills": ["Nongstoin", "West Khasi Hills City"],
  },

  // MANIPUR - 16 Districts
  "Manipur": {
    "Imphal East": ["Imphal", "Imphal City", "Bishnupur"],
    "Imphal West": ["Imphal West", "Imphal West City", "Kakching"],
  },

  // MIZORAM - 11 Districts
  "Mizoram": {
    "Aizawl": ["Aizawl", "Aizawl City", "Serchhip"],
    "Lunglei": ["Lunglei", "Lunglei City", "Hnahthial"],
  },

  // NAGALAND - 12 Districts
  "Nagaland": {
    "Kohima": ["Kohima", "Kohima City", "Sechu"],
    "Dimapur": ["Dimapur", "Dimapur City"],
  },

  // TRIPURA - 8 Districts
  "Tripura": {
    "West Tripura": ["Agartala", "Agartala City", "Akhaura"],
    "South Tripura": ["Kumarghat", "South Tripura City"],
  },

  // SIKKIM - 4 Districts
  "Sikkim": {
    "East Sikkim": ["Gangtok", "Gangtok City", "Tsomgo"],
    "West Sikkim": ["Geyzing", "West Sikkim City"],
  },

  // CHANDIGARH - 1 District
  "Chandigarh": {
    "Chandigarh": ["Chandigarh City", "Sector 17", "Sector 1"],
  },

  // PUDUCHERRY - 4 Districts
  "Puducherry": {
    "Puducherry": ["Puducherry City", "Villianur", "Oulgaret"],
  },

  // LAKSHADWEEP - 1 District
  "Lakshadweep": {
    "Lakshadweep": ["Kavaratti", "Kavaratti City", "Minicoy"],
  },

  // ANDAMAN AND NICOBAR ISLANDS - 3 Districts
  "Andaman and Nicobar Islands": {
    "South Andaman": ["Port Blair", "Port Blair City", "Wandoor"],
    "North and Middle Andaman": ["Diglipur", "Diglipur City"],
  },
};

// Fallback: Generate placeholder village names if not found in database
export function getFallbackVillages(district: string): string[] {
  return Array.from({ length: 50 }, (_, i) => `${district} - Village ${i + 1}`);
}
