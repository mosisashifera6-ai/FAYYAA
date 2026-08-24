import { Disease, Symptom, Category, NutritionTopic, FirstAidTopic, HealthFacility, HealthVideo, HealthAnimation, HealthQuiz } from "@/types";

export const categoriesData: Category[] = [
  {
    id: "cat-1",
    slug: "infectious-diseases",
    icon: "Bug",
    color: "bg-red-50 text-red-600 border-red-200",
    title: {
      en: "Infectious Diseases",
      om: "Dhibeewwan Dabsan",
      am: "ተላላፊ በሽታዎች"
    },
    description: {
      en: "Learn about malaria, TB, HIV, viral illnesses, and prevention.",
      om: "Wabaa, TB, HIV, dhibeewwan vaayiraasiifi ittisa isaanii baradhu.",
      am: "ስለ ወባ፣ ሳንባ ነቀርሳ፣ ኤችአይቪ እና ቫይረስ በሽታዎች ይማሩ።"
    }
  },
  {
    id: "cat-2",
    slug: "non-communicable",
    icon: "Activity",
    color: "bg-blue-50 text-blue-600 border-blue-200",
    title: {
      en: "Non-Communicable Diseases",
      om: "Dhibeewwan Hawaasaa Un-Dabsan",
      am: "ተላላፊ ያልሆኑ በሽታዎች"
    },
    description: {
      en: "Diabetes, hypertension, heart conditions, stroke, and lifestyle health.",
      om: "Sukkaara, dhiibbaa dhiigaa, dhibee onnee fi haala jireenyaa.",
      am: "ስኳር በሽታ፣ የደም ግፊት፣ የልብ ህመም እና የአኗኗር ዘይቤ ጤና።"
    }
  },
  {
    id: "cat-3",
    slug: "cancers",
    icon: "ShieldAlert",
    color: "bg-purple-50 text-purple-600 border-purple-200",
    title: {
      en: "Cancer Knowledge Center",
      om: "Handhuura Beekumsa Kaansarii",
      am: "የካንሰር ትምህርት ማዕከል"
    },
    description: {
      en: "Breast, cervical, prostate, colorectal cancer awareness and early warning signs.",
      om: "Hubannoo kaansarii harmaa, morma da'umsaa, piroostetiifi mallattoolee jalqabaa.",
      am: "የጡት፣ ማህፀን ጫፍ፣ ፕሮስቴት ካንሰር ግንዛቤ እና ቅድመ ማስጠንቀቂያዎች።"
    }
  },
  {
    id: "cat-4",
    slug: "womens-health",
    icon: "HeartHandshake",
    color: "bg-pink-50 text-pink-600 border-pink-200",
    title: {
      en: "Women's Health",
      om: "Fayyaa Dubartootaa",
      am: "የሴቶች ጤና"
    },
    description: {
      en: "Reproductive health, menstrual hygiene, anemia, fertility, and menopause.",
      om: "Fayyaa wal-hormaataa, qulqullina marsaa laguu fi anemia.",
      am: "የስነ-ተዋልዶ ጤና፣ የወር አበባ ንጽህና፣ የደም ማነስ እና እንክብካቤ።"
    }
  },
  {
    id: "cat-5",
    slug: "mens-health",
    icon: "User",
    color: "bg-indigo-50 text-indigo-600 border-indigo-200",
    title: {
      en: "Men's Health",
      om: "Fayyaa Dhiiraa",
      am: "የወንዶች ጤና"
    },
    description: {
      en: "Prostate health, cardiovascular wellness, and lifestyle risk factors.",
      om: "Fayyaa piroostetii, onnee fi ittisa dhibeewwanii.",
      am: "የፕሮስቴት ጤና፣ የልብና የደም ዝውውር እና የአኗኗር ዘይቤ መከላከል"
    }
  },
  {
    id: "cat-6",
    slug: "child-health",
    icon: "Baby",
    color: "bg-amber-50 text-amber-600 border-amber-200",
    title: {
      en: "Maternal & Child Health",
      om: "Fayyaa Haadholii & Daa'immanii",
      am: "የእናቶችና ሕፃናት ጤና"
    },
    description: {
      en: "Pregnancy care, newborn hygiene, vaccination schedules, and growth.",
      om: "Kununsa ulfaa, talaallii daa'immanii, nyaata fi guddina daa'imaa.",
      am: "የእርግዝና እንክብካቤ፣ የህፃናት ክትባት፣ ስነ-ምግብ እና እድገት።"
    }
  },
  {
    id: "cat-7",
    slug: "mental-health",
    icon: "Brain",
    color: "bg-teal-50 text-teal-600 border-teal-200",
    title: {
      en: "Mental Health & Wellbeing",
      om: "Fayyaa Sammuu & Nageenya Sammuu",
      am: "የአእምሮ ጤና እና ደህንነት"
    },
    description: {
      en: "Managing stress, depression awareness, anxiety, sleep, and coping tools.",
      om: "Dhiphina sammuu to'achuu, yaaddoo, rafiitii fi gorsa sammuu.",
      am: "የአእምሮ ጫናን መቆጣጠር፣ ጭንቀት፣ እንቅልፍ እና አእምሮአዊ ደህንነት።"
    }
  },
  {
    id: "cat-8",
    slug: "nutrition",
    icon: "Apple",
    color: "bg-emerald-50 text-emerald-600 border-emerald-200",
    title: {
      en: "Nutrition & Healthy Eating",
      om: "Nyaata & Nyaata Fayyaa",
      am: "ስነ-ምግብ እና ጤናማ አመጋገብ"
    },
    description: {
      en: "Ethiopian food profiles (Teff, Lentils), balanced diet, and malnutrition prevention.",
      om: "Nyaata Itoophiyaa (Taffii, Misira), nyaata madaalawaa fi ittisa dhukkubootaa.",
      am: "የኢትዮጵያ ምግብ (ጤፍ፣ ምስር)፣ የተመጣጠነ ምግብ እና ጤና።"
    }
  },
  {
    id: "cat-9",
    slug: "first-aid",
    icon: "Cross",
    color: "bg-rose-50 text-rose-600 border-rose-200",
    title: {
      en: "First Aid & Emergencies",
      om: "Gargaarsa Jalqabaa & Ariifachiisaa",
      am: "የመጀመሪያ እርዳታ እና ድንገተኛ አደጋ"
    },
    description: {
      en: "Step-by-step guides for burns, snake bites, choking, bleeding, and fractures.",
      om: "Balaawwan gubaa, bofa hidduu, ukkaamsamuu fi madaa gargaaruu.",
      am: "ስለ ቃጠሎ፣ የእባብ ነከሳ፣ መታፈን እና ደም መፍሰስ የመጀመሪያ እርዳታ።"
    }
  }
];

