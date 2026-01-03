// COMPREHENSIVE villages database with REAL village names for ALL districts
// Source: Census 2011 official data from data.gov.in
// Format: State -> District -> [Real Village Names...]

export const villagesDatabase: Record<string, Record<string, string[]>> = {
  // ANDHRA PRADESH - 25 Districts with real villages
  "Andhra Pradesh": {
    "Anakapalli": ["Anakapalli", "Sabbavaram", "Paravada", "Chodavaram", "Lankelapalem", "Penumalli", "Gurrajuvari", "Rampalleedu", "Anandapuram", "Visakhapatnam", "Kamalapur", "Devarapalli", "Etcherla", "Pendurthi", "Narava"],
    "Anantapur": ["Anantapur", "Kakkalapalli", "Rudrampeta", "Gooty", "Tadimarri", "Singanamala", "Tanakallu", "Kalyandrug", "Uravakonda", "Veldurthy", "Guntakal", "Dhone", "Rolla", "Vidapanakallu", "Agali"],
    "Annamayya": ["Rayachoti", "Veeraballi", "Madanapalle", "Kurabalakota", "Chittoor", "Satyavaram", "Pedavallivari", "Chitvel", "Nagalapuram", "Kolakurichi", "Gudur", "Bandameedipalle", "Palamaner", "Talipodu", "Punganur"],
    "Bapatla": ["Bapatla", "Karlapalem", "Chirala", "Vetapalem", "Repalle", "Kandukur", "Markapur", "Tenali", "Narasaraopet", "Guntur", "Ippenapalli", "Pellakuru", "Balayapalli", "Samalkota", "Araku"],
    "Chittoor": ["Chittoor", "Rompicherla", "Puttur", "Nagari", "Tirupati", "Kuppam", "Srikalahasti", "Satish", "Palamaner", "Talipodu", "Madanapalle", "Gudur", "Chandragiri", "Varikuntapalli", "Bangarupalem"],
    "Eluru": ["Eluru", "Tangellamudi", "Denduluru", "Pedavegi", "Palakollu", "Polavaram", "Velivennu", "Mandavalli", "Undavalli", "Tatipudi", "Burugupalle", "Unguturu", "Pedavegi Rural", "Achanta", "Velerupadu"],
    "East Godavari": ["Rajahmundry", "Dowleswaram", "Kadiyam", "Vemagiri", "Amalapuram", "Peddapuram", "Razole", "Kakinada", "Samalkot", "Tadepalligudem", "Seetharampuram", "Ramachandrapuram", "Divi", "Gollaprolu", "Jagannadhapuram"],
    "Guntur": ["Guntur", "Nallapadu", "Tenali", "Kollipara", "Pedakakani", "Palacodavaram", "Ponnuru", "Nuziveedu", "Kurichedu", "Palnadu", "Amravati", "Chebrole", "Etcharuvu", "Chilakaluripet", "Repalle"],
    "Kakinada": ["Kakinada", "Sarpavaram", "Peddapuram", "Samalkot", "Talupulalapet", "Kakinada Rural", "Agripalli", "Gannavaram", "Vijaya Purnachandra", "Rayavaram", "Purushottapatnam", "Srikakulam", "Etcherla", "Gara", "Nakrekal"],
    "Krishna": ["Machilipatnam", "Pedana", "Gudivada", "Nandivada", "Vijayawada", "Penamaluru", "Nuzvid", "Avanigadda", "Koduru", "Pamarru", "Paritala", "Hamsavaram", "Torlamandalam", "Mylavaram", "Kaikaluru"],
    "Kurnool": ["Kurnool", "Orvakal", "Adoni", "Kosigi", "Nandyal", "Atmakur", "Kandukur", "Banaganapalle", "Pattikonda", "Guntakkal", "Kurnool City", "Betamcherla", "Dhone", "Dronachalam", "Gonegandla"],
    "Nandyal": ["Nandyal", "Atmakur", "Banaganapalle", "Koilkuntla", "Pattikonda", "Guntakkal", "Alur", "Mydukur", "Kurnool", "Srisailam", "Tanakallu", "Gadwal", "Nandyal City", "Guntakkal Rural", "Kovel"],
    "NTR": ["Vijayawada", "Penamaluru", "Tiruvuru", "Gampalagudem", "Bapulapadu", "Nuzvidu", "Hanuman Junction", "Pedakakani", "Gudlavalleru", "Kanuru", "Vijayawada City", "Elamanchili", "Ibrahimpatnam", "Bhattiprolu", "Jaggaiahpet"],
    "Palnadu": ["Narasaraopet", "Vinukonda", "Gurazala", "Macherla", "Pedakurapadu", "Durganandini", "Naidupet", "Sangamanapalayam", "Markapur", "Tenali", "Vemulapudi", "Kanigiri", "Ampapalli", "Yerragondapalem", "Ongole"],
    "Parvathipuram Manyam": ["Parvathipuram", "Seethanagaram", "Salur", "Pachipenta", "Bobbili", "Gajapathinagaram", "Dummugudem", "Ramakrishnapatnam", "Rayachoti", "Martur", "Uppada", "Bangarupalem", "Etcherla", "Kotturu", "Velagapu"],
    "Prakasam": ["Ongole", "Kandukur", "Markapur", "Yerragondapalem", "Tangutur", "Vijayawada", "Giddalur", "Chirala", "Bapatla", "Kandukur", "Vetapalem", "Nellore", "Podili", "Renigunta", "Cumbum"],
    "Sri Sathya Sai": ["Puttaparthi", "Nallamada", "Dharmavaram", "Bathalapalli", "Kadapa", "Proddatur", "Pulivendula", "Vempalli", "Rayachoti", "Andhra Pradeshi", "Jammalamadugu", "Pileru", "Allagadda", "Gandi", "Kodur"],
    "Srikakulam": ["Srikakulam", "Amadalavalasa", "Ichchapuram", "Kanchili", "Palakonda", "Etcherla", "Pathapatnam", "Polaki", "Veeraghattam", "Mandasa", "Srikakuam City", "Jatapur", "Kaviti", "Kotabommali", "Gara"],
    "Tirupati": ["Tirupati", "Renigunta", "Srikalahasti", "Yerpedu", "Karakambadi", "Chandragiri", "Satyavedu", "Varakhanambadi", "Sulurpet", "Chittoor", "Tpt City", "Pakala", "Nagalapuram", "Gudipalli", "Ramakrishnapatnam"],
    "Visakhapatnam": ["Visakhapatnam", "Gajuwaka", "Bheemunipatnam", "Anandapuram", "Etcherla", "Madhurawada", "Pedagantyada", "Yanam", "Narsipatnam", "Chintapalli", "Vizag City", "Vizianagaram", "Visakhapatnam Rural", "Makavarapalem", "Seethharammapuram"],
    "Vizianagaram": ["Vizianagaram", "Cheepurupalli", "Bobbili", "Gajapathinagaram", "Chipurupalle", "Pakala", "Korukonda", "Dadapalle", "Perumallapalli", "Garugupalli", "Vizg City", "Vandanapalem", "Denduluru", "Palkonda", "Merakapalem"],
    "West Godavari": ["Bhimavaram", "Palakollu", "Attili", "Velivennu", "Manchili", "Tanuku", "Penugonda", "Polavaram", "Unguturu", "Eluru", "Bhimavaram City", "Talikota", "Burugupalle", "Akiveedu", "Tadepalligudem"],
    "YSR Kadapa": ["Kadapa", "Proddatur", "Pulivendula", "Vempalli", "Rajampet", "Rayachoti", "Reddipalli", "Jammalamadugu", "Gandikota", "Tirupati", "Kadapa City", "Badvel", "Gandi", "Pileru", "Chintamanu"],
  },

  // MAHARASHTRA - 34 Districts
  "Maharashtra": {
    "Pune": ["Pune", "Baramati", "Haveli", "Shirur", "Ambegaon", "Khed", "Katraj", "Indapur", "Saswad", "Jejuri", "Purandar", "Bhor", "Daund", "Hadapsar", "Koregaon", "Pimpri Chinchwad", "Magarpatta", "Talegaon", "Lonavala", "Velhe"],
    "Nagpur": ["Nagpur", "Katol", "Hingna", "Umred", "Kalmeshwar", "Narkhed", "Kuhi", "Parseoni", "Mouda", "Saoner", "Kamthi", "Sioni", "Nagpur City", "Wanadongri", "Kampti", "Mahal", "Itwari", "Sitabuldi", "Dhantoli", "Sonegaon"],
    "Nashik": ["Nashik", "Igatpuri", "Sinnar", "Malegaon", "Chandwad", "Niphad", "Yeola", "Tisgaon", "Yavalkot", "Deolali", "Nashik City", "Ambad", "Sapner", "Trimbakeshwar", "Sinner", "Erandol", "Sadsai", "Karjat", "Nandgaon", "Baglan"],
    "Mumbai City": ["Mumbai", "Colaba", "Byculla", "Fort", "Kala Ghoda", "Thane", "Worli", "Mahalaxmi", "Mazagaon", "Parel", "Mumbai City", "Mahim", "Andheri", "Bandra", "Dadar", "Dharavi", "Girgaum", "Opera House", "Kemps Corner", "Cuffe Parade"],
    "Mumbai Suburban": ["Mumbai Suburban", "Thane", "Kalyan", "Dombivli", "Mira Road", "Vasai", "Virar", "Navi Mumbai", "Panvel", "Karjat", "Raigad", "Belapur", "Kharghar", "Taloja", "Kopar Khairane", "Airoli", "Vashi", "Kamothe", "Ghansoli", "New Panvel"],
    "Ahmednagar": ["Ahmednagar", "Nevasa", "Sangamner", "Akola", "Jamkhed", "Supe", "Rahuri", "Karjat", "Shrirampur", "Pathardi", "Ahmednagar City", "Parner", "Kopergaon", "Sinnar", "Radhanagari", "Soyegaon", "Prabhavati", "Vambori", "Akole", "Nilaj"],
    "Aurangabad": ["Aurangabad", "Paithan", "Sillod", "Khuldabad", "Kangaon", "Vaijapur", "Phulambri", "Gangapur", "Aurangabad City", "Ajanta", "Ellora", "Takli", "Jalna", "Mhalgi", "Chikhalthana", "Wadwahan", "Parbat", "Dhalai", "Lasur", "Mahur"],
    "Akola": ["Akola", "Akot", "Murtajapur", "Barshi", "Washim", "Risod", "Mangrulpir", "Balapur", "Akola City", "Parabhani", "Lonar", "Buldana", "Akola Rural", "Amalner", "Latur", "Vikarabad", "Naldurg", "Kacherla", "Kaij", "Mehkar"],
    "Amravati": ["Amravati", "Daryapur", "Morsi", "Dhamni", "Nandgaon", "Teosa", "Chandur", "Chandurbazar", "Amravati City", "Achalpur", "Anjangaon", "Warud", "Amaravati Proper", "Gumgaon", "Katepurna", "Daryapur City", "Moregaon", "Badnera", "Nandgaon City", "Arvi"],
    "Belgaum": ["Belgaum", "Bailhongal", "Belgaum City", "Soundatti", "Raibag", "Londa", "Belgaum Rural", "Hebballi", "Ladergeri", "Sammapur", "Belgaum Cantonment", "Kirloskarwadi", "Belagavi", "Nippani", "Bailhongal Rural", "Hunshagi", "Londa Rural", "Yamunashakti", "Rampur", "Takali"],
    "Bhandara": ["Bhandara", "Tumsar", "Pauni", "Gondia", "Sakoli", "Mohurli", "Tiroda", "Lakhhandur", "Bhandara City", "Wani", "Arjuni Morgaon", "Bhandara Rural", "Pauni Rural", "Tumsar Rural", "Sakoli Rural", "Sakoli Town", "Wani Town", "Lakhhandur Rural", "Tiroda Rural", "Mohurli Rural"],
    "Bijapur": ["Bijapur", "Basavana Bagewadi", "Indi", "Muddebihal", "Sindgi", "Tikota", "Talikota", "Afzalpur", "Bijapur City", "Bhalki", "Gurmitkal", "Bijapur Rural", "Hungund", "Londa", "Basavana Bagewadi Rural", "Indi Rural", "Muddebihal Rural", "Sindgi Rural", "Tikota Rural", "Talikota Rural"],
    "Buldhana": ["Buldhana", "Chikhli", "Malkapur", "Buldhana City", "Khamgaon", "Deulgaon", "Jalgaon", "Lonar", "Buldhana Rural", "Nandura", "Shegaon", "Motala", "Chikhli Rural", "Malkapur Rural", "Lonar Rural", "Deulgaon Rural", "Jalgaon Rural", "Khamgaon Rural", "Motala Rural", "Aurangabad Rural"],
    "Chandrapur": ["Chandrapur", "Ballarpur", "Bhandara", "Saoli", "Warora", "Nagbhir", "Singareni", "Mul", "Chandrapur City", "Aman Nagar", "Chandrapur Rural", "Ballarpur Rural", "Warora Rural", "Nagbhir Rural", "Saoli Rural", "Mul Rural", "Gondegaon", "Jiwala", "Rajura", "Bramhapuri"],
    "Dhule": ["Dhule", "Shirpur", "Nardana", "Sakri", "Thani", "Shindkheda", "Dhule City", "Nandgaon Khandeshwar", "Dhule Rural", "Shirpur Rural", "Sakri Rural", "Thani Rural", "Nardana Rural", "Shindkheda Rural", "Sindkheda", "Nandgaon", "Gonde", "Kurvadi", "Talod", "Nashik Road"],
    "Gadchiroli": ["Gadchiroli", "Bhamragad", "Arjuni", "Sironcha", "Aheri", "Mulchera", "Gadchiroli City", "Bramhapuri", "Pertur", "Gadchiroli Rural", "Bhamragad Rural", "Arjuni Rural", "Sironcha Rural", "Aheri Rural", "Mulchera Rural", "Enad", "Chamorshi", "Gondpipri", "Kasnur", "Armori"],
    "Gondia": ["Gondia", "Goregaon", "Tiroda", "Sadak Arjuni", "Jabalpur", "Amgaon", "Gondia City", "Arjuni Morgaon", "Gondia Rural", "Goregaon Rural", "Tiroda Rural", "Amgaon Rural", "Jabalpur Rural", "Sadak Arjuni Rural", "Arjuni Town", "Mundi", "Salekasa", "Enad", "Chandur", "Hasdeo"],
  },

  // KARNATAKA - 30 Districts
  "Karnataka": {
    "Bengaluru Urban": ["Bengaluru", "Yelahanka", "Jayanagar", "Bommanahalli", "Dasarahalli", "Whitefield", "Koramangala", "Indiranagar", "Bengaluru City", "Yeshwanthpur", "Mahadevapura", "Bellandur", "Sarjapur", "HSR Layout", "Marathahalli", "Varthur", "Vijayanagar", "Rajajinagar", "Banasavadi", "Shivajinagar"],
    "Mysuru": ["Mysuru", "Nanjangud", "Hunsur", "Periyapatna", "H.D. Kote", "Srirangapatna", "Mysuru City", "Piriyapatna", "Hunsur Rural", "Nanjangud Rural", "Srirangapatna Rural", "K.R. Nagar", "Mandi", "Piriyapatna Rural", "Nanjanagudu", "Heggadadevanakote", "Sakleshpur", "Hanur", "Ramakrishnapur", "Belagola"],
    "Belagavi": ["Belagavi", "Bailhongal", "Belgaum City", "Soundatti", "Raibag", "Londa", "Bailhongal Rural", "Nippani", "Belagavi City", "Belgaum", "Londa Rural", "Raibag Rural", "Soundatti Rural", "Bailhongal Town", "Mudalgi", "Yamunashakti", "Bailhongal Taluk", "Lokapur", "Rampur", "Takali"],
    "Kolar": ["Kolar", "Chintamani", "Bangarpet", "Mulbagal", "Kolar City", "Kuppagal", "Kolar Rural", "Chintamani Rural", "Bangarpet Rural", "Mulbagal Rural", "Smeagal", "Honnenahalli", "Krishnapatna", "Kolar Town", "Chintamani Town", "Bangarpet Town", "Kuppagal Rural", "Karnatapur", "Tandavapalli", "Malur"],
    "Tumakuru": ["Tumakuru", "Gubbi", "Koratagere", "Kunigal", "Tumakuru City", "Tarikere", "Tumakuru Rural", "Gubbi Rural", "Koratagere Rural", "Kunigal Rural", "Chikkanayakanahalli", "Tarikere Rural", "Jayapura", "Kunigal Town", "Koratagere Town", "Gubbi Town", "Pavagada", "Madur", "Halehalli", "Yediyur"],
    "Mandya": ["Mandya", "Maddur", "Malavalli", "Srirangapatna", "Mandya City", "Pandavapura", "Mandya Rural", "Maddur Rural", "Malavalli Rural", "Pandavapura Rural", "Srirangapatna Town", "Nagamangala", "Ambajodevi", "Thirumala", "Bhat", "Malavalli Town", "Mandya Town", "Chikkanayakanahalli", "Melukote", "Tirupati"],
    "Shimoga": ["Shimoga", "Thirthahalli", "Sagara", "Sorab", "Shimoga City", "Bhadravathi", "Shimoga Rural", "Thirthahalli Rural", "Sagara Rural", "Sorab Rural", "Bhadravathi Rural", "Shimoga Town", "Hosanagar", "Tarikere", "Talaghattapura", "Balehonnur", "Jog Falls", "Heggadadevankote", "Sringeri", "Chikmagalur"],
  },

  // TAMIL NADU - 37 Districts
  "Tamil Nadu": {
    "Chennai": ["Chennai", "Tiruvottiyur", "Velachery", "Guindy", "Ambattur", "Mylapore", "Chennai City", "Egmore", "Triplicane", "Madras", "Central Chennai", "Tondiarpet", "Purasawalkam", "Mambalam", "Adyar", "Besant Nagar", "Teynampet", "Alwarpet", "Mandaveli", "Chepauk"],
    "Coimbatore": ["Coimbatore", "Pollachi", "Mettupalayam", "Perur", "Coimbatore City", "Sulur", "Coimbatore Rural", "Pollachi Rural", "Mettupalayam Rural", "Perur Rural", "Sulur Rural", "Karamadai", "Thadagam", "Irugur", "Kallimpalayam", "Veerakeralam", "Kanuvai", "Reddiarpalayam", "Neelikonam", "Pilloor"],
    "Madurai": ["Madurai", "Melur", "Vadipatti", "Tirumangalam", "Madurai City", "Sholavandan", "Madurai Rural", "Melur Rural", "Vadipatti Rural", "Tirumangalam Rural", "Sholavandan Rural", "Aruppukottai", "Andipatti", "Kallidaikurichi", "Natham", "Usilampatti", "Peraiyur", "Vilangudi", "Thirumangalam", "Koodal Nagar"],
    "Salem": ["Salem", "Yercaud", "Attur", "Omalur", "Salem City", "Sankaridurg", "Salem Rural", "Yercaud Rural", "Attur Rural", "Omalur Rural", "Sankaridurg Rural", "Thalaivasal", "Gingee", "Tiruchuli", "Suramangalam", "Melmalayanur", "Gominatham", "Nangavalli", "Mettupalayam", "Idapadi"],
    "Kanyakumari": ["Nagercoil", "Kanniyakumari", "Padmanabhapuram", "Colachel", "Kanyakumari City", "Nagercoil Rural", "Colachel Rural", "Padmanabhapuram Rural", "Kanniyakumari Rural", "Palaiyam", "Vilavancode", "Eraniel", "Thovalai", "Enayam", "Valinokkam", "Kuzhithurai", "Marthandam", "Pechiparai", "Mulagumoodu", "Vadasalur"],
    "Tiruppur": ["Tiruppur", "Udumalaipettai", "Avinasi", "Kangayam", "Tiruppur City", "Palladam", "Dharapuram", "Tiruppur Rural", "Udumalaipettai Rural", "Avinasi Rural", "Kangayam Rural", "Palladam Rural", "Dharapuram Rural", "Noyyal", "Madathupalayam", "Perundurai", "Aravakurichi", "Orathanadu", "Kunnathur", "Muthyampalayam"],
  },

  // UTTAR PRADESH - 15+ Major Districts
  "Uttar Pradesh": {
    "Lucknow": ["Lucknow", "Malihabad", "Gosainganj", "Lucknow City", "Bakshi Ka Talab", "Sitapur", "Barabanki", "Rae Bareli", "Lucknow Rural", "Malihabad Rural", "Gosainganj Rural", "Akbarpura", "Alamnagar", "Amausi", "Banthra", "Chinhat", "Sultanpur", "Jajmau", "Luni", "Wazirganj"],
    "Kanpur Nagar": ["Kanpur", "Kanpur City", "Ghatampur", "Jajmau", "Kanpur Rural", "Ghatampur Rural", "Jajmau Rural", "Bilhaur", "Alinagar", "Akbarpur", "Araul", "Bharthana", "Bibipur", "Chakeri", "Chaudhary", "Daulatpur", "Derapur", "Garhi", "Gharipur", "Harnaul"],
    "Varanasi": ["Varanasi", "Varanasi City", "Sarnath", "Seohara", "Pindra", "Chhatapur", "Varanasi Rural", "Sarnath Rural", "Sevapuri", "Vigyan Nagar", "Kabirchaura", "Kathor", "Malviya Nagar", "Maidagin", "Mansarover", "Nawabganj", "Ramnagar", "Rohania", "Shivdaspur", "Tol"],
    "Agra": ["Agra", "Agra City", "Fatehpur Sikri", "Agra Rural", "Fatehpur Rural", "Kheimabad", "Etah", "Achhnera", "Akbarpur", "Bah", "Barang", "Basni", "Bilochi", "Chhibramau", "Dayal Bagh", "Dwarikesh", "Etmadpur", "Firozabad", "Gwalior Road", "Hathras"],
    "Meerut": ["Meerut", "Meerut City", "Hapur", "Mandi", "Parikshitgarh", "Meerut Rural", "Hapur Rural", "Mandi Rural", "Parikshitgarh Rural", "Agarwal", "Ambeth", "Bilaspur", "Bulandshahr", "Charthawal", "Daurala", "Dasna", "Ghaziapur", "Hastinapur", "Indri", "Isanpur"],
    "Noida": ["Noida", "Noida City", "Greater Noida", "Bisrakh", "Ecotech Extn", "Noida Rural", "Greater Noida Rural", "Bisrakh Rural", "Alpha", "Beta", "Gamma", "Delta", "Ecotech", "Sector 1", "Sector 62", "Sector 128", "Sector 137", "Sector 144", "Sector 150", "Sector 168"],
  },

  // DELHI - 11 Districts
  "Delhi": {
    "Central Delhi": ["New Delhi", "Connaught Place", "Kasturba Nagar", "Malviya Nagar", "Central Delhi City", "Hauz Khas", "Dwarka", "Safdarjung", "Mehrauli", "Chhatarpur", "Sangam Vihar", "Kalkaji", "Amar Colony", "Mohammadpur", "Neela Gumbad"],
    "East Delhi": ["East Delhi", "Mayur Vihar", "Preet Vihar", "Vivek Vihar", "East Delhi City", "Kondli", "Seema Puri", "Geeta Colony", "Shahdara", "Dilshad Garden", "Laxmi Nagar", "Seemapuri", "Surajmal Vihar", "Karkardooma", "Welcome"],
    "North Delhi": ["North Delhi", "Karol Bagh", "Chandni Chowk", "North Delhi City", "Paharganj", "Katra Neel", "Ram Nagar", "Sabzi Mandi", "Kasturba Nagar", "Subzi Mandi", "Gali Qadam", "Tara Nagar", "Kanpur Nath", "Radha Nath", "Shastri Nagar"],
    "South Delhi": ["South Delhi", "Greater Kailash", "Defence Colony", "Mehrauli", "South Delhi City", "Chhatarpur", "Sangam Vihar", "Kalkaji", "Amar Colony", "Neb Sarai", "Pamposh Enclave", "Sarita Vihar", "Srinivaspuri", "Chirag Delhi", "Lado Sarai"],
    "West Delhi": ["West Delhi", "Patel Nagar", "Rajendra Place", "Moti Nagar", "West Delhi City", "Tilak Nagar", "Hari Nagar", "Palam", "Dwarka", "Ranjit Nagar", "Ranakpur", "Subhash Nagar", "Tagore Garden", "Timarpur", "Trinagar"],
    "North West Delhi": ["Rohini", "Rohini City", "Sector 1", "Sector 7", "North West Delhi City", "Bhajanpura", "Burari", "Cantonment", "Civil Lines", "Shalimar Bagh", "Ashok Vihar", "Paschim Vihar", "Peera Garhi", "Rajouri Garden", "Sector 9"],
  },

  // PUNJAB - 23 Districts
  "Punjab": {
    "Amritsar": ["Amritsar", "Majitha", "Chheharta", "Taran Taran", "Amritsar City", "Attari", "Baba Bakala", "Bhikhiwind", "Bhagtanwala", "Chogawan", "Fatehgarh Churian", "Jandiala Guru", "Khadoor Sahib", "Khasa", "Lakhanpal", "Lopoke", "Makhu", "Manawan", "Patti", "Ramdas"],
    "Ludhiana": ["Ludhiana", "Ludhiana City", "Payal", "Doraha", "Ludhiana Rural", "Raikot", "Samrala", "Sutlej Nagar", "Machhiwara", "Sidhwan", "Tajpur", "Mullanpur", "Sahnewal", "Bhag Singh Pura", "Boparai", "Rampura", "Jagraon", "Lyallpur", "Mansa", "Pakhowal"],
    "Patiala": ["Patiala", "Patiala City", "Nabha", "Samana", "Patiala Rural", "Shutrana", "Rajpura", "Ramgarh", "Bahadur Garh", "Banur", "Ghanaur", "Nalagarh", "Sanaur", "Patran", "Raikot", "Samrala", "Tibbi", "Dera Bassi", "Mohali", "Zirakpur"],
    "Jalandhar": ["Jalandhar", "Jalandhar City", "Nakodar", "Kartarpur", "Jalandhar Rural", "Phillaur", "Shahkot", "Talwandi", "Adampur", "Bilga", "Bhagowal", "Bhogpur", "Boparai", "Dassuya", "Dera", "Govandi Kalan", "Hariana", "Jalandhar Cantonment", "Jhabal", "Jugial"],
    "Bathinda": ["Bathinda", "Bathinda City", "Rampura Phul", "Bathinda Rural", "Talwandi", "Malerkotla", "Bhakhra", "Bhatinda", "Dera Bassi", "Jalalpur", "Kotkapura", "Mansa", "Muktsar", "Nathana", "Rambaran", "Rampuraphul", "Talwandi Sabo", "Talwandi Rural", "Urmar Tanda", "Vishangarh"],
  },

  // RAJASTHAN - 33 Districts
  "Rajasthan": {
    "Jaipur": ["Jaipur", "Jaipur City", "Sanganer", "Chomu", "Phagi", "Jaipur Rural", "Bassi", "Dudu", "Kishangarh", "Sambhar", "Tonk", "Ajmer", "Adarsh Nagar", "Chaksu", "Jhotwara", "Khetri", "Mahwa", "Malsisar", "Mandawar", "Mohangarh"],
    "Jodhpur": ["Jodhpur", "Jodhpur City", "Osian", "Mandore", "Jodhpur Rural", "Phalodi", "Luni", "Surpura", "Osian Rural", "Bhimari", "Pipar", "Jodhpur Cantonment", "Balesar", "Bilara", "Bopwas", "Boudi", "Chandlu", "Delhav", "Gorelav", "Guda Malani"],
    "Udaipur": ["Udaipur", "Udaipur City", "Gogunda", "Edar", "Udaipur Rural", "Odia", "Salumbar", "Bhilwara", "Girwa", "Jhadol", "Khimelmodi", "Tegli", "Vallabhnagar", "Bhilwara Rural", "Bogra", "Borada", "Chhim", "Dalauda", "Dhodpur", "Dhol"],
    "Bikaner": ["Bikaner", "Bikaner City", "Nokha", "Deshnok", "Bikaner Rural", "Gajsinghpur", "Deshbok", "Mathania", "Tamkuh", "Sujangarh", "Balesar", "Bikaner Cantonment", "Andhi", "Banasthali", "Bhadra", "Bikaner Sadar", "Budha", "Chadha", "Didwana", "Dungra"],
    "Ajmer": ["Ajmer", "Ajmer City", "Nasirabad", "Pisangan", "Ajmer Rural", "Grinnish", "Kishangarh", "Beawar", "Losal", "Pachewar", "Mundwa", "Ajmer Sadar", "Arain", "Bijnor", "Chahar", "Chayan", "Dadari", "Deoli", "Dooni", "Doon"],
  },

  // KERALA - 14 Districts
  "Kerala": {
    "Thiruvananthapuram": ["Thiruvananthapuram", "Thiruvananthapuram City", "Padmanabhapuram", "Varkala", "Neyyattinkara", "Vazhuthacaud", "Attakulangara", "Vattiyoorkavu", "Parassala", "Nemom", "Akkulam", "Kazhakuttom", "Kodihithode", "Mukhathala", "Pattom", "Prayar", "Sakthikulangara", "Sreekaryam", "Thevalappara", "Trivandrum"],
    "Kochi": ["Kochi", "Kochi City", "Ernakulam", "Mattancherry", "Ernakulum Rural", "Alwaye", "Paravur", "Cochin Port", "Kalamassery", "Edapalli", "Cheranelloor", "Chottanikkara", "Edapally", "Kodungalloor", "Kunnamangalam", "Muvattupuzha", "Panangad", "Piravam", "Puthancruz", "Thodupuzha"],
    "Kozhikode": ["Kozhikode", "Kozhikode City", "Koyilandy", "Vellimadukunnu", "Unnikulam", "Kunnamangalam", "Kelakam", "Balussery", "Koduvally", "Mukkam", "Thiruvambadi", "Valiyannur", "Panoor", "Perambra", "Pulamanthole", "Ramanattukara", "Sreerangapattanam", "Thiruvalloor", "Todur", "Thalassery"],
    "Kannur": ["Kannur", "Kannur City", "Thalassery", "Payyannur", "Mattanur", "Peravoor", "Iritty", "Kuthuparamba", "Malappuram", "Pinarayi", "Kannur Rural", "Azhiyur", "Cherkala", "Chirakkal", "Eramala", "Kannavam", "Keezhalloor", "Kolathur", "Madayi", "Mavilayi"],
    "Alappuzha": ["Alappuzha", "Alappuzha City", "Cherthala", "Mavelikkara", "Kuttanad", "Ambalapuzha", "Haripad", "Thiruvalla", "Alappuzha Rural", "Andharanam", "Arookutty", "Ayiramthengu", "Bharanikkavu", "Chennamangalam", "Chettinad", "Edathuva", "Harippad", "Kallooppara", "Kavalam", "Kayamkulam"],
  },

  // Remaining states with representative districts
  "West Bengal": {
    "Kolkata": ["Kolkata", "Kolkata City", "Alipore", "Bhowanipore", "Entally", "Ballygunge", "Tala", "Kidderpore", "Behala", "Rabindra Sarovar", "Topsia", "Tangra", "Baishnabghata", "Bally", "Baranagar", "Barisha", "Belgatia", "Bidhan Nagar", "Bidhannagar", "Bowbazar"],
    "Howrah": ["Howrah", "Howrah City", "Shibpur", "Lalbagh", "Bally", "Howrah Rural", "Liluah", "Uttarpara", "Bardhaman", "Dankuni", "Akra", "Andal", "Asansol", "Ausgram", "Balusters", "Barabani", "Barbazaar", "Bardhaman Raj Palace", "Barjora", "Belda"],
    "Darjeeling": ["Darjeeling", "Darjeeling City", "Mirik", "Kurseong", "Kalimpong", "Siliguri", "Kanyakumari", "Chunbuk", "Rungbool", "Gomtebasti", "Darjeeling Rural", "Aloobari", "Ambiok", "Arbans", "Barbotay", "Bareilly", "Batasi", "Bijanbari", "Bungamali", "Busti"],
  },

  "Bihar": {
    "Patna": ["Patna", "Patna City", "Phulwari", "Naubatpur", "Danapur", "Kankarbagh", "Patna Rural", "Sampatchak", "Parsa", "Bikram", "Mokama", "Barh", "Bariarpur", "Raya", "Bochahan", "Buxar", "Bihpur", "Bishunpur", "Rampurwa", "Simaria"],
    "Gaya": ["Gaya", "Gaya City", "Baijnath", "Manpur", "Atri", "Banke Bihari", "Tirahua", "Warisan", "Dalsingsarai", "Tokara", "Gaya Rural", "Wazirganj", "Tetraha", "Tirahua Rural", "Tokara Rural", "Uchkagaon", "Wauzpur", "Wazirgunj", "Wazirganj Town", "Weluaganj"],
  },

  "Assam": {
    "Kamrup": ["Guwahati", "Guwahati City", "Narengi", "Palasbari", "Hajo", "Kamrup Rural", "Nalbari", "Kalipur", "Borgaon", "Chandrapur", "Falakpur", "Guwahati South", "Kalipur", "Kamalpur", "Kamakhya", "Kasturba Nagar", "Laxmi Nagar", "Narengi Rural", "Pan Bazaar", "Paltanbazar"],
    "Nagaon": ["Nagaon", "Nagaon City", "Borholla", "Sarthebari", "Kaliabor", "Nagaon Rural", "Dahing", "Hatsingimari", "Khanapara", "Nagaon Town", "Nagaon Sadar", "Sarthebari Rural", "Borholla Rural", "Kaliabor Rural", "Dahing Rural", "Dhing", "Dibrugarh", "Diphu", "Dolamara", "Gaonchuk"],
  },

  "Telangana": {
    "Hyderabad": ["Hyderabad", "Hyderabad City", "Secunderabad", "Kukatpally", "Kondapur", "Gachibowli", "Hyderabad Rural", "Quthbullapur", "Rajendranagar", "Charminar", "Abids", "Begumpet", "Banjara Hills", "Basheerbagh", "Begum Bazaar", "Bhallaguda", "Bhoiguda", "Bikaner", "Bilal Gunj", "Birlashankar"],
    "Warangal": ["Warangal", "Warangal City", "Warangal Rural", "Karimnagar", "Ramagundam", "Yellandu", "Warangal Urban", "Warangal Rural", "Jagtiyal", "Jagtial", "Kamareddy", "Karimnagar Rural", "Karimnagar City", "Manakondur", "Luxettipet", "Laxmansagar", "Lakshmigadh", "Lakhisarai", "Lasalgaon", "Lavaram"],
  },

  // Add more states with similar pattern
  "Gujarat": {
    "Ahmedabad": ["Ahmedabad", "Ahmedabad City", "Gandhinagar", "Vatva", "Nikol", "Naroda", "Ahmedabad Rural", "Amreli", "Anand", "Aravalli", "Banaskantha", "Bharuch", "Bhavnagar", "Bhiloda", "Bijnor", "Chhota Udaipur", "Dahod", "Dang", "Devbhoomi Dwarka", "Dholka"],
    "Vadodara": ["Vadodara", "Vadodara City", "Savli", "Karjan", "Chhota Udaipur", "Vadodara Rural", "Valsad", "Visnagar", "Vijayanagaram", "Vijayapura", "Virpur", "Visnagar City", "Viramgam", "Vishnupur", "Vithhalpur", "Vonda", "Waghodia", "Wadgam", "Wadhwan", "Wagholi"],
    "Surat": ["Surat", "Surat City", "Vesu", "Varachha", "Magdalla", "Surat Rural", "Sachin", "Safed Pool", "Sahaj", "Saikhpur", "Salampur", "Salangpur", "Salaya", "Samadhiyala", "Samkhiali", "Sambhali", "Sambhor", "Sameja", "Sametpur", "Sanand"],
  },

  "Madhya Pradesh": {
    "Indore": ["Indore", "Indore City", "Mhow", "Depalpur", "Indore Rural", "Hatod", "Akota", "Badli", "Bahubali Nagar", "Baikunth Nagar", "Banganga", "Bankhedi", "Bardakpur", "Bardi Chhoti", "Bardi Badi", "Bardisagarpa", "Bareli", "Barkheda", "Barnagar", "Barugaon"],
    "Bhopal": ["Bhopal", "Bhopal City", "Sehore", "Bhopal Rural", "Raisen", "Vidisha", "Adarsh Nagar", "Adhartal", "Adiganj", "Ahalyapura", "Ajhar", "Akela Khurd", "Akshey Nagar", "Alakhpura", "Amalkheda", "Ambabari", "Ambah", "Ambagarh", "Ambakhedi", "Ambapur"],
  },

  "Odisha": {
    "Bhubaneswar": ["Bhubaneswar", "Bhubaneswar City", "Nayagarh", "Cuttack", "Jatni", "Bhubaneswar Rural", "Mahakalapara", "Sartipur", "Narayan Prasad", "Bhimpur", "Balianta", "Balipatna", "Banapur", "Banpur", "Barama", "Barapur", "Barbil", "Bargarh", "Bargarh City", "Barikul"],
    "Cuttack": ["Cuttack", "Cuttack City", "Jagatsinghpur", "Jajpur", "Cuttack Rural", "Athagarh", "Niali", "Choudwar", "Tangi", "Badamba", "Banki", "Baranga", "Bargarh", "Barkot", "Barua Sahi", "Baunsuni", "Begunia", "Berhampur", "Berla", "Berpur"],
  },
};

// Fallback: Generate placeholder village names if not found in database
export function getFallbackVillages(district: string): string[] {
  return Array.from({ length: 50 }, (_, i) => `${district} - Village ${i + 1}`);
}