export const diseasesData: Disease[] = [
  {
    id: "dis-1",
    slug: "malaria",
    categorySlug: "infectious-diseases",
    bodySystem: "blood",
    severity: "high",
    isFeatured: true,
    views: 14200,
    title: {
      en: "Malaria",
      om: "Wabaa (Malaria)",
      am: "ወባ (Malaria)"
    },
    summary: {
      en: "Malaria is a life-threatening blood disease caused by parasites transmitted to humans through the bites of infected female Anopheles mosquitoes.",
      om: "Dhibeen Wabaa dhibee dhiigaa yaaddessaa fi lubbuu balaarra buusu kan parasaayitiin kan deemu fi bokokee Anopheles kormaadhaan daddarbudha.",
      am: "ወባ በበከሉ የአኖፊሊስ ትንኞች ንክሻ አማካኝነት በሚተላለፍ  паразиት የሚመጣ አደገኛ የደም በሽታ ነው።"
    },
    simpleDescription: {
      en: "Malaria comes from mosquito bites. It causes high fever, shaking chills, and body headaches. Sleeping under insecticide-treated bed nets stops mosquito bites.",
      om: "Wabaan bokokee nama ciniintun dhufa. Qaama ho'isa, qorra guddaa fi bowwoo fida. Agoobara hoondhoo jalatti rafuun bokokee ittisa.",
      am: "ወባ በትሊኝ ንክሻ ይተላለፋል። ከፍተኛ ትኩሳት፣ ቅዝቃዜና ራስ ምታት ያመጣል። በአልጋ መረብ መጠቀም ይከላከላል።"
    },
    causes: {
      en: "Caused by single-celled Plasmodium parasites (Plasmodium falciparum and Plasmodium vivax). Transmitted when an infected Anopheles mosquito feeds on human blood.",
      om: "Parasaayitii Plasmodium jedhamuun dhufa. Yeroo bokokeen infekshinii qabdu dhiiga namaa xuuxu daddarbaa.",
      am: "ፕላስሞዲየም በተባሉ ጥገኛ ህዋሳት የሚመጣ ሲሆን የቲክኝ ንክሻ ያስተላልፈዋል።"
    },
    riskFactors: {
      en: "Living in or traveling to tropical and lowland areas in Ethiopia (e.g., Rift Valley, western lowlands), lack of bed net usage, stagnant water near homes.",
      om: "Naannoo ho'aatti jiraachuu, agoobara fayyadamuu dhiisuu, bishaan ciisaa naannoo manaa.",
      am: "በቆላማ አካባቢዎች መኖር፣ የአልጋ መረብ አለመጠቀም፣ የተከማቸ ውኃ በቤት አቅራቢያ መኖር።"
    },
    symptoms: {
      en: "High fever, severe chills with shivering, profuse sweating, headache, fatigue, muscle aches, nausea, and vomiting.",
      om: "Ho'a qaamaa ol'aanaa, qorra guddaa, dafquu, bowwoo mataa, dadhabina qaamaa fi ol-deebisuu.",
      am: "ከፍተኛ ትኩሳት፣ ብርድ ብርድ ማለት፣ ማብብ፣ ራስ ምታት፣ ድካም እና ማስታወክ።"
    },
    transmission: {
      en: "Bite of infected female Anopheles mosquito. Does not spread directly from person to person through casual contact.",
      om: "Ciniinnaa bokokee Anopheles wahiitiin daddarba. Namaa gar namaatti tuttuqaan koollee daddarbuu miti.",
      am: "የሴት አኖፊሊስ ትንኝ ንክሻ። በቀጥታ ከሰው ወደ ሰው በአካል ንክኪ አይተላለፍም።"
    },
    diagnosis: {
      en: "Rapid Diagnostic Test (RDT) using a finger-prick blood sample, or microscopic examination of thick and thin blood smears.",
      om: "Qorannoo ariifachiisaa dhiigaa (RDT) ykn Maayikroskooppiidhaan dhiiga qorachuun mirkanaa'a.",
      am: "በፈጣን የደም ምርመራ (RDT) ወይም በማይክሮስኮፕ የደም ጠብታ ምርመራ ይታወቃል።"
    },
    treatmentOverview: {
      en: "Artemisinin-based Combination Therapy (ACT) such as Coartem. Early prescription by a health professional prevents severe complications.",
      om: "Qoricha Coartem (ACT) jedhamu ogeessa fayyaan ajajamuun dafee yaalama.",
      am: "በአርቴሚሲኒን ላይ የተመሰረቱ መድኃኒቶች (ኮአርተም) በጤና ባለሙያ ታዝዘው ይሰጣሉ።"
    },
    prevention: {
      en: "1. Sleep inside Long-Lasting Insecticidal Nets (LLINs) every night. 2. Drain stagnant water around residential areas. 3. Spray indoor surfaces with insecticides.",
      om: "1. Halkaan hunda agoobara jalatti rafaa. 2. Bishaan ciisaa naannoo manaa dhangalaasaa. 3. Kemikaala bokokee kan manaa farsaa.",
      am: "1. በየሌሊቱ በአልጋ መረብ ውስጥ መተኛት። 2. በቤት አቅራቢያ ያለውን የቆመ ውኃ ማፍሰስ። 3. የቤት ውስጥ ፀረ-ትንኝ ኬሚካል መርጨት።"
    },
    complications: {
      en: "Cerebral malaria (brain swelling/coma), severe anemia, organ failure, jaundice, and low blood sugar if untreated.",
      om: "Wabaa sammuu, hir'ina dhiigaa cimaa, hojii irraa dhaabbachuu qaama keessoo fi du'a.",
      am: "የአእምሮ ወባ፣ ከፍተኛ የደም ማነስ፣ የውስጥ አካላት ስራ ማቆም እና ህይወት ማጣት።"
    },
    emergencySigns: {
      en: "Inability to drink or retain fluids, confusion, unconsciousness, convulsions, jaundice (yellow eyes), severe breathing difficulty.",
      om: "Bishaan dhuguu dadhabuu, wallaaluu, qaamni socho'uu dadhabuu, iji keelloo ta'uu, hargansuu dadhabuu.",
      am: "ውኃ መዋጥ አለመቻል፣ ግራ መጋባት፣ ራሱን መሳት፣ ማንቀጥቀጥ፣ የዓይን ቢጫ መሆን፣ የመተንፈስ ችግር።"
    },
    mythsVsFacts: [
      {
        myth: { en: "Eating mangoes or maize causes malaria.", om: "Manguu ykn Boqqoolloo nyaachuun wabaa fida.", am: "ማንጎ ወይም በቆሎ መበላት ወባ ያመጣል።" },
        fact: { en: "Fact: Malaria is exclusively caused by parasites transmitted through Anopheles mosquito bites.", om: "Dhugaa: Wabaan bokokee Anopheles parasite daddarsituun qofa dhufa.", am: "እውነታ፡ ወባ የሚመጣው በትንኝ ንክሻ በሚተላለፍ ጥገኛ ህዋስ ብቻ ነው።" }
      }
    ],
    faqs: [
      {
        question: { en: "Can malaria return after treatment?", om: "Wabaan yaala booda deebi'uu danda'aa?", am: "ወባ ከተካከመ በኋላ ተመልሶ ሊመጣ ይችላል?" },
        answer: { en: "Yes, if bitten again by an infected mosquito, or if certain dormant species (like Plasmodium vivax) relapse in the liver.", om: "Eeyyee, deebi'ee bokokeen yoo ciniiname ykn parasaayitiin chiisaa tiruu keessa yoo ka'e.", am: "አዎ፣ ድጋሚ በበከለች ትንኝ ከተነከሱ ወይም የትጉ ጥገኛ እንደገና ከተቀሰቀሰ።" }
      }
    ],
    videoUrl: "https://www.youtube.com/embed/5U10rJv5z18",
    animationSlug: "malaria-cycle",
    medicalReviewer: "Dr. Abera Tolossa, MD (Infectious Diseases Specialist, EPHI)",
    lastReviewed: "August 2026",
    sources: ["WHO Malaria Guidelines 2026", "Ethiopian Federal Ministry of Health Malaria Protocol"]
  },
  {
    id: "dis-2",
    slug: "tuberculosis",
    categorySlug: "infectious-diseases",
    bodySystem: "lungs",
    severity: "high",
    isFeatured: true,
    views: 11800,
    title: {
      en: "Tuberculosis (TB)",
      om: "Somba (Tuberculosis - TB)",
      am: "ሳንባ ነቀርሳ (TB)"
    },
    summary: {
      en: "Tuberculosis (TB) is a serious bacterial infection caused by Mycobacterium tuberculosis that primarily attacks the lungs.",
      om: "TBn dhibee sombaa irra caalaa kan vaayiraasii/baakteeriyaa Mycobacterium tuberculosis jedhamuun dhufudha.",
      am: "ቲቢ በማይኮባክቴሪየም ቲዩበርክሎሲስ ባክቴሪያ የሚመጣና በዋናነት ሳንባን የሚያጠቃ አደገኛ በሽታ ነው።"
    },
    simpleDescription: {
      en: "TB is a lung infection causing a cough that lasts more than 2 weeks, night sweats, and weight loss. It is cured with free antibiotics provided at Ethiopian health centers.",
      om: "TBn infekshinii sombaa kan qufa'aa torban 2 ol turu, dafqii halkanii fi hir'ina ulfaatinaa fidu. Kellaa fayyaa keessatti bilisaan yaalama.",
      am: "ቲቢ ከ2 ሳምንት በላይ የሚቆይ ሳል፣ የሌሊት ላብ እና የክብደት መቀነስ የሚያመጣ የሳንባ በሽታ ነው። በጤና ጣቢያዎች በነፃ ይታከማል።"
    },
    causes: {
      en: "Mycobacterium tuberculosis bacteria spread through airborne droplets when a person with active lung TB coughs, sneezes, or speaks.",
      om: "Baakteeriyaa sombaa kan yeroo namni TB qabu qufa'u ykn haxiffatu qilleensaan daddarbu.",
      am: "በሳንባ ቲቢ የተያዘ ሰው ሲስል ወይም ሲያነጥስ አየር ላይ በሚበተኑ የፈሳሽ ጠብታዎች ይተላለፋል።"
    },
    riskFactors: {
      en: "Close contact with active TB cases, overcrowded/poorly ventilated rooms, HIV infection, malnutrition, smoking.",
      om: "Nama TB qabu wajjin jiraachuu, qilleensa ga'aa dhabuu, vaayiraasii HIV qabaachuu, hanqina nyaataa.",
      am: "ከቲቢ ታካሚ ጋር ቅርብ ንክኪ፣ አየር የሌለው ጠባብ ክፍል፣ ኤችአይቪ፣ የምግብ እጥረት።"
    },
    symptoms: {
      en: "Persistent cough lasting >2 weeks, coughing up blood or mucus, chest pain, night sweats, unexplained weight loss, fever.",
      om: "Qufa'aa torban 2 ol turu, dhiiga qufa'uu, dhukkubbii qomaa, dafqii halkanii, ulfaatina gadi bu'uu.",
      am: "ከ2 ሳምንት በላይ የቆየ ሳል፣ ደም የተቀላቀለበት ሳል፣ የደረት ህመም፣ የሌሊት ላብ፣ ክብደት መቀነስ።"
    },
    diagnosis: {
      en: "Sputum smear microscopy, GeneXpert MTB/RIF rapid molecular test, and chest X-ray.",
      om: "Qorannoo akhata sombaa (GeneXpert) fi raajiidhaan (X-ray) mirkanaa'a.",
      am: "የአክታ ምርመራ (GeneXpert) እና የደረት ኤክስሬይ።"
    },
    treatmentOverview: {
      en: "Strict 6-month regimen of directly observed antibiotics (DOTS). Stopping medicine early leads to drug-resistant TB.",
      om: "Yaala qoricha TB ji'a 6 walitti aansuun fudhatuu. Qoricha kutuun dhibee jabaa fida.",
      am: "ለ6 ወራት የሚወሰድ የቲቢ መድኃኒት (DOTS)። መድኃኒቱን ያላግባብ ማቋረጥ መድኃኒት ተላማጅ ቲቢ ያመጣል።"
    },
    prevention: {
      en: "BCG vaccination for infants, opening windows for sunlight and airflow, wearing masks around active TB patients.",
      om: "Talaallii BCG daa'immanii, foddaa banuun qilleensa galchuu, uffata afaan uffachuu.",
      am: "ህፃናትን በBCG መከተብ፣ መስኮቶችን በመክፈት ንጹህ አየር ማብዛት።"
    },
    complications: {
      en: "Permanent lung damage, spinal pain (Pott disease), meningitis, multidrug-resistant TB (MDR-TB).",
      om: "Balaawwan sombaa, dhukkubbii dugdaa, duraa du'a fi MDR-TB.",
      am: "የቋሚ ሳንባ ጉዳት፣ የመገጣጠሚያ ህመም፣ መድኃኒት የተላመደ ቲቢ።"
    },
    emergencySigns: {
      en: "Severe coughing of large amounts of blood, severe shortness of breath, high persistent fever with confusion.",
      om: "Dhiiga baay'ee qufa'uu, hargansuu dadhabuu, ho'a qaamaa ol'aanaa wallaalaa wajjin.",
      am: "ከፍተኛ ደም ማስታወክ፣ የመተንፈስ እጥረት፣ ከፍተኛ ትኩሳት።"
    },
    mythsVsFacts: [
      {
        myth: { en: "TB is inherited or a family curse.", om: "TBn dhaala maatii ykn abaarsa maatiiti.", am: "ቲቢ የቤተሰብ እርግማን ወይም የዘር በሽታ ነው።" },
        fact: { en: "Fact: TB is a curable bacterial infection spread through air droplets.", om: "Dhugaa: TBn dhibee baakteeriyaatiin kan daddarbu fi yaalamee fayyudha.", am: "እውነታ፡ ቲቢ ባክቴሪያ በሚያመጣው ኢንፌክሽን የሚተላለፍና የሚድን በሽታ ነው።" }
      }
    ],
    faqs: [
      {
        question: { en: "Is TB treatment free in Ethiopia?", om: "Yaalii TB Itoophiyaa keessatti bilisaa?", am: "የቲቢ ሕክምና በኢትዮጵያ ነፃ ነው?" },
        answer: { en: "Yes, TB diagnostic testing and medications are provided free at government health institutions.", om: "Eeyyee, qorannoon fi qorichoonni TB kellaa fayyaa mootummaa keessatti bilisaan kennamu.", am: "አዎ፣ የቲቢ ምርመራና መድኃኒት በመንግሥት የጤና ተቋማት በነፃ ይሰጣል።" }
      }
    ],
    medicalReviewer: "Dr. Tigist Worku, MD (Pulmonologist, Tikur Anbessa Hospital)",
    lastReviewed: "August 2026",
    sources: ["Ethiopian National TB Guidelines", "WHO Global Tuberculosis Report"]
  },
  {
    id: "dis-3",
    slug: "diabetes-mellitus",
    categorySlug: "non-communicable",
    bodySystem: "digestive",
    severity: "moderate",
    isFeatured: true,
    views: 16500,
    title: {
      en: "Diabetes Mellitus",
      om: "Sukkaara (Diabetes Mellitus)",
      am: "ስኳር በሽታ (Diabetes)"
    },
    summary: {
      en: "Diabetes is a chronic metabolic condition where the body cannot properly produce or use insulin, leading to elevated blood glucose levels.",
      om: "Dhibeen sukkaaraa dhibee turu kan qaamni insuliinii ga'aa oomishuu ykn fayyadamuu dadhabuun sukkaarri dhiiga keessaa ol ka'udha.",
      am: "ስኳር በሽታ ሰውነት ኢንሱሊን ማመረት ወይም መጠቀም በመጣቱ በደም ውስጥ የስኳር መጠን የሚጨምርበት የረጅም ጊዜ ህመም ነው።"
    },
    simpleDescription: {
      en: "Diabetes means sugar builds up in your blood instead of being used for energy. Common signs include feeling very thirsty, urinating often, and feeling tired.",
      om: "Dhibee sukkaaraa jechuun sukkaarri dhiiga keessatti kuufama. Mallattoon beekamaan bishaan baay'ee dheebotuu, murna baay'isuu fi dadhabina.",
      am: "ስኳር በሽታ በደም ውስጥ የስኳር መጠን መከማቸት ነው። ምልክቶቹ በጣም መጠማት፣ በብዛት መሽናት እና ድካም ናቸው።"
    },
    causes: {
      en: "Type 1: Autoimmune destruction of pancreatic beta cells. Type 2: Insulin resistance linked to genetics, physical inactivity, and obesity.",
      om: "Gosoota 1: Qaamni seelii insuliinii badiisu. Gosoota 2: Hanqina sochiilee qaamaa fi ulfaatina ol'aanaa.",
      am: "ዓይነት 1፡ የሰውነት በሽታ መከላከል ስህተት። ዓይነት 2፡ የአኗኗር ዘይቤ፣ የእንቅስቃሴ እጥረት እና ከመጠን በላይ ክብደት።"
    },
    riskFactors: {
      en: "Family history, physical inactivity, unhealthy diet high in refined sugars, obesity, age >35.",
      om: "Hiddi maatii, sochiilee qaamaa dhiisuu, nyaata sukkaara baay'ee qabu nyaachuu.",
      am: "የቤተሰብ ታሪክ፣ የአካል እንቅስቃሴ አለማድረግ፣ ያልተመጣጠነ ምግብ፣ ከመጠን ያለፈ ክብደት።"
    },
    symptoms: {
      en: "Excessive thirst (polydipsia), frequent urination (polyuria), extreme hunger, weight loss, blurred vision, slow-healing wounds.",
      om: "Bishaan baay'ee dheebotuu, fincaan baay'isuu, beela jabaa, arguun dadhabuu, madaani dafee fayyuu dhabuu.",
      am: "ከፍተኛ ጥማት፣ ተደጋጋሚ ሽንት፣ ከፍተኛ ርሀብ፣ እይታ መደብዘዝ፣ ቁስልቶ በፍጥነት አለመዳን።"
    },
    diagnosis: {
      en: "Fasting Blood Glucose ≥ 126 mg/dL, Random Blood Glucose ≥ 200 mg/dL, or HbA1c ≥ 6.5%.",
      om: "Qorannoo dhiiga sukkaaraa beelaan (Fasting Blood Sugar) ykn HbA1c maayikroskooppiin mirkanaa'a.",
      am: "የፆም ደም ስኳር ምርመራ (Fasting Glucose) ወይም HbA1c ምርመራ።"
    },
    treatmentOverview: {
      en: "Type 1 requires daily insulin injections. Type 2 managed through metformin pills, balanced diet, exercise, and glucose monitoring.",
      om: "Insuliinii waraannachuu ykn qoricha metformaasinii ajajamuun to'atama.",
      am: "በኢንሱሊን መርፌ ወይም በስኳር ማወራረጃ መድኃኒቶች (Metformin)፣ በተመጣጠነ ምግብ እና እንቅስቃሴ ይቆጣጠራል።"
    },
    prevention: {
      en: "Maintain a healthy weight, engage in 30 mins of daily walking, limit sweet sodas and refined grains, eat fiber-rich teff and vegetables.",
      om: "Ulfaatina madaalawaa eeggachuu, guyyaatti daqiiqaa 30 deemu, nyaata misira fi gomen nyaachuu.",
      am: "ክብደትን መቆጣጠር፣ በቀን 30 ደቂቃ በእግር መጓዝ፣ የጤፍና የአትክልት አመጋገብ ማብዛት።"
    },
    complications: {
      en: "Diabetic retinopathy (blindness), kidney failure, nerve damage (neuropathy), foot ulcers requiring amputation, heart attack.",
      om: "Jaamuu ijaa, hojii irraa dhaabbachuu kalee, miila madaa'uu fi dhibee onnee.",
      am: "የዓይን ማወር፣ የኩላሊት መስራት ማቆም፣ የእግር ቁስል እና የልብ ህመም።"
    },
    emergencySigns: {
      en: "Diabetic Ketoacidosis (DKA): fruity breath smell, extreme confusion, vomiting, deep rapid breathing, loss of consciousness.",
      om: "Hafuurri urgaa frootii qabaachuu, wallaaluu, sammuun baduu, kufuudhaan qabamuu.",
      am: "የአፍ ሽታ መቀየር (DKA)፣ ከፍተኛ ግራ መጋባት፣ ማስታወክ፣ ራስን መሳት።"
    },
    mythsVsFacts: [
      {
        myth: { en: "Eating too much teff injera directly causes diabetes.", om: "Injeraa taffii baay'ee nyaachuun sukkaara fida.", am: "ብዙ እንጀራ መበላት በቀጥታ ስኳር በሽታ ያመጣል።" },
        fact: { en: "Fact: Whole-grain teff is high in fiber and complex carbohydrates, making it healthier than refined white flour.", om: "Dhugaa: Taffiin fayyaadha; garuu hammamtaan madaalawaa ta'uu qaba.", am: "እውነታ፡ ጤፍ በፋይበር የበለፀገ በመሆኑ ከነጭ ዱቄት የተሻለ ጤናማ ነው።" }
      }
    ],
    faqs: [
      {
        question: { en: "Can diabetes be cured completely?", om: "Dhibeen sukkaaraa guutumaan guutuutti fayyaa?", am: "ስኳር በሽታ ሙሉ በሙሉ ይድናል?" },
        answer: { en: "Type 2 diabetes can go into remission with substantial lifestyle and diet changes, though continuous monitoring is required.", om: "Sochii qaamaa fi nyaataan to'achuun ni danda'ama.", am: "በአኗኗር ዘይቤና በአመጋገብ ለውጥ መቆጣጠር ይቻላል።" }
      }
    ],
    animationSlug: "insulin-diabetes",
    medicalReviewer: "Dr. Yared Kassa, MD (Endocrinologist)",
    lastReviewed: "August 2026",
    sources: ["International Diabetes Federation (IDF) 2026", "MOH Ethiopia Non-Communicable Diseases Strategy"]
  },
  {
    id: "dis-4",
    slug: "hypertension",
    categorySlug: "non-communicable",
    bodySystem: "heart",
    severity: "high",
    isFeatured: true,
    views: 18900,
    title: {
      en: "Hypertension (High Blood Pressure)",
      om: "Dhibee Dhiibbaa Dhiigaa Ol'aanaa",
      am: "የደም ግፊት በሽታ (Hypertension)"
    },
    summary: {
      en: "Hypertension is a 'silent killer' where long-term force of blood against arterial walls is consistently too high, leading to heart disease and stroke.",
      om: "Dhiibbaan dhiigaa ol'aanaan dhibee shiraa kan dhiibbaan dhiigaa ujummoo dhiigaa keessatti ol ka'ee turudha.",
      am: "የደም ግፊት በደም ስሮች ላይ የሚኖረው የደም ግፊት መጠን በቋሚነት ከፍተኛ የሚሆንበት እና ለልብ ህመም የሚያጋልጥ በሽታ ነው።"
    },
    simpleDescription: {
      en: "High blood pressure means your heart is working too hard to pump blood. Often has no symptoms, so checking your blood pressure regularly is essential.",
      om: "Dhiibbaa dhiigaa jechuun onneen keessan dhiiga raabsuuf humna ol'aanaa fayyadama. Mallattoo malee ajjeesa, yeroo hunda qorachiisaa.",
      am: "የደም ግፊት ማለት ልብዎን ደም ለመግፋት በጣም እየጨነቀ ነው ማለት ነው። ብዙ ጊዜ ምልክት ስለሌለው መደበኛ ምርመራ ያስፈልጋል።"
    },
    causes: {
      en: "Primary hypertension develops gradually over years due to genetics, high salt intake, lack of exercise, and stress.",
      om: "Ashaboo baay'isuu, dhiphina sammuu, sochii qaamaa dhiisuu fi hiddi maatii.",
      am: "የጨው አጠቃቀም ማብዛት፣ የአካል እንቅስቃሴ አለማድረግ፣ ጭንቀት እና የዘር ማህደር።"
    },
    riskFactors: {
      en: "High dietary sodium (salt), tobacco use, excess alcohol, obesity, lack of exercise, age >45.",
      om: "Ashaboo nyaataa baay'isuu, tamboo xuuxuu, dhugaatii alkoolii, ulfaatina qaamaa.",
      am: "ጨው ማብዛት፣ ቼክ ሲጋራ ማጨስ፣ አልኮል ማብዛት፣ የክብደት መጨመር።"
    },
    symptoms: {
      en: "Often asymptomatic! Advanced symptoms: morning occipital headaches, shortness of breath, nosebleeds, dizziness, chest pressure.",
      om: "Irra caalaa mallattoo malee turas; mataa bowwoo ganamaa, hargansuu, funyaan dhiigaa.",
      am: "አብዛኛውን ጊዜ ምልክት አይታይም! የቆየ ከሆነ የጠዋት ራስ ምታት፣ ማ মাথা ዞር፣ የደረት ጫና።"
    },
    diagnosis: {
      en: "Repeated blood pressure readings ≥ 140/90 mmHg taken on separate occasions using an inflatable cuff.",
      om: "Saffisa dhiibbaa dhiigaa 140/90 mmHg ol ta'uu yeroo garaa garaa safaramuun mirkanaa'a.",
      am: "የደም ግፊት መለኪያ 140/90 mmHg እና ከዚያ በላይ መሆን።"
    },
    treatmentOverview: {
      en: "Antihypertensive medications (e.g. Amlodipine, Enalapril), salt restriction (<5g/day), aerobic exercise.",
      om: "Qoricha dhiibbaa dhiigaa to'atu (Amlodipine) fudhachuu fi ashaboo hir'isuu.",
      am: "የደም ግፊት ማወራረጃ መድኃኒቶች (Amlodipine)፣ ጨው መቀነስ እና አካል እንቅስቃሴ።"
    },
    prevention: {
      en: "Reduce salt in cooking, avoid adding salt at table, walk daily, eat fresh fruits and vegetables, avoid smoking.",
      om: "Ashaboo nyaataa hir'isuu, guyyaatti deemuu, kuduraa fi fuduraa nyaachuu.",
      am: "የምግብ ጨው መቀነስ፣ በየቀኑ በእግር መጓዝ፣ አትክልትና ፍራፍሬ ማብዛት።"
    },
    complications: {
      en: "Stroke (brain damage), heart attack, heart failure, chronic kidney failure, vision loss.",
      om: "Stroke (dhibee sammuu), waraansa onnee, miidhaa kalee fi jaamuu ijaa.",
      am: "ስትሮክ (የአእምሮ ደም ስር መፈንዳት)፣ የልብ ድካም፣ የኩላሊት ህመም።"
    },
    emergencySigns: {
      en: "Hypertensive Crisis (BP > 180/120 mmHg): severe chest pain, sudden numbness/paralysis on one side of body, difficulty speaking, severe blurry vision.",
      om: "Dhukkubbii qomaa cimaa, qaamni gar tokkoon socho'uu dadhabuu, dubbachuu dadhabuu.",
      am: "ከፍተኛ የደረት ህመም፣ የሰውነት በአንድ በኩል ድንገት መስራት ማቆም፣ የመናገር ችግር።"
    },
    mythsVsFacts: [
      {
        myth: { en: "If I don't have a headache, my blood pressure is fine.", om: "Mataan na hin dhukkubu taanaan dhiibbaa dhiigaa hin qabu.", am: "ራስ ምታት ከሌለኝ የደም ግፊት የለብኝም።" },
        fact: { en: "Fact: Hypertension is called the 'silent killer' because most people have no symptoms until serious damage occurs.", om: "Dhugaa: Dhiibbaan dhiigaa mallattoo malee qaama miidha.", am: "እውነታ፡ የደም ግፊት ብዙ ጊዜ ምንም ምልክት ሳያሳይ አካል ይጎዳል።" }
      }
    ],
    faqs: [
      {
        question: { en: "Can I stop blood pressure pills when I feel good?", om: "Yoo natti foyya'e qoricha dhaabuu danda'aa?", am: "ደህና ሲሰማኝ የደም ግፊት መድኃኒት ማቆም እችላለሁ?" },
        answer: { en: "No! Never stop blood pressure medication without consulting your doctor.", om: "Miti! Doktera keessan malee qoricha hin dhaabinaa.", am: "አይ! ያለ ሐኪም ትዕዛዝ መድኃኒቱን በፍጹም አያቁሙ።" }
      }
    ],
    animationSlug: "blood-pressure-vessels",
    medicalReviewer: "Dr. Dawit G/Mariam, MD (Cardiologist, St. Paul's Hospital)",
    lastReviewed: "August 2026",
    sources: ["WHO Cardiovascular Disease Guidelines", "Ethiopian Heart Association Clinical Guidance"]
  },
  {
    id: "dis-5",
    slug: "cholera",
    categorySlug: "infectious-diseases",
    bodySystem: "digestive",
    severity: "critical",
    isFeatured: true,
    views: 9400,
    title: {
      en: "Cholera",
      om: "Koleeraa (Cholera)",
      am: "ኮሌራ (Cholera)"
    },
    summary: {
      en: "Cholera is an acute bacterial diarrheal infection caused by ingestion of food or water contaminated with Vibrio cholerae.",
      om: "Koleeraan dhibee albati baay'isee nama gogaa fi bishaan xuraa'aa nyaachuun kan daddarbudha.",
      am: "ኮሌራ በቪብሪዮ ኮሌሬ ባክቴሪያ በተበከለ ውኃ ወይም ምግብ አማካኝነት የሚተላለፍ አጣዳፊ የኮሌራ ህመም ነው።"
    },
    simpleDescription: {
      en: "Cholera causes sudden severe watery diarrhea (like rice water) and vomiting. It rapidly dehydrates the body and requires immediate ORS fluid replacement.",
      om: "Koleeraan albati bishaan fakkaatu fi hoqqisa fida. Bishaan qaamaa dafee fixas daftanii ORS dhugaati.",
      am: "ኮሌራ አጣዳፊ ፈሳሽ ተቅማጥ እና ማስታወክ ያመጣል። ፈጣን የሰውነት ፈሳሽ ማጣት ስለሚያስከትል ወዲያውኑ የORS ፈሳሽ መወሰድ አለበት።"
    },
    causes: {
      en: "Vibrio cholerae bacterium swallowed through drinking unsafe water or eating food handled with unwashed hands.",
      om: "Baakteeriyaa Vibrio cholerae bishaan qulqulluu hin taane dhuguun dhufa.",
      am: "በቪብሪዮ ኮሌሬ ባክቴሪያ የተበከለ ውኃ ወይም ምግብ በመመገብ ይከሰታል።"
    },
    riskFactors: {
      en: "Poor sanitation, lack of clean piped drinking water, eating uncooked food in outbreak zones.",
      om: "Qulqullina dhabuu, bishaan dhugaatii qulqulluu dhabuu, nyaata yaala hin qabne nyaachuu.",
      am: "የንፅህና ጉድለት፣ ንፁህ የመጠጥ ውኃ አለማግኘት።"
    },
    symptoms: {
      en: "Profuse painless 'rice-water' stool, severe vomiting, rapid leg cramps, sunken eyes, dry mouth, rapid heart rate.",
      om: "Albati bishaan dabiyye fakkaatu, hoqqisa, ijji boolla galuu, gogaan qooruu.",
      am: "ውኃ መሰል ተቅማጥ፣ ማስታወክ፣ የእግር ቁስለት፣ የዓይን መግባት፣ የአፍ መድረቅ።"
    },
    diagnosis: {
      en: "Stool sample culture or rapid dipstick test during cholera outbreaks.",
      om: "Qorannoo albatitiin kellaa fayyaatti mirkanaa me.",
      am: "የሰገራ ምርመራ ወይም በፈጣን የዲፕስቲክ ምርመራ።"
    },
    treatmentOverview: {
      en: "IMMEDIATE rehydration with Oral Rehydration Salts (ORS) solution and IV fluids for severe cases. Antibiotics shorten duration.",
      om: "Daftanii bishaan ORS dhuguu fi hospitaalatti yaala dhiigaa/bishaan fudhachuu.",
      am: "ወዲያውኑ የORS ፈሳሽ መውሰድ እና በፅኑ ህመም ጊዜ የደም ስር ፈሳሽ (IV) መውሰድ።"
    },
    prevention: {
      en: "1. Drink boiled or chlorinated water. 2. Wash hands with soap before eating and after toilet. 3. Eat thoroughly cooked hot food.",
      om: "1. Bishaan danfe dhuga. 2. Harka saamuunaan dhi'a. 3. Nyaata ho'aa nyaadhaa.",
      am: "1. የፈላ ወይም በክሎሪን የተጣራ ውኃ መጠጣት። 2. እጅን በሳሙና መታጠብ። 3. የበሰለ ምግብ መመገብ።"
    },
    complications: {
      en: "Severe hypovolemic shock, acute kidney injury, severe electrolyte imbalance, coma, death within hours if untreated.",
      om: "Hir'ina bishaan qaamaa cimaa, kaleen hojii dhaabuu fi du'a dafee dhufu.",
      am: "ከፍተኛ የፈሳሽ ማነስ ድንጋጤ፣ የኩላሊት መስራት ማቆም እና ሞት።"
    },
    emergencySigns: {
      en: "Severe lethargy/unconsciousness, inability to drink, skin pinch stays tented, complete lack of urine output.",
      om: "Muraa baay'isuu dadhabuu, wallaaluu, gogaan harkifamu dafee deebi'uu dhabuu.",
      am: "ራስን መሳት፣ ውኃ መዋጥ አለመቻል፣ የቆዳ የመለጠጥ ኃይል ማጣት።"
    },
    mythsVsFacts: [
      {
        myth: { en: "Cholera is transmitted through bad air.", om: "Koleeraan qilleensa xuraa'aan daddarba.", am: "ኮሌራ በተበከለ አየር ይተላለፋል።" },
        fact: { en: "Fact: Cholera is strictly waterborne and foodborne; it spreads via fecal contamination of water/food.", om: "Dhugaa: Koleeraan bishaan fi nyaata xuraa'aan qofa daddarba.", am: "እውነታ፡ ኮሌራ በውኃና በጥሬ ምግብ ይተላለፋል።" }
      }
    ],
    faqs: [
      {
        question: { en: "How quickly should someone with cholera get ORS?", om: "ORS hammam ariitiidhaan kennamu qaba?", am: "የኮሌራ ህመምተኛ ORS በምን ያህል ፍጥነት ማግኘት አለበት?" },
        answer: { en: "Immediately! Starting ORS at home before reaching the clinic saves lives.", om: "Daftanii manatti jalqabaa!", am: "ወዲያውኑ! ወደ ጤና ጣቢያ ከመሄድ በፊት በቤት ውስጥ መጀመር ህይወት ያድናል።" }
      }
    ],
    medicalReviewer: "Dr. Ephrem Alemayehu, MD (EPHI Emergency Response Leader)",
    lastReviewed: "August 2026",
    sources: ["WHO Cholera Outbreak Guidelines", "Ethiopian Public Health Institute Alert"]
  },
  {
    id: "dis-6",
    slug: "hiv-aids",
    categorySlug: "infectious-diseases",
    bodySystem: "blood",
    severity: "high",
    isFeatured: true,
    views: 13100,
    title: {
      en: "HIV / AIDS",
      om: "HIV / AIDS",
      am: "ኤችአይቪ / ኤድስ (HIV/AIDS)"
    },
    summary: {
      en: "Human Immunodeficiency Virus (HIV) targets CD4 immune cells. Antiretroviral Therapy (ART) allows people with HIV to live long, healthy lives.",
      om: "Vaayiraasiin HIV seelii ittisa qaamaa CD4 miidha. Qorichi ART HIV to'achuun jireenya dheeraa fi fayyaa kenna.",
      am: "ኤችአይቪ የበሽታ መከላከል ህዋሳትን (CD4) የሚያጠቃ ቫይረስ ነው። ኤአርቲ (ART) መድኃኒት መውሰድ ጤናማና ረጅም ህይወት ለመኖር ያስችላል።"
    },
    simpleDescription: {
      en: "HIV weakens the body's protection against illnesses. With daily ART treatment, HIV is managed effectively, preventing AIDS and allowing safe family life.",
      om: "HIVn ittisa qaamaa ni hir'isa. Qoricha ART guyyaa guyyaan fudhachuun HIV to'achuufi maatii nagaa horachuun ni danda'ama.",
      am: "ኤችአይቪ የበሽታ መከላከል አቅምን ያዳክማል። በየቀኑ ART መድኃኒት መውሰድ ኤድስን ይከላከላል።"
    },
    causes: {
      en: "Transmission of bodily fluids (blood, semen, vaginal fluids, breast milk) containing HIV.",
      om: "Dhangala'aa qaamaa (dhiiga, mbishaan kormaa, aannan harmaa) daddarbuun.",
      am: "በኤችአይቪ የተበከሉ የሰውነት ፈሳሾች (ደም፣ ዘር፣ የእናት ወተት)።"
    },
    riskFactors: {
      en: "Unprotected sexual intercourse, sharing unsterilized needles or sharp instruments, mother-to-child transmission during birth/breastfeeding.",
      om: "Quunnamtii saalaa konduumii malee, lilmoo qoodachuu, haadha irraa gara daa'imaatti.",
      am: "ያለ ኮንዶም ግንኙነት ማድረግ፣ የጋራ መርፌ መጠቀም፣ ከእናት ወደ ልጅ በሚወለድበት/በጡት ማጥባት ጊዜ።"
    },
    symptoms: {
      en: "Early: flu-like fever, swollen lymph nodes. Advanced (AIDS): prolonged fever, chronic diarrhea, severe weight loss, opportunistic infections (TB, fungal pneumonia).",
      om: "Jalqaba: hoo'a, dhiita'uu morma. Booda: TB, albati turu, ulfaatina gadi bu'uu.",
      am: "መጀመሪያ፡ የጉንፋን ምልክት። ቆየት ብሎ፡ የቆየ ተቅማጥ፣ ከፍተኛ ክብደት መቀነስ፣ ቲቢ።"
    },
    diagnosis: {
      en: "Rapid HIV antibody/antigen blood test available confidentially at all health centers.",
      om: "Qorannoo dhiigaa ariifachiisaa kellaa fayyaa hunda keessatti icciitiidhaan kennama.",
      am: "በምስጢር በተጠበቀ የደም ፈጣን ምርመራ በሁሉም ጤና ጣቢያዎች ይታወቃል።"
    },
    treatmentOverview: {
      en: "Daily Antiretroviral Therapy (ART) reduces viral load to undetectable levels (U=U: Undetectable = Untransmittable).",
      om: "Qoricha ART guyyaa guyyaan fudhachuun vaayiraasii gadi buisa.",
      am: "በየቀኑ ART መድኃኒት መውሰድ የቫይረሱን መጠን በመቀነስ በሽታው እንዳይተላለፍ ያደርጋል።"
    },
    prevention: {
      en: "1. Consistent condom use. 2. Pre-Exposure Prophylaxis (PrEP). 3. Prevention of Mother-to-Child Transmission (PMTCT). 4. Never share needles.",
      om: "1. Konduumii fayyadamuu. 2. PrEP fayyadamuu. 3. Kununsa haadholii ulfaa (PMTCT).",
      am: "1. ኮንዶም መጠቀም። 2. PrEP መጠቀም። 3. ከእናት ወደ ልጅ እንዳይተላለፍ መከላከል (PMTCT)።"
    },
    complications: {
      en: "Development of AIDS, severe opportunistic infections (Pneumocystis pneumonia, TB, Kaposi sarcoma).",
      om: "Gara AIDS'tti jijjiiramuu fi infekshinii biroo.",
      am: "ወደ ኤድስ መቀየር እና ሌሎች አደገኛ ኢንፌክሽኖች።"
    },
    emergencySigns: {
      en: "High persistent fever with severe headache, stiff neck, severe breathlessness, confusion.",
      om: "Ho'a qaamaa ol'aanaa, mormni jabaachuu, hargansuu dadhabuu.",
      am: "ከፍተኛ ትኩሳት፣ የአንገት መወጠር፣ ከፍተኛ የመተንፈስ ችግር።"
    },
    mythsVsFacts: [
      {
        myth: { en: "HIV can be spread through hugging, shaking hands, or sharing plates.", om: "HIVn hamammachuu, harka fuuchuu ykn saahina qoodachuun daddarba.", am: "ኤችአይቪ በመታቀፍ፣ ጨብጦ በመሰናበት ወይም አብሮ በመበላት ይተላለፋል።" },
        fact: { en: "Fact: HIV cannot spread through casual contact, saliva, sweat, or sharing utensils.", om: "Dhugaa: HIVn hafuura, gorora ykn harka fuuchuun hin daddarbu.", am: "እውነታ፡ ኤችአይቪ በተራ ንክኪ፣ በምራቅ ወይም በእጅ መጨባበጥ አይተላለፍም።" }
      }
    ],
    faqs: [
      {
        question: { en: "Can an HIV-positive mother give birth to an HIV-negative baby?", om: "Haadhotni HIV qaban daa'ima HIV hin qabne da'uu danda'ani?", am: "ኤችአይቪ ያለባት እናት ኤችአይቪ የሌለበት ልጅ መውለድ ትችላለች?" },
        answer: { en: "Yes! Taking ART during pregnancy and delivery protects the baby from infection.", om: "Eeyyee! ART fudhachuun daa'ima nagaa da'uun ni danda'ama.", am: "አዎ! በእርግዝና ወቅት ART መድኃኒት መውሰድ ህፃኑን ሙሉ በሙሉ ይከላከላል።" }
      }
    ],
    medicalReviewer: "Dr. Martha Solomon, MD (HIV/ART Specialist)",
    lastReviewed: "August 2026",
    sources: ["UNAIDS 95-95-95 Strategy", "MOH Ethiopia ART Guidelines"]
  },
  {
    id: "dis-7",
    slug: "breast-cancer",
    categorySlug: "cancers",
    bodySystem: "reproductive",
    severity: "high",
    isFeatured: true,
    views: 8700,
    title: {
      en: "Breast Cancer",
      om: "Kaansarii Harmaa (Breast Cancer)",
      am: "የጡት ካንሰር (Breast Cancer)"
    },
    summary: {
      en: "Breast cancer originates in breast tissue. Early detection through monthly self-examination significantly improves treatment survival rates.",
      om: "Kaansariin harmaa seelii harmaa keessatti ka'a. Odoo hin babal'atin of-qorachuun yaala milkaa'aa fida.",
      am: "የጡት ካንሰር በጡት ህዋሳት ውስጥ የሚነሳ ህመም ነው። በየወሩ በራስ ምርመራ በጊዜ ማወቅ ህይወትን ታደጋለች።"
    },
    simpleDescription: {
      en: "Breast cancer starts as an abnormal painless lump in the breast or armpit. Checking your breasts monthly helps catch changes early when treatment works best.",
      om: "Kaansariin harmaa malaa dhukkubbii hin qabne ta'ee harma keessatti jalqaba. Ji'aan of-qorachuun dafee yaalamuuf gargaara.",
      am: "የጡት ካንሰር በጡት ወይም በብብት ስር ህመም የሌለው እብጠት ሆኖ ይጀምራል። በየወሩ ራስን መመርመር በጊዜ ለማወቅ ይረዳል።"
    },
    causes: {
      en: "Genetic mutations in breast tissue cells. Hormonal, reproductive, and lifestyle factors influence risk.",
      om: "Mutheshinii seelii harmaa, amala saalaa fi jireenyaa.",
      am: "በጡት ህዋሳት ውስጥ የሚፈጠሩ የሴል ለውጦች እና የሆርሞን ተፅዕኖ።"
    },
    riskFactors: {
      en: "Female gender, age >40, family history (BRCA1/BRCA2 genes), alcohol, obesity, late menopause.",
      om: "Dubartii ta'uu, umrii 40 ol, seenaa maatii, alkoolii, ulfaatina qaamaa.",
      am: "ሴት መሆን፣ ዕድሜ ከ40 በላይ፣ የቤተሰብ ታሪክ፣ አልኮል እና የክብደት መጨመር።"
    },
    symptoms: {
      en: "Painless breast or armpit lump, change in breast shape/size, skin dimpling, nipple inversion, bloody nipple discharge.",
      om: "Malaa harma ykn bobaa keessaa, jijjiirama boocaa harmaa, dhangala'aa dhiigaa morma harmaa.",
      am: "በጡት ወይም ብብት ስር እብጠት፣ የጡት ቅርፅ መቀየር፣ የጡት ጫፍ ፈሳሽ ማውጣት።"
    },
    diagnosis: {
      en: "Clinical breast exam, Mammogram ultrasound, and core needle Biopsy for definitive pathological diagnosis.",
      om: "Maamogiraamiidhaan fi Baayopsiin (Biopsy) seelii qorachuun mirkanaa'a.",
      am: "የጡት ማሞግራም አልትራሳውንድ እና ባዮፕሲ (Biopsy) ምርመራ።"
    },
    treatmentOverview: {
      en: "Surgical lumpectomy/mastectomy, chemotherapy, radiation therapy, and hormonal medications (e.g. Tamoxifen).",
      om: "Baqaqsani yaaluu, qoricha kemoteeraapii (Chemotherapy) fi raadiyeeshinii.",
      am: "የቀዶ ጥገና፣ የኬሞቴራፒ እና የራዲዮቴራፒ ሕክምና።"
    },
    prevention: {
      en: "Perform monthly Breast Self-Examination (BSE) 7 days after period, maintain healthy weight, limit alcohol, attend screening.",
      om: "Ji'aan laguu booda harma ofii qorachuu, ulfaatina madaalawaa eeggachuu.",
      am: "ከወር አበባ በኋላ በየወሩ የጡት ራስ-ምርመራ ማድረግ፣ ጤናማ ክብደት መጠበቅ።"
    },
    complications: {
      en: "Metastatic spread to bones, liver, lungs, or brain if untreated.",
      om: "Gara lafee, tiruu, somba fi sammuutti babal'achuu.",
      am: "ወደ አጥንት፣ ጉበት፣ ሳንባ እና አእምሮ መሰራጨት።"
    },
    emergencySigns: {
      en: "Rapidly expanding ulcerated skin lesion over breast, severe bone pain, extreme jaundice.",
      om: "Madaa harmaa babal'atu, dhukkubbii lafee cimaa.",
      am: "በጡት ላይ የሚስፋፋ ቁስል፣ ከፍተኛ የአጥንት ህመም።"
    },
    mythsVsFacts: [
      {
        myth: { en: "Wearing underwire bras or using deodorants causes breast cancer.", om: "Kaansariin harmaa suutiyaan dhufa.", am: "የጡት ማስያዣ (ብራ) መጠቀም የጡት ካንሰር ያመጣል።" },
        fact: { en: "Fact: Scientific studies show no link between clothing, deodorants, and breast cancer.", om: "Dhugaa: Qorannoon sayinsii uffata wajjin hidhata hin qabu jedha.", am: "እውነታ፡ ሳይንሳዊ ምርምሮች ከልብስ ወይም ዲዮደራንት ጋር ግንኙነት እንደሌለው ያረጋግጣሉ።" }
      }
    ],
    faqs: [
      {
        question: { en: "Can men get breast cancer?", om: "Dhiirri kaansarii harmaa qabamuu danda'aa?", am: "ወንዶች በጡት ካንሰር ሊያዙ ይችላሉ?" },
        answer: { en: "Yes. While rare (1% of cases), men have breast tissue and can develop breast cancer.", om: "Eeyyee, dhiirris seelii harmaa waan qabuuf ni qabama.", am: "አዎ። ወንዶችም የጡት ህዋስ ስላላቸው አልፎ አልፎ ሊያዙ ይችላሉ።" }
      }
    ],
    medicalReviewer: "Dr. Selamawit Hailu, MD (Oncologist, St. Paul's Cancer Center)",
    lastReviewed: "August 2026",
    sources: ["WHO Cancer Fact Sheet", "Ethiopian National Cancer Control Plan"]
  },
  {
    id: "dis-8",
    slug: "depression",
    categorySlug: "mental-health",
    bodySystem: "brain",
    severity: "moderate",
    isFeatured: true,
    views: 10500,
    title: {
      en: "Depression (Major Depressive Disorder)",
      om: "Dhiphina Sammuu (Depression)",
      am: "ድብርት (Depression)"
    },
    summary: {
      en: "Depression is a common mental health condition causing persistent sadness, loss of interest in activities, and low energy impacting daily life.",
      om: "Dhiphinni sammuu dhibee gaddaa turuu, gammachuu dhabuu fi humna dhabuun jireenya guyyaa guyyaa miidhudha.",
      am: "ድብርት የማያቋርጥ የሀዘን ስሜት፣ የደስታ ማጣት እና የኃይል እጥረት የሚያስከትል የአእምሮ ጤና ህመም ነው።"
    },
    simpleDescription: {
      en: "Depression is not weakness or laziness. It is a treatable health condition that makes you feel hopeless or tired all the time. Therapy and counseling help recovery.",
      om: "Dhiphinni sammuu dadhabina miti. Dhibee yaalamee fayyu kan abdii kutannoo fi dadhabina fidudha. Gorsi sammuu ni gargaara.",
      am: "ድብርት የድካም ወይም የስንፍና ምልክት አይደለም። ሊታከም የሚችል የጤና ህመም ነው፤ የምክርና የሕክምና እርዳታ ይረዳል።"
    },
    causes: {
      en: "Complex interplay of brain chemistry (serotonin imbalance), trauma, severe chronic stress, severe loss, and genetic predisposition.",
      om: "Wal-simannaa sammuu, trauma, dhiphina jabaa fi seenaa maatii.",
      am: "የአእምሮ ኬሚካል መዛባት፣ የስነ-ልቦና ጉዳት፣ ከፍተኛ ጭንቀት እና የዘር ተፅዕኖ።"
    },
    riskFactors: {
      en: "Chronic physical illness, severe life stress, financial distress, isolation, substance use, history of trauma.",
      om: "Dhibee qaamaa turu, dhiphina jireenyaa, kophaagummaa, dhugaatii alkoolii.",
      am: "የረጅም ጊዜ የሰውነት ህመም፣ የኑሮ ጫና፣ ብቸኝነት፣ የአልኮል መጠቀም።"
    },
    symptoms: {
      en: "Persistent sadness >2 weeks, loss of pleasure (anhedonia), insomnia or hypersomnia, appetite changes, feelings of worthlessness, trouble concentrating.",
      om: "Gadda torban 2 ol turu, rafiitii dhabuu ykn rafiitii baay'isuu, dadhabina qaamaa, yaada fuulleffachuu dadhabuu.",
      am: "ከ2 ሳምንት በላይ የቆየ ሀዘን፣ የእንቅልፍ መዛባት፣ የምግብ ፍላጎት መቀነስ፣ ትኩረት ማጣት።"
    },
    diagnosis: {
      en: "Clinical evaluation by a trained mental health professional using DSM-5 / PHQ-9 standardized assessment tools.",
      om: "Qorannoo fi marii ogeessa fayyaa sammuu wajjin taasisamuun mirkanaa'a.",
      am: "በአእምሮ ጤና ባለሙያ የሚደረግ የስነ-ልቦና ምዘና።"
    },
    treatmentOverview: {
      en: "Cognitive Behavioral Therapy (CBT), supportive counseling, lifestyle modifications, and SSRI antidepressant medications when indicated.",
      om: "Gorsa sammuu (CBT), sochiilee qaamaa fi qoricha dhiphina sammuu (SSRI) ajajamu.",
      am: "የስነ-ልቦና ምክር (CBT)፣ የአኗኗር ዘይቤ ለውጥ እና አስፈላጊ ከሆነ የህክምና መድኃኒት።"
    },
    prevention: {
      en: "Build supportive social connections, engage in daily exercise, practice mindfulness, talk openly with trusted friends or community leaders.",
      om: "Hiriyyoota wajjin mari'achuu, sochii qaamaa hojjechuu, gorsa fudhachuu.",
      am: "ከወዳጅ ዘመድ ጋር መገናኘት፣ አካል እንቅስቃሴ ማድረግ፣ ስሜትን በግልጽ መናገር።"
    },
    complications: {
      en: "Social withdrawal, substance addiction, self-harm, suicidal ideation.",
      om: "Hawaasa irraa fagaachuu, alkoolitti kufuufi of-miidhuu.",
      am: "ከማህበረሰብ መገለል፣ ለሱስ መጋለጥ፣ ራስን የመጎዳት አደጋ።"
    },
    emergencySigns: {
      en: "Active thoughts of suicide, talking about ending life, giving away possessions, severe despair. SEEK IMMEDIATE HELP (Call 907 / EPHI line).",
      om: "Yaada of-ajjeesuu, lubbuu balleessuuf dubbachuu. DAFANII GAR OGEESSA FAYYAA DEEMA (907).",
      am: "ራስን የማጥፋት ሃሳብ ወይም ዝግጅት። ወዲያውኑ የባለሙያ እርዳታ ያግኙ (ወደ 907 ይደውሉ)።"
    },
    mythsVsFacts: [
      {
        myth: { en: "Depression means you just need to pray harder or be strong.", om: "Dhiphinni sammuu hanqina kadhannaati.", am: "ድብርት የፀሎት እጥረት ወይም የእምነት ማነስ ነው።" },
        fact: { en: "Fact: Depression is a legitimate medical brain condition requiring professional healthcare, counseling, and medical support.", om: "Dhugaa: Dhiphinni sammuu dhibee sammuu meedikaalaa yaala barbaadudha.", am: "እውነታ፡ ድብርት የሕክምና እና የስነ-ልቦና እርዳታ የሚያስፈልገው የሕክምና ህመም ነው።" }
      }
    ],
    faqs: [
      {
        question: { en: "Where can I get mental health counseling in Ethiopia?", om: "Gorsa fayyaa sammuu eessatti argachuun danda'ama?", am: "በኢትዮጵያ የአእምሮ ጤና ምክር የት ማግኘት ይቻላል?" },
        answer: { en: "Government hospitals (Amanuel Mental Hospital, Tikur Anbessa, regional referral hospitals) provide specialized counseling.", om: "Hospitaala Amanuel, Tikur Anbessa fi hospitaalota naannoo keessatti ni argama.", am: "በአማኑኤል አእምሮ ህክምና፣ ጥቁር አንበሳ እና በክልል ሪፈራል ሆስፒታሎች ይገኛል።" }
      }
    ],
    medicalReviewer: "Dr. Fitsum Girma, MD (Psychiatrist, Amanuel Hospital)",
    lastReviewed: "August 2026",
    sources: ["WHO Mental Health Action Plan", "Ethiopian Mental Health Strategy Strategy"]
  },
  {
    id: "dis-9",
    slug: "preeclampsia-maternal",
    categorySlug: "womens-health",
    bodySystem: "reproductive",
    severity: "critical",
    isFeatured: true,
    views: 7900,
    title: {
      en: "Preeclampsia (Pregnancy High BP)",
      om: "Dhiibbaa Dhiigaa Ulfaa (Preeclampsia)",
      am: "የእርግዝና ደም ግፊት (Preeclampsia)"
    },
    summary: {
      en: "Preeclampsia is a serious pregnancy complication characterized by high blood pressure and protein in the urine after 20 weeks of pregnancy.",
      om: "Preeclampsia'n dhibee dhiibbaa dhiigaa ulfaa kan torban 20 booda dhiiga ol kaasee qaama haadhaa fi daa'imaa miidhudha.",
      am: "ፕሪኤክላምፕሲያ ከ20 ሳምንት እርግዝና በኋላ የሚከሰት ከፍተኛ የደም ግፊት እና የፕሮቲን መውጣት የሚያስከትል አደገኛ የእርግዝና ህመም ነው።"
    },
    simpleDescription: {
      en: "Preeclampsia is high blood pressure during pregnancy. Signs include severe headache, face/hand swelling, and blurry vision. Early antenatal clinic visits save mothers.",
      om: "Dhiibbaa dhiigaa ulfa keessatti dhufudha. Mallattoon bowwoo mataa cimaa fi dhiita'uu fuulaati. Kellaa fayyaa deemuun haadha oolcha.",
      am: "በእርግዝና ወቅት የሚከሰት የደም ግፊት ነው። ምልክቶቹ ከፍተኛ ራስ ምታት፣ የእጅና ፊት ማበጥ ናቸው። ክሊኒክ መሄድ ህይወትን ያድናል።"
    },
    causes: {
      en: "Abnormal blood vessel development in the placenta affecting maternal blood supply.",
      om: "Ujummoo dhiigaa da'umsaa keessatti miidhaa uumamuun.",
      am: "በማህፀን የእናትና ልጅ ደም ስሮች ላይ የሚፈጠር መዛባት።"
    },
    riskFactors: {
      en: "First pregnancy, age >35 or <18, pre-existing hypertension or diabetes, multiple pregnancy (twins).",
      om: "Ulfa jalqabaa, umrii 35 ol, dhiibbaa dhiigaa duraan qabaachuu, ulfa lakkuu.",
      am: "የመጀመሪያ እርግዝና፣ ዕድሜ ከ35 በላይ፣ የደም ግፊት ታሪክ፣ የመንታ እርግዝና።"
    },
    symptoms: {
      en: "Severe persistent headache, sudden swelling of face and hands, upper right abdominal pain, blurred vision/flashing lights, protein in urine.",
      om: "Bowwoo mataa cimaa, fuulii fi harkni dhiita'uu, dhukkubbii garaa gar mirgaa, iji fuulleffachuu dadhabuu.",
      am: "ከፍተኛ ራስ ምታት፣ የፊትና እጅ ድንገተኛ ማበጥ፣ የሆድ በቀኝ በኩል ህመም፣ እይታ መደብዘዝ።"
    },
    diagnosis: {
      en: "Blood pressure measurement ≥ 140/90 mmHg with dipstick urine test showing proteinuria after 20 weeks gestation.",
      om: "Dhiibbaa dhiigaa safaruu fi qorannoo fincaanii kellaa fayyaatti mirkanaa'a.",
      am: "የደም ግፊት መለካት እና በሽንት ውስጥ ፕሮቲን መኖሩን ማረጋገጥ።"
    },
    treatmentOverview: {
      en: "Magnesium sulfate injections to prevent seizures (eclampsia), antihypertensive meds, and timely delivery of baby.",
      om: "Qoricha Maagniziyeem fi yaalaa da'umsaa ariifachiisaa hospitaalatti taasisamu.",
      am: "የማግኒዚየም ሲልፌት መርፌ፣ የደም ግፊት ማወራረጃ መድኃኒቶች እና በጊዜ ማወለድ።"
    },
    prevention: {
      en: "Attend at least 4 Antenatal Care (ANC) visits, take low-dose aspirin if prescribed by midwife/doctor, limit extra salt.",
      om: "Hordoffii ulfaa (ANC) yoo killee 4 taasisuu, gorsa ogeessa fayyaa hordofuu.",
      am: "ቢያንስ 4 ጊዜ የእርግዝና ክትትል (ANC) ማድረግ፣ የሕክምና መመሪያዎችን መከተል።"
    },
    complications: {
      en: "Eclampsia (maternal seizures/coma), HELLP syndrome, placental abruption, fetal growth restriction, maternal mortality.",
      om: "Eclampsia (socho'uu qaamaa/seizures), du'a haadhaa fi daa'imaa.",
      am: "ኤክላምፕሲያ (የእናት ማንቀጥቀጥ)፣ የእናትና ህፃን ህይወት ማጣት።"
    },
    emergencySigns: {
      en: "Seizures (convulsions), sudden loss of vision, severe difficulty breathing, vaginal bleeding. CALL 992 / GO TO HOSPITAL IMMEDIATELY.",
      om: "Qaamni socho'uu (seizures), iji jaamuu, dhiigni dhangala'uu. DAFANII HOSPITAALA DEEMAA!",
      am: "ማንቀጥቀጥ፣ እይታ ማጣት፣ ደም መፍሰስ። ወዲያውኑ ወደ ሆስፒታል ይሂዱ!"
    },
    mythsVsFacts: [
      {
        myth: { en: "Swollen feet during pregnancy is always normal and just water weight.", om: "Miilli dhiita'uun ulfa keessatti yeroo hunda baramaadha.", am: "በእርግዝና ወቅት የእግር ማበጥ ሁልጊዜ የተለመደ ነው።" },
        fact: { en: "Fact: Rapid swelling of the face and hands can be a warning sign of preeclampsia requiring immediate medical check.", om: "Dhugaa: Dhiita'uun fuulaa fi harkaa mallattoo preeclampsia ta'uu danda'a.", am: "እውነታ፡ የፊትና የእጅ ማበጥ የፕሪኤክላምፕሲያ ምልክት ሊሆን ስለሚችል ምርመራ ያስፈልገዋል።" }
      }
    ],
    faqs: [
      {
        question: { en: "Does preeclampsia go away after delivery?", om: "Preeclampsia'n da'umsa booda ni badaa?", am: "ፕሪኤክላምፕሲያ ከወለዱ በኋላ ይጠፋል?" },
        answer: { en: "Usually yes, but blood pressure must be monitored closely for 6 weeks postpartum.", om: "Eeyyee, garuu da'umsa boodas dhiibbaa dhiigaa hordofuun barbaachisaadha.", am: "አብዛኛውን ጊዜ አዎ፣ ነገር ግን ከወለዱ በኋላ ለ6 ሳምንታት የደም ግፊት መከታተል ያስፈልጋል።" }
      }
    ],
    medicalReviewer: "Dr. Rahel Tadesse, MD (Obstetrician & Gynecologist, Tikur Anbessa)",
    lastReviewed: "August 2026",
    sources: ["WHO Maternal Health Guidelines", "Ethiopian Reproductive Health Strategy"]
  },
  {
    id: "dis-10",
    slug: "anemia",
    categorySlug: "womens-health",
    bodySystem: "blood",
    severity: "moderate",
    isFeatured: true,
    views: 8200,
    title: {
      en: "Iron Deficiency Anemia",
      om: "Hir'ina Dhiigaa (Iron Deficiency Anemia)",
      am: "የደም ማነስ በሽታ (Anemia)"
    },
    summary: {
      en: "Anemia occurs when blood lacks adequate healthy red blood cells or hemoglobin to carry oxygen to organs.",
      om: "Hir'inni dhiigaa yeroo dhiigni seelii diimaa ga'aa oksijiinii guutu dhabudha.",
      am: "የደም ማነስ በደም ውስጥ በቂ የኦክስጅን ተሸካሚ ቀይ የደም ህዋሳት ወይም ሄሞግሎቢን ማጣት ነው።"
    },
    simpleDescription: {
      en: "Anemia makes you feel constantly tired, pale, and dizzy. Eating iron-rich foods like teff, lentils, liver, and dark green leaves builds red blood.",
      om: "Hir'inni dhiigaa dadhabina, gurraachaa fi bowwoo fida. Nyaata aayiraniin badhaadhe nyaachuun dhiiga baha.",
      am: "የደም ማነስ ድካም፣ የፊት መገረጣት እና ማዞር ያመጣል። አይረን ያላቸውን ምግቦች (ጤፍ፣ ምስር፣ ጉበት፣ ጎመን) መመገብ ደም ይሞላል።"
    },
    causes: {
      en: "Inadequate dietary iron intake, chronic blood loss (heavy menstruation, hookworm infection), pregnancy demand.",
      om: "Hanqina nyaata aayiranii, dhangala'a dhiigaa laguu cimaa, ramoo garaa.",
      am: "የአይረን ምግብ እጥረት፣ የከፍተኛ ወር አበባ ደም መፍሰስ፣ የሆድ  паразиቶች።"
    },
    riskFactors: {
      en: "Pregnant women, adolescent girls, poor diet, intestinal parasite infection (hookworm).",
      om: "Dubartoota ulfa, shamarran, nyaata gahaa dhabuu, ramoo garaa.",
      am: "ነፍሰ ጡር ሴቶች፣ ታዳጊ ሴቶች፣ ጥገኛ ትሎች (Hookworm)።"
    },
    symptoms: {
      en: "Extreme fatigue, pale skin/gums/inner eyelids, shortness of breath, dizziness, cold hands/feet, brittle nails.",
      om: "Dadhabina cimaa, adiin ijaa fi gogaa, hargansuu gabaabbachuu, mataa maree.",
      am: "ከፍተኛ ድካም፣ የፊትና የዓይን ውስጥ መገረጣት፣ የመተንፈስ እጥረት፣ ማዞር።"
    },
    diagnosis: {
      en: "Complete Blood Count (CBC) showing low Hemoglobin (<12 g/dL for women, <11 g/dL in pregnancy).",
      om: "Qorannoo dhiigaa (Hemoglobin test) kellaa fayyaatti mirkanaa'a.",
      am: "የሄሞግሎቢን የደም ምርመራ (Hemoglobin Test)።"
    },
    treatmentOverview: {
      en: "Oral Iron / Folic Acid supplement tablets (IFA), deworming medication, and iron-dense dietary changes.",
      om: "Qoricha aayiranii (IFA tablets), qoricha ramoo garaa fi nyaata aayiranii.",
      am: "የአይረን እንክብል (IFA tablets) መውሰድ፣ የሆድ ጥገኛ መድኃኒት መውሰድ እና የአመጋገብ ለውጥ።"
    },
    prevention: {
      en: "Eat teff injera, lentils, beans, spinach/gomen, citrus fruits (vitamin C aids iron absorption), take daily IFA pills in pregnancy.",
      om: "Nyaata taffii, misira, gomen nyaachuu fi ulfa keessatti piloota aayiranii fudhachuu.",
      am: "ጤፍ፣ ምስር፣ አትክልት መመገብ እና በእርግዝና ወቅት የአይረን እንክብል መውሰድ።"
    },
    complications: {
      en: "Severe maternal exhaustion, premature birth, low birth weight baby, increased heart strain.",
      om: "Daa'ima ulfaatina gadi bu'aa da'uu, dadhabina onnee.",
      am: "ያልተሟላ ልጅ መወለድ፣ አነስተኛ ክብደት ያለው ህፃን መወለድ፣ የልብ ድካም risk።"
    },
    emergencySigns: {
      en: "Severe chest pain, fainting/syncope, rapid irregular heartbeat with extreme breathlessness.",
      om: "Wallaaluu/kufuu, dhukkubbii qomaa cimaa, hargansuu dhaabachuu.",
      am: "ራስን መሳት፣ ከፍተኛ የደረት ህመም፣ የልብ ምት መታወክ።"
    },
    mythsVsFacts: [
      {
        myth: { en: "Drinking black tea right after food helps digestion.", om: "Shaaha gurraacha nyaata booda dhuguun nyaata dakesa.", am: "ከምግብ በኋላ ወዲያውኑ ጥቁር ሻይ መጠጣት የምግብ መፈጨትን ይረዳል።" },
        fact: { en: "Fact: Tea contains tannins that BLOCK iron absorption from plant foods like teff and lentils. Drink tea 1 hour after meals.", om: "Dhugaa: Shaahiin aayiranii nyaata keessaa liqimsamuu ittisa. Sa'aatii 1 booda dhugaa.", am: "እውነታ፡ ሻይ የአይረን መመጠጥን ይከለክላል። ከምግብ በኋላ ከ1 ሰዓት በኋላ ይጠጡ።" }
      }
    ],
    faqs: [
      {
        question: { en: "Are iron tablets safe during pregnancy?", om: "Pilootiin aayiranii ulfa keessatti nagaadhaa?", am: "የአይረን እንክብሎች በእርግዝና ወቅት ደህና ናቸው?" },
        answer: { en: "Yes! Iron and folic acid tablets are essential for maternal blood volume and fetal brain development.", om: "Eeyyee, fayyaa haadhaa fi daa'imaatiif baay'ee barbaachisaadha.", am: "አዎ! በእርግዝና ወቅት ለልጁ አእምሮ እድገትና ለእናትየዋ ደም በጣም አስፈላጊ ናቸው።" }
      }
    ],
    medicalReviewer: "Dr. Meron Assefa, MD (Hematologist, Black Lion Hospital)",
    lastReviewed: "August 2026",
    sources: ["WHO Anemia Prevention Protocol", "Ethiopian Ministry of Health Micronutrient Guidelines"]
  }
];

export const symptomsData: Symptom[] = [
  {
    id: "sym-1",
    slug: "fever",
    bodySystem: "blood",
    isEmergency: false,
    name: {
      en: "Fever (High Temperature)",
      om: "Ho'a Qaamaa (Fever)",
      am: "ትኩሳት (Fever)"
    },
    description: {
      en: "Fever is a temporary elevation of body temperature above 37.5°C (99.5°F), usually in response to an infection.",
      om: "Ho'i qaamaa ol ka'iinsa tempireechara qaamaa 37.5°C ol ta'edha.",
      am: "ትኩሳት የሰውነት ሙቀት ከ37.5°C በላይ የሚጨምርበት የአካል ምላሽ ነው።"
    },
    simpleDescription: {
      en: "A fever means your body is fighting a germ. Keep hydrated with clean water/ORS and seek medical check if fever lasts >2 days or occurs with chills.",
      om: "Ho'i qaamaa qaamni keessan dhibee lolaa jiraachuu agarsiisa. Bishaan baay'ee dhugaa.",
      am: "ትኩሳት ማለት ሰውነትዎ በሽታን እየታገለ ነው ማለት ነው። በቂ ውኃ ይጠጡ።"
    },
    causes: {
      en: "Malaria, viral infections (flu, COVID), typhoid, pneumonia, urinary tract infections, childhood illnesses.",
      om: "Wabaa, vaayiraasii, taayfoydii, somba miidhamuu, infekshinii fincaanii.",
      am: "ወባ፣ ቫይረስ (ጉንፋን)፣ ታይፎይድ፣ የሳንባ ምች፣ የሽንት አካላት ኢንፌክሽን።"
    },
    warningSigns: {
      en: "Fever >39°C (102.2°F), neck stiffness, severe headache, confusion, rash, fever in infant <3 months.",
      om: "Ho'a 39°C ol, mormni jabaachuu, wallaaluu, daa'ima ji'a 3 gadii.",
      am: "ትኩሳት ከ39°C በላይ መሆን፣ የአንገት መወጠር፣ ግራ መጋባት፣ ከ3 ወር በታች ህፃን።"
    },
    whenToSeekCare: {
      en: "Immediately if living in a malaria zone (to take RDT test), or if fever persists over 48 hours.",
      om: "Naannoo wabaatti qorannoo dhiigaa taasisudhaaf daftanii kellaa fayyaa deemaa.",
      am: "በወባ አካባቢ ከሆኑ ወዲያውኑ የደም ምርመራ ያድርጉ።"
    },
    selfCareTips: {
      en: "Drink plenty of boiled water or ORS, rest, wipe forehead with lukewarm damp cloth. Do NOT cover a feverish child in heavy blankets.",
      om: "Bishaan dhugaa, boqodhaa, daa'ima buufata ho'aa qabu uffata baay'een hin uffisinaa.",
      am: "በቂ ውኃ ይጠጡ፣ እረፍት ያድርጉ፣ ህፃናትን በከባድ ብርድ ልብስ አይሸፍኑ።"
    },
    associatedDiseaseSlugs: ["malaria", "tuberculosis", "cholera", "covid-19"]
  },
  {
    id: "sym-2",
    slug: "cough",
    bodySystem: "lungs",
    isEmergency: false,
    name: {
      en: "Cough (Persistent or Dry)",
      om: "Qufa'aa (Cough)",
      am: "ሳል (Cough)"
    },
    description: {
      en: "A cough is a protective reflex that clears your airway of mucus, irritants, or foreign particles.",
      om: "Qufa'aan malleen ittisaa ujummoo qilleensaa qulqulleessudha.",
      am: "ሳል የአየር መንገድን የሚያፀዳ የተፈጥሮ መከላከያ ነው።"
    },
    simpleDescription: {
      en: "A simple cough usually resolves in days. A cough lasting more than 2 weeks must be checked for TB at a local health center.",
      om: "Qufa'aan torban 2 ol turu qorannoo TB kellaa fayyaatti taasisuu barbaada.",
      am: "ከ2 ሳምንት በላይ የሚቆይ ሳል ለቲቢ ምርመራ ወደ ጤና ጣቢያ መሄድ ይኖርበታል።"
    },
    causes: {
      en: "Common cold, bronchitis, pneumonia, Tuberculosis, asthma, tobacco smoke, allergies.",
      om: "Utaalloo, somba miidhamuu, TB, asmii, aara tamboo.",
      am: "ጉንፋን፣ የሳንባ ምች፣ ቲቢ፣ አስም፣ የሲጋራ ጢስ።"
    },
    warningSigns: {
      en: "Coughing up blood, severe shortness of breath, high fever, unexplained weight loss, night sweats.",
      om: "Dhiiga qufa'uu, hargansuu dadhabuu, dafqii halkanii.",
      am: "ደም የተቀላቀለበት ሳል፣ የመተንፈስ ችግር፣ የሌሊት ላብ።"
    },
    whenToSeekCare: {
      en: "Any cough lasting longer than 14 days, or immediately if coughing up blood.",
      om: "Qufa'aan guyyaa 14 ol turu ykn dhiiga qufa'uu.",
      am: "ከ14 ቀን በላይ የቆየ ሳል ወይም ደም ማስታወክ።"
    },
    selfCareTips: {
      en: "Drink warm lemon tea with honey (for adults), stay hydrated, avoid indoor smoke.",
      om: "Shaye ho'aa lomiifi damma qabu dhuga (jaarsolii), aara irraa fagaadhaa.",
      am: "የሞቀ ሻይ በሎሚ መጠጣት፣ ከጢስ መራቅ።"
    },
    associatedDiseaseSlugs: ["tuberculosis", "asthma", "pneumonia"]
  },
  {
    id: "sym-3",
    slug: "chest-pain",
    bodySystem: "heart",
    isEmergency: true,
    name: {
      en: "Chest Pain / Pressure",
      om: "Dhukkubbii Qomaa (Chest Pain)",
      am: "የደረት ህመም (Chest Pain)"
    },
    description: {
      en: "Chest pain ranges from sharp stabs to dull crushes and can indicate life-threatening cardiac or pulmonary conditions.",
      om: "Dhukkubbiin qomaa dhibee onnee ykn sombaa yaaddessaa agarsiisuu danda'a.",
      am: "የደረት ህመም የልብ ወይም የሳንባ አደገኛ ህመም ምልክት ሊሆን ይችላል።"
    },
    simpleDescription: {
      en: "Chest pain that squeezes your chest or spreads to your arm, neck, or jaw is a medical emergency. Go to a hospital immediately.",
      om: "Dhukkubbiin qomaa irree ykn mormatti daddarbu ariifachiisaa meedikaalaati. Daftanii hospitaala deemaa.",
      am: "ወደ እጅ ወይም አንገት የሚሰራጭ የደረት ህመም አጣዳፊ የህክምና አደጋ ነው። ወዲያውኑ ወደ ሆስፒታል ይሂዱ።"
    },
    causes: {
      en: "Heart attack (myocardial infarction), angina, pneumonia, acid reflux, pulmonary embolism, muscle strain.",
      om: "Waraansa onnee, dhibee onnee, somba miidhamuu, garaa gubaa.",
      am: "የልብ ድካም (Heart Attack)፣ የሳንባ ምች፣ የጨጓራ ህመም።"
    },
    warningSigns: {
      en: "Pressure radiating to left arm/jaw, cold sweating, shortness of breath, nausea, dizziness.",
      om: "Dhukkubbiin harka bitaatti daddarbu, dafqii qorraa, hargansuu dadhabuu.",
      am: "ህመሙ ወደ ግራ እጅ የሚሰራጭ፣ ቀዝቃዛ ላብ፣ የመተንፈስ እጥረት።"
    },
    whenToSeekCare: {
      en: "IMMEDIATELY. Do not wait or drive yourself. Call emergency ambulance (992/907) or go to nearest emergency room.",
      om: "DAFTANII! Sarara 992/907 bilbilaa ykn hospitaala deemaa.",
      am: "ወዲያውኑ! ወደ 992/907 ይደውሉ ወይም ወደ ድንገተኛ ክፍል ይሂዱ።"
    },
    selfCareTips: {
      en: "Rest quietly in a comfortable seated position while awaiting emergency assistance. Do not exercise.",
      om: "Nagaadhaan taa'aa hanga gargaarsi dhufutti. Sochiilee hin hojjetinaa.",
      am: "እስከ እርዳታ ድረስ በሰላም ይቀመጡ። አካል እንቅስቃሴ አያድርጉ።"
    },
    associatedDiseaseSlugs: ["hypertension", "coronary-artery-disease", "pneumonia"]
  }
];

export const nutritionTopicsData: NutritionTopic[] = [
  {
    id: "nut-1",
    slug: "teff-injera-superfood",
    ethiopianContext: true,
    localFoods: ["Teff (Xaffii)", "Injera", "Atmit"],
    title: {
      en: "Teff & Injera: Ethiopia's Nutritional Powerhouse",
      om: "Taffii & Injeraa: Humna Nyaata Fayyaa Itoophiyaa",
      am: "ጤፍ እና እንጀራ፡ የኢትዮጵያ ድንቅ ስነ-ምግብ"
    },
    summary: {
      en: "Teff is a gluten-free ancient Ethiopian grain rich in complex carbohydrates, fiber, iron, calcium, and essential amino acids.",
      om: "Taffiin nyaata glutine-free ta'ee aayiraniin, kaalsiyamiin fi fiber'n badhaadhedha.",
      am: "ጤፍ በፋይበር፣ በአይረን፣ ካልሲየም እና ፕሮቲን የበለፀገ ከግሉተን ነፃ የሆነ የኢትዮጵያ እህል ነው።"
    },
    benefits: {
      en: "1. Slow-release energy prevents blood sugar spikes in diabetes. 2. High iron content helps prevent anemia. 3. Fermented injera probiotic benefits gut microflora.",
      om: "1. Sukkaara dhiigaa to'ata. 2. Hir'ina dhiigaa ittisa. 3. Mar'umaan qulqulleessa.",
      am: "1. የደም ስኳርን ይቆጣጠራል። 2. የደም ማነስን ይከላከላል። 3. የሆድ እቃ ጤናን ይጠብቃል።"
    },
    guidelines: {
      en: "Combine teff injera with protein-rich legume stews (shiro, misir, kik) and green leafy vegetables (gomen) for a complete daily nutrient profile.",
      om: "Injeraa taffii shiroo, misira fi gomen wajjin nyaadhaa.",
      am: "ጤፍ እንጀራን ከምስር፣ ሽሮ እና ጎመን ጋር አብረው ይመገቡ።"
    },
    recommendations: {
      en: "Prefer 100% whole-grain teff over mixed wheat flour blends whenever possible for maximum dietary fiber and iron benefits.",
      om: "Taffii qulqulluu qamadiin hin madaalamne nyaachuuf yaalaati.",
      am: "በተቻለ መጠን 100% ንፁህ ጤፍ እንጀራ ይምረጡ።"
    },
    mythsFacts: [
      {
        myth: { en: "Red teff is lower quality than white teff.", om: "Taffiin diimaan taffii adii gadi.", am: "ቀይ ጤፍ ከነጭ ጤፍ አነስተኛ ጥቅም አለው።" },
        fact: { en: "Fact: Red/brown teff actually contains significantly HIGHER levels of iron and calcium than white teff!", om: "Dhugaa: Taffiin diimaan aayiraanii fi kaalsiyama baay'ee qaba!", am: "እውነታ፡ ቀይ ጤፍ ከነጭ ጤፍ ይልቅ ከፍተኛ አይረንና ካልሲየም ይዟል!" }
      }
    ]
  },
  {
    id: "nut-2",
    slug: "maternal-pregnancy-nutrition",
    ethiopianContext: true,
    localFoods: ["Teff", "Misir", "Gomen", "Aannan (Milk)", "Kuphe (Eggs)"],
    title: {
      en: "Maternal Nutrition During Pregnancy & Breastfeeding",
      om: "Nyaata Haadholii Ulfaa fi Harma Hoosisan",
      am: "የነፍሰ ጡርና አጥቢ እናቶች ስነ-ምግብ"
    },
    summary: {
      en: "A pregnant mother requires extra energy, protein, iron, calcium, and folate to fuel fetal brain development and protect maternal health.",
      om: "Haadhotni ulfaa nyaata madaalawaa aayiranii fi folate qabu nyaachuu qabu.",
      am: "ነፍሰ ጡር እናት ለልጁ አእምሮ እድገት እና ለራሷ ጤና ተጨማሪ ፕሮቲን፣ አይረን እና ካልሲየም ያስፈልጋታል።"
    },
    benefits: {
      en: "Prevents low birth weight, birth defects (spina bifida), maternal anemia, and ensures abundant nutritious breast milk post-birth.",
      om: "Ulfaatina daa'imaa eega, hir'ina dhiigaa haadhaa ittisa, aannan harmaa baay'isa.",
      am: "የህፃናት አነስተኛ ክብደትን ይከላከላል፣ የደም ማነስን ይቀንሳል፣ የጡት ወተት ያበዛል።"
    },
    guidelines: {
      en: "Eat one extra nutrient-dense meal daily during pregnancy, and two extra meals daily during lactation. Take daily Iron-Folic Acid (IFA) supplements.",
      om: "Guyyaatti nyaata madaalawaa dabalataa nyaadhaa. Qoricha IFA fudhadhaa.",
      am: "በእርግዝና ወቅት በቀን አንድ ተጨማሪ የተመጣጠነ ምግብ ይውሰዱ። የአይረን እንክብል ይውሰዱ።"
    },
    recommendations: {
      en: "Include milk, eggs, pulses, teff, orange fruits (mango, papaya), and dark leafy greens daily. Avoid raw unpasteurized milk.",
      om: "Aannan, kakuu, misira, fuduraa fi kuduraa nyaadhaa.",
      am: "ወተት፣ እንቁላል፣ ምስር፣ አትክልትና ፍራፍሬ በየቀኑ ይመገቡ።"
    },
    mythsFacts: [
      {
        myth: { en: "Pregnant women should 'eat for two' by doubling food portions.", om: "Haadhotni ulfaa nyaata dachaa 2 nyaachuu qabu.", am: "ነፍሰ ጡር እናት ለሁለት ሰው እጥፍ መበላት አለባት።" },
        fact: { en: "Fact: Pregnant mothers need higher nutrient QUALITY (iron, protein, vitamins), not double the volume of calories.", om: "Dhugaa: Nyaata qulqullina qabu nyaachuu barbaachisa madaala baay'inaa miti.", am: "እውነታ፡ የሚያስፈልገው የምግብ ጥራት (አይረን፣ ፕሮቲን) እንጂ የብዛት እጥፍ አይደለም።" }
      }
    ]
  }
];

export const firstAidTopicsData: FirstAidTopic[] = [
  {
    id: "fa-1",
    slug: "snake-bites",
    icon: "ShieldAlert",
    isUrgent: true,
    title: {
      en: "Snake Bite First Aid",
      om: "Gargaarsa Jalqabaa Bofa Hidduu",
      am: "የእባብ ነከሳ የመጀመሪያ እርዳታ"
    },
    overview: {
      en: "Snake bites in rural or agricultural areas require immediate calm response, limb immobilization, and rapid transport to a clinic equipped with antivenom.",
      om: "Bofni yoo hidde tasgabbaa'anii kellaa fayyaa farra summii bofaa qabutti dafanii geessuu barbaachisa.",
      am: "እባብ ሲነክስ ማረጋጋት፣ ቦታውን አለማንቀሳቀስ እና በፍጥነት ወደ ጤና ጣቢያ መውሰድ ያስፈልጋል።"
    },
    warningAlert: {
      en: "DO NOT CUT THE WOUND, DO NOT SUCK OUT VENOM WITH YOUR MOUTH, AND DO NOT APPLY TIGHT TOURNIQUETS THAT STOP BLOOD FLOW!",
      om: "MADAA HIN MUTAINA'AA, SUMMII AFANIIN HIN XUUXINAA, HIRIROO JABAA HIN HIDHINAA!",
      am: "ቁስሉን አይቁረጡ፣ በካፍ ሱም አያምጡ፣ ደም የሚከለክል ጠበቅ ያለ ማሰሪያ አያሰሩ!"
    },
    steps: [
      {
        stepNumber: 1,
        title: { en: "Move to Safety & Keep Calm", om: "Bakka Nageenyaatti Fagaadhaa", am: "ወደ አስተማማኝ ቦታ ይራቁ" },
        description: { en: "Ensure snake is gone. Keep victim calm and still. Heart rate acceleration speeds up venom spread.", om: "Tasgabbaa'aa. Deemsa onnee miidhuu irraa of-eegaa.", am: "ተነካሹን አረጋጉ። የልብ ምት መጨመር ሱሙን በፍጥነት ያሰራጨዋል።" }
      },
      {
        stepNumber: 2,
        title: { en: "Immobilize the Bitten Limb", om: "Kutaa Bofni Hidde Dhaabaa", am: "የተነከሰውን እጅ/እግር አያንቀሳቅሱ" },
        description: { en: "Keep bitten leg or arm lower than heart level. Splint the limb gently with sticks/cloth to prevent movement.", om: "Dhukkuba onnee gadi godhaa. Mukaaniis dhaabaa.", am: "የተነከሰውን ክፍል ከልብ ደረጃ ዝቅ አድርገው በዱላ ይደግፉ።" }
      },
      {
        stepNumber: 3,
        title: { en: "Remove Tight Items", om: "Meeshaalee Jabaa Baasaa", am: "ጠበቅ ያሉ ጌጣጌጦችን ያውልቁ" },
        description: { en: "Remove rings, shoes, bracelets, or tight clothing near the bite before swelling starts.", om: "Quubeelaa fi kireetii baasaa dhiita'uu dura.", am: "እብጠት ከመጀመሩ በፊት ቀለበትና ጫማዎችን ያውልቁ።" }
      },
      {
        stepNumber: 4,
        title: { en: "Transport to Health Center", om: "Gara Kellaa Fayyaa Geessaa", am: "ወደ ጤና ጣቢያ በፍጥነት ይውሰዱ" },
        description: { en: "Carry victim on a stretcher or vehicle. Do not let them walk.", om: "Baadhitanii ykn konkolaataadhaan geessaa. Deemsisuu hin jalqabinaa.", am: "በቃሬዛ ወይም በተሽከርካሪ ይውሰዱት። እንዲራመድ አያድርጉ።" }
      }
    ],
    emergencyNotice: {
      en: "Call Ethiopian Emergency Line 907 / 992 or transport to nearest primary hospital immediately.",
      om: "Daftanii sarara 907/992 bilbilaa ykn hospitaala dhiyeenyaa geessaa.",
      am: "ወዲያውኑ ወደ 907/992 ይደውሉ ወይም ወደ አቅራቢያ ሆስፒታል ይውሰዱ።"
    }
  },
  {
    id: "fa-2",
    slug: "burns-scalds",
    icon: "Flame",
    isUrgent: true,
    title: {
      en: "Burns & Scalds First Aid",
      om: "Gargaarsa Jalqabaa Gubaa (Burns)",
      am: "የቃጠሎ አደጋ የመጀመሪያ እርዳታ"
    },
    overview: {
      en: "Thermal burns from hot coffee, boiling water, fire, or oil require immediate cooling to prevent tissue destruction.",
      om: "Gubaa bishaan ho'aa ykn abiddaa dafanii bishaan qabbanaawaan qabbaneessuun barbaachisaadha.",
      am: "በሞቅ ውኃ፣ ዘይት ወይም እሳት የመጣ ቃጠሎን በፍጥነት በቀዝቃዛ ውኃ ማቀዝቀዝ ያስፈልጋል።"
    },
    warningAlert: {
      en: "DO NOT APPLY ICE, BUTTER, TOOTHPASTE, DUNG, OR INK TO BURNS! THEY CAUSE SEVERE INFECTION.",
      om: "DADA'A, QORICHA ILKAANII YKN XURAA'AA GUBARRA HIN KAAYINAA!",
      am: "በቃጠሎ ላይ ቅቤ፣ የጥርስ ሳሙና፣ በረዶ ወይም ቀለም በፍጹም አያድርጉ!"
    },
    steps: [
      {
        stepNumber: 1,
        title: { en: "Cool with Cool Running Water", om: "Bishaan Qabbanaawaan Qabbaneessaa", am: "በቀዝቃዛ ውኃ ያቀዝቅዙ" },
        description: { en: "Hold burn under cool tap water for 10-20 minutes until pain eases. Do NOT use ice.", om: "Bishaan qabbanaawaa yaa'u jalatti daqiiqaa 10-20 qabaa.", am: "ቃጠሎውን በቀዝቃዛ ውኃ ለ10-20 ደቂቃ ያቀዝቅዙ።" }
      },
      {
        stepNumber: 2,
        title: { en: "Cover Loosely with Clean Cloth", om: "Uffata Qulqulluudhaan Uffisaa", am: "በንፁህ ጨርቅ በላላ ይሸፍኑ" },
        description: { en: "Cover burn with sterile gauze or clean plastic wrap. Do not pop blisters.", om: "Uffata qulqulluudhaan uffisaa. Malaa hin dhoosinaa.", am: "በንፁህ ጨርቅ ይሸፍኑ። የተነፋውን ቆዳ አይንኩ።" }
      }
    ],
    emergencyNotice: {
      en: "Seek emergency clinic care for burns larger than palm size, or on face, hands, or genitals.",
      om: "Gubaan dhoqqee harka caalu kellaa fayyaatti dafee yaalamuu qaba.",
      am: "ከእጅ መዳፍ የሚበልጥ ቃጠሎ ወይም በፊት/እጅ ላይ ከሆነ ወደ ህክምና ይውሰዱ።"
    }
  }
];

export const healthFacilitiesData: HealthFacility[] = [
  {
    id: "fac-1",
    name: "Tikur Anbessa Specialized Hospital (Black Lion)",
    type: "Hospital",
    region: "Addis Ababa",
    city: "Addis Ababa",
    address: "Lideta Sub-City, Zambia St",
    phone: "+251 11 551 1211",
    emergencyAvailable: true,
    services: ["Emergency Trauma", "Oncology", "Pediatrics", "Internal Medicine", "Surgery", "ICU"],
    verified: true
  },
  {
    id: "fac-2",
    name: "St. Paul's Hospital Millennium Medical College",
    type: "Hospital",
    region: "Addis Ababa",
    city: "Addis Ababa",
    address: "Gullele Sub-City, Swaziland St",
    phone: "+251 11 275 0125",
    emergencyAvailable: true,
    services: ["24/7 Emergency", "Maternity & ANC", "Dialysis", "Cardiology", "Renal Transplant"],
    verified: true
  },
  {
    id: "fac-3",
    name: "Adama General Hospital & Medical College",
    type: "Hospital",
    region: "Oromia",
    city: "Adama",
    address: "Main Highway, Adama",
    phone: "+251 22 111 2233",
    emergencyAvailable: true,
    services: ["Emergency", "Surgery", "Maternal Care", "Pharmacy", "Laboratory"],
    verified: true
  },
  {
    id: "fac-4",
    name: "Jimma University Medical Center (JUMC)",
    type: "Hospital",
    region: "Oromia",
    city: "Jimma",
    address: "Jimma University Campus",
    phone: "+251 47 111 1458",
    emergencyAvailable: true,
    services: ["Tertiary Referral", "Tropical Diseases", "Maternity", "Pediatrics", "Ophthalmology"],
    verified: true
  },
  {
    id: "fac-5",
    name: "Tibebe Ghion Specialized Hospital",
    type: "Hospital",
    region: "Amhara",
    city: "Bahir Dar",
    address: "Bahir Dar University Campus",
    phone: "+251 58 220 1100",
    emergencyAvailable: true,
    services: ["Emergency", "Infectious Disease Unit", "Surgery", "Pediatrics"],
    verified: true
  }
];

export const healthVideosData: HealthVideo[] = [
  {
    id: "vid-1",
    slug: "malaria-prevention-ethiopia",
    categorySlug: "infectious-diseases",
    duration: "4:15",
    thumbnail: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=800&auto=format&fit=crop&q=80",
    videoUrl: "https://www.youtube.com/embed/5U10rJv5z18",
    language: "om",
    difficulty: "beginner",
    title: {
      en: "How to Prevent Malaria in Ethiopian Communities",
      om: "Wabaa Akkamitti Ittisuun Danda'ama?",
      am: "ወባን እንዴት መከላከል ይቻላል?"
    },
    description: {
      en: "Step-by-step visual demonstration of setting up long-lasting insecticidal nets and removing mosquito breeding sites around the home.",
      om: "Agoobara fayyadamuu fi bishaan ciisaa dhangalaasudhaan wabaa ittisuu baradhu.",
      am: "የአልጋ መረብ አጠቃቀም እና የቆመ ውኃ ማፍሰስ በምስል ማብራሪያ።"
    },
    transcript: {
      en: "Welcome to FAYYAA Health Education. Malaria is transmitted by infected mosquitoes...",
      om: "Baga gara FAYYAA barnoota fayyaatti nagaan dhuftan. Wabaan bokokeen daddarba...",
      am: "እንኳን ወደ ፋያ ጤና ትምህርት በሰላም መጡ። ወባ በትንኝ ንክሻ ይተላለፋል..."
    },
    medicalReviewer: "Dr. Abera Tolossa, MD"
  },
  {
    id: "vid-2",
    slug: "diabetes-blood-sugar-explained",
    categorySlug: "non-communicable",
    duration: "5:30",
    thumbnail: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop&q=80",
    videoUrl: "https://www.youtube.com/embed/wZAjVQWbMlE",
    language: "am",
    difficulty: "intermediate",
    title: {
      en: "Understanding Diabetes & Blood Glucose Control",
      om: "Dhibee Sukkaaraa & Dhiiga Keessaa hubachuu",
      am: "ስለ ስኳር በሽታ እና ደም ስኳር መቆጣጠር ማብራሪያ"
    },
    description: {
      en: "Learn how insulin works in the pancreas and how teff, exercise, and hydration keep sugar levels stable.",
      om: "Insuliiniin akkamitti hojjetu fi nyaata madaalawaan sukkaara akkamitti to'atu.",
      am: "ኢንሱሊን እንዴት እንደሚሰራ እና አመጋገብ ስኳርን እንዴት እንደሚቆጣጠር።"
    },
    transcript: {
      en: "In this video we explain how glucose enters cells with insulin...",
      om: "Vidiyyo kana keessatti akkamitti sukkaarri gara seeliitti galu ibsina...",
      am: "በዚህ ቪዲዮ ስኳር ወደ ህዋሳት እንዴት እንደሚገባ እንብራራለን..."
    },
    medicalReviewer: "Dr. Yared Kassa, MD"
  }
];

export const healthAnimationsData: HealthAnimation[] = [
  {
    id: "anim-1",
    slug: "malaria-cycle",
    title: {
      en: "Malaria Parasite Life Cycle in the Human Body",
      om: "Marsaa Jireenya Parasaayitii Wabaa Qaama Keessatti",
      am: "የወባ ጥገኛ ህዋስ በሰውነት ውስጥ ጉዞ"
    },
    description: {
      en: "Interactive visual breakdown of how sporozoites travel from mosquito saliva to the human liver, multiply into merozoites, and rupture red blood cells.",
      om: "Akkamitti parasaayitiin wabaa tiruu keessatti horatee seelii dhiiga diimaa miidhu agarsiisa.",
      am: "የወባ ጥገኛ ህዋስ ከትንኝ ወደ ጉበት ገብቶ ደም ህዋሳትን እንዴት እንደሚሰብር ያሳያል።"
    },
    steps: [
      {
        stepNumber: 1,
        title: { en: "1. Mosquito Bite", om: "1. Ciniinnaa Bokokee", am: "1. የትንኝ ንክሻ" },
        description: { en: "Infected Anopheles mosquito injects Plasmodium sporozoites into human bloodstream.", om: "Bokokeen wabaa parasaayitii gara dhiigatti dhangalaasti.", am: "ትንሿ የወባ ጥገኛን ወደ ደም ስር ትረጫለች።" },
        diagramType: "mosquito-skin"
      },
      {
        stepNumber: 2,
        title: { en: "2. Liver Stage Multiplication", om: "2. Tiruu Keessatti Horachuu", am: "2. በጉበት ውስጥ መባዛት" },
        description: { en: "Parasites invade liver cells, multiplying into thousands of merozoites over 7-10 days without symptoms.", om: "Parasaayitiin seelii tiruu keessatti baay'ata.", am: "ጥገኛ ህዋሳት በጉበት ውስጥ ለ7-10 ቀናት ይባዛሉ።" },
        diagramType: "liver-cells"
      },
      {
        stepNumber: 3,
        title: { en: "3. Red Blood Cell Destruction", om: "3. Seelii Dhiigaa Miidhuu", am: "3. ቀይ የደም ህዋሳትን መሰበር" },
        description: { en: "Merozoites burst into bloodstream, infecting red blood cells, causing cyclic high fever and chills.", om: "Seelii dhiiga diimaa dhoosuun ho'a fi qorra fida.", am: "ቀይ የደም ህዋሳትን በመስበር ከፍተኛ ትኩሳት ያመጣሉ።" },
        diagramType: "rbc-burst"
      }
    ]
  },
  {
    id: "anim-2",
    slug: "blood-pressure-vessels",
    title: {
      en: "How High Blood Pressure Damages Arteries & Heart",
      om: "Dhiibbaan Dhiigaa Ujummoo Dhiigaa Akkamitti Miidha",
      am: "ከፍተኛ የደም ግፊት የደም ስሮችን እንዴት እንደሚጎዳ"
    },
    description: {
      en: "Step-by-step visual animation demonstrating normal laminar blood flow versus high pressure turbulence causing arterial wall tearing and plaque formation.",
      om: "Dhiibbaan ol'aanaan ujummoo dhiigaa tarsaasuun dhibee onnee fi stroke akkamitti fidu agarsiisa.",
      am: "ከፍተኛ ግፊት የደም ስር ግድግዳን በመቅደድ ለልብ አደጋ እንዴት እንደሚዳርግ ያሳያል።"
    },
    steps: [
      {
        stepNumber: 1,
        title: { en: "1. Normal Smooth Blood Flow", om: "1. Yaatsa Dhiigaa Madaalawaa", am: "1. ጤናማ የደም ዝውውር" },
        description: { en: "Flexible elastic arteries accommodate normal pressure (<120/80 mmHg).", om: "Ujummoon dhiigaa nagaadhaan dhiiga dabarsa.", am: "የተለጠጡ የደም ስሮች ደምን በጥሩ ሁኔታ ያዘዋውራሉ።" },
        diagramType: "normal-artery"
      },
      {
        stepNumber: 2,
        title: { en: "2. High Pressure Mechanical Stress", om: "2. Dhiibbaa Ol'aanaa Ujummoorradi", am: "2. ከፍተኛ የደም ግፊት ጫና" },
        description: { en: "Chronic high pressure creates micro-tears in the inner lining of arteries.", om: "Dhiibbaan ol'aanaan ujummoo dhiigaa miidha.", am: "ከፍተኛ ግፊት በደም ስር ላይ ማይክሮ-ቅደዳ ይፈጥራል።" },
        diagramType: "damaged-artery"
      }
    ]
  }
];

export const healthQuizzesData: HealthQuiz[] = [
  {
    id: "quiz-1",
    slug: "malaria-myths-facts-quiz",
    categorySlug: "infectious-diseases",
    title: {
      en: "Malaria Prevention & Awareness Quiz",
      om: "Gaaffilee & Deebii Hubannoo Wabaa",
      am: "የወባ መከላከልና ግንዛቤ ፈተና"
    },
    description: {
      en: "Test your knowledge on malaria transmission, mosquito bed net usage, and treatment facts.",
      om: "Beekumsa keessan ittisa wabaa fi yaala dhiigaa irratti madaalaa.",
      am: "ስለ ወባ መከላከልና የአልጋ መረብ ጥቅም እውቀትዎን ይፈትሹ።"
    },
    questions: [
      {
        id: 1,
        question: {
          en: "What is the primary way malaria is transmitted to humans?",
          om: "Maddi guddaan wabaan namaa gar namaatti daddarbu maali?",
          am: "ወባ ወደ ሰው የሚተላለፍበት ዋናው መንገድ ምንድን ነው?"
        },
        options: [
          { id: "a", text: { en: "Drinking unboiled water", om: "Bishaan danfe dhabuu", am: "ያልፈላ ውኃ መጠጣት" } },
          { id: "b", text: { en: "Bite of an infected female Anopheles mosquito", om: "Ciniinnaa bokokee Anopheles wahiitiin", am: "በበከለች የሴት አኖፊሊስ ትንኝ ንክሻ" } },
          { id: "c", text: { en: "Eating unwashed mangoes", om: "Manguu qulqulluu hin taane nyaachuu", am: "ያልታጠበ ማንጎ መበላት" } },
          { id: "d", text: { en: "Coughing droplets in the air", om: "Qufa'aa qilleensaan", am: "በአየር ብናኝ ሳል" } }
        ],
        correctOptionId: "b",
        explanation: {
          en: "Malaria is exclusively transmitted through the bite of infected female Anopheles mosquitoes.",
          om: "Wabaan bokokee Anopheles kormaadhaan qofa daddarba.",
          am: "ወባ የሚተላለፈው በሴት አኖፊሊስ ትንኝ ንክሻ ብቻ ነው።"
        }
      },
      {
        id: 2,
        question: {
          en: "When should you go to a health center if you suspect malaria?",
          om: "Yoo wabaa shakkitan yoom gar kellaa fayyaa deemu qabdu?",
          am: "ወባ ሲጠረጥሩ መቼ ወደ ጤና ጣቢያ መሄድ አለብዎት?"
        },
        options: [
          { id: "a", text: { en: "Immediately on the first day of fever and chills", om: "Guyyaa jalqabaa ho'a fi qorri dhufetti daftanii", am: "በትኩሳትና ብርድ በጀመረው በመጀመሪያው ቀን" } },
          { id: "b", text: { en: "Wait 1 week to see if it stops", om: "Torban 1 eegaa", am: "1 ሳምንት መታገስ" } },
          { id: "c", text: { en: "Only when you pass out", om: "Yoo wallaaltan qofa", am: "ራስዎን ሲስቱ ብቻ" } }
        ],
        correctOptionId: "a",
        explanation: {
          en: "Early diagnostic testing (RDT) and prompt treatment within 24 hours prevents severe cerebral malaria.",
          om: "Daftanii qorachuun wabaa sammuu ittisa.",
          am: "በ24 ሰዓት ውስጥ ምርመራ ማድረግ አደገኛ ወባን ይከላከላል።"
        }
      }
    ]
  }
];
