/* SOMA·38 Unified Indian Multilingual Engine (10 Languages) & Shared 4-Pillar Navigation */
(function () {
  const SUPPORTED_LANGS = [
    { code: "en", label: "🇮🇳 English", htmlLang: "en-IN" },
    { code: "hi", label: "🇮🇳 हिन्दी (Hindi)", htmlLang: "hi-IN" },
    { code: "bn", label: "🇮🇳 বাংলা (Bengali)", htmlLang: "bn-IN" },
    { code: "te", label: "🇮🇳 తెలుగు (Telugu)", htmlLang: "te-IN" },
    { code: "mr", label: "🇮🇳 मराठी (Marathi)", htmlLang: "mr-IN" },
    { code: "ta", label: "🇮🇳 தமிழ் (Tamil)", htmlLang: "ta-IN" },
    { code: "gu", label: "🇮🇳 ગુજરાતી (Gujarati)", htmlLang: "gu-IN" },
    { code: "kn", label: "🇮🇳 ಕನ್ನಡ (Kannada)", htmlLang: "kn-IN" },
    { code: "ml", label: "🇮🇳 മലയാളം (Malayalam)", htmlLang: "ml-IN" },
    { code: "pa", label: "🇮🇳 ਪੰਜਾਬੀ (Punjabi)", htmlLang: "pa-IN" }
  ];

  const LANG_CODES = SUPPORTED_LANGS.map((l) => l.code);

  const NAV_LABELS = {
    en: {
      pillarFree: "✨ Free Reading",
      pillarKundli: "🪐 Kundli & Match",
      pillarRemedies: "🌸 Remedies & Vault",
      pillarLibrary: "📚 Wisdom Library",
      hdrKundli: "Sidereal Jyotish & Synastry",
      itemChartTitle: "My Janma Kundli & Graha Wheel",
      itemChartDesc: "True Lahiri Sidereal Rashi, 27 Nakshatras & Active Transits",
      itemSynastryTitle: "Kundli Match & Synastry",
      itemSynastryDesc: "Dual Bi-Wheel Compatibility, Moon-to-Moon & Rishta Alchemy",
      itemProfileTitle: "My Kundli Hub & Saved Charts",
      itemProfileDesc: "Manage Family, Partner & Personal Birth Profiles",
      hdrRemedies: "38 Natural Pushpa Upaya",
      itemVaultTitle: "My Flower Remedies",
      itemVaultDesc: "Permanent Vault of Unlocked 6-Flower Formulas & Dossiers",
      itemHistoryTitle: "Consultation History",
      itemHistoryDesc: "Chronological Archive of Past Readings & Mirror Letters",
      itemDosageTitle: "30ml Mixing & Dosage Guide",
      itemDosageDesc: "How to Prepare & Order via Tata 1mg or Homeomart India",
      hdrLibrary: "Indian Wellness & Jyotish Archive",
      itemGuidesTitle: "100 Indian Life Guides ↗",
      itemGuidesDesc: "Sade Sati, Parivar Boundaries, 3 AM Overthinking & Rishta",
      itemProtocolsTitle: "Deep Somatic Protocols ↗",
      itemProtocolsDesc: "Clinical-Grade Karmic, Gestalt & Boundary Frameworks",
      itemFaqTitle: "FAQ & About SOMA·38",
      itemFaqDesc: "Scientific Basis, Safety, Alcohol-Free Options & Sourcing",
      navAuth: "Log In / Sign Up",
      navAccount: "My Account",
      navNew: "+ New Reading",
      mobileMenu: "Menu",
      wsConsult: "1. Mind & Kundli Reading",
      wsChart: "2. My Janma Kundli Wheel",
      wsSynastry: "3. Kundli Match (Synastry)",
      wsVault: "4. My Remedies Vault"
    },
    hi: {
      pillarFree: "✨ निःशुल्क परामर्श",
      pillarKundli: "🪐 कुंडली व मिलान",
      pillarRemedies: "🌸 पुष्प-उपाय व वॉल्ट",
      pillarLibrary: "📚 ज्ञान पुस्तकालय",
      hdrKundli: "लाहिरी वैदिक ज्योतिष व मिलान",
      itemChartTitle: "मेरी जन्म कुंडली व ग्रह चक्र",
      itemChartDesc: "सटीक लाहिरी राशि, २७ नक्षत्र व सक्रिय गोचर",
      itemSynastryTitle: "कुंडली मिलान व संबंध सामंजस्य",
      itemSynastryDesc: "द्वि-चक्र अनुकूलता, चंद्र-से-चंद्र व रिश्ता विश्लेषण",
      itemProfileTitle: "मेरा कुंडली हब व सहेजी कुंडलियाँ",
      itemProfileDesc: "परिवार, जीवनसाथी व अपनी जन्म प्रोफ़ाइल प्रबंधित करें",
      hdrRemedies: "३८ प्राकृतिक बैच पुष्प-उपाय",
      itemVaultTitle: "मेरे पुष्प-उपाय सूत्र",
      itemVaultDesc: "अनलॉक किए गए ६-पुष्प फ़ॉर्मूले व व्यक्तिगत डोज़ियर",
      itemHistoryTitle: "परामर्श इतिहास",
      itemHistoryDesc: "पिछले सभी परामर्शों और रिपोर्टों का सुरक्षित संग्रह",
      itemDosageTitle: "३० मिली मिश्रण व सेवन विधि",
      itemDosageDesc: "टाटा 1mg या Homeomart से मंगाने व बनाने की विधि",
      hdrLibrary: "भारतीय मानसिक शांति व ज्योतिष संग्रह",
      itemGuidesTitle: "१०० भारतीय जीवन मार्गदर्शिकाएँ ↗",
      itemGuidesDesc: "साढ़ेसाती, पारिवारिक सीमाएँ, रात ३ बजे की चिंता व रिश्ते",
      itemProtocolsTitle: "गहन सोमैटिक प्रोटोकॉल ↗",
      itemProtocolsDesc: "कर्मिक, गेस्टाल्ट व भावनात्मक सीमाओं की रूपरेखा",
      itemFaqTitle: "सामान्य प्रश्न (FAQ) व SOMA·38",
      itemFaqDesc: "वैज्ञानिक आधार, सुरक्षा, अल्कोहल-मुक्त विकल्प व स्रोत",
      navAuth: "लॉग इन / साइन अप",
      navAccount: "मेरा खाता",
      navNew: "+ नया परामर्श",
      mobileMenu: "मेनू",
      wsConsult: "१. मन व कुंडली परामर्श",
      wsChart: "२. मेरी जन्म कुंडली",
      wsSynastry: "३. कुंडली मिलान",
      wsVault: "४. मेरे पुष्प-उपाय"
    },
    bn: {
      pillarFree: "✨ বিনামূল্যে পাঠ",
      pillarKundli: "🪐 কুণ্ডলী ও মিলন",
      pillarRemedies: "🌸 পুষ্প-উপায় ও ভল্ট",
      pillarLibrary: "📚 জ্ঞান ভাণ্ডার",
      hdrKundli: "লাহিড়ী বৈদিক জ্যোতিষ ও মিলন",
      itemChartTitle: "আমার জন্ম কুণ্ডলী ও গ্রহ চক্র",
      itemChartDesc: "সঠিক লাহিড়ী রাশি, ২৭ নক্ষত্র ও বর্তমান গোচর",
      itemSynastryTitle: "কুণ্ডলী মিলন ও সম্পর্ক বিশ্লেষণ",
      itemSynastryDesc: "চন্দ্র-থেকে-চন্দ্র সামঞ্জস্য ও দাম্পত্য বিশ্লেষণ",
      itemProfileTitle: "আমার কুণ্ডলী হাব ও সংরক্ষিত চার্ট",
      itemProfileDesc: "পরিবার ও সঙ্গীর জন্ম তথ্য সংরক্ষণ করুন",
      hdrRemedies: "৩৮ প্রাকৃতিক পুষ্প-উপায়",
      itemVaultTitle: "আমার পুষ্প-উপায় ফর্মুলা",
      itemVaultDesc: "আনলক করা ৬-ফুলের ফর্মুলা ও ডসিয়ার",
      itemHistoryTitle: "পরামর্শের ইতিহাস",
      itemHistoryDesc: "পূর্ববর্তী সকল পাঠ ও পরামর্শের সংগ্রহ",
      itemDosageTitle: "৩০ মিলি মিশ্রণ ও সেবন বিধি",
      itemDosageDesc: "Tata 1mg বা Homeomart থেকে অর্ডার ও তৈরির নিয়ম",
      hdrLibrary: "ভারতীয় মানসিক শান্তি ও জ্যোতিষ সংগ্রহ",
      itemGuidesTitle: "১০০ জীবন ও কর্ম গাইড ↗",
      itemGuidesDesc: "সাড়েসাতি, পারিবারিক সীমানা, রাত ৩টার দুশ্চিন্তা ও সম্পর্ক",
      itemProtocolsTitle: "গভীর সোম্যাটিক প্রোটোকল ↗",
      itemProtocolsDesc: "কর্মিক ও মানসিক ভারসাম্যের রূপরেখা",
      itemFaqTitle: "সাধারণ প্রশ্নাবলী (FAQ)",
      itemFaqDesc: "বৈজ্ঞানিক ভিত্তি, নিরাপত্তা ও অ্যালকোহল-মুক্ত বিকল্প",
      navAuth: "লগ ইন / সাইন আপ",
      navAccount: "আমার অ্যাকাউন্ট",
      navNew: "+ নতুন পাঠ",
      mobileMenu: "মেনু",
      wsConsult: "১. মন ও কুণ্ডলী পাঠ",
      wsChart: "২. আমার জন্ম কুণ্ডলী",
      wsSynastry: "৩. কুণ্ডলী মিলন",
      wsVault: "৪. আমার পুষ্প-উপায়"
    },
    te: {
      pillarFree: "✨ ఉచిత రీడింగ్",
      pillarKundli: "🪐 కుండలి & పొంతన",
      pillarRemedies: "🌸 పుష్ప-ఉపాయ & వాల్ట్",
      pillarLibrary: "📚 జ్ఞాన గ్రంథాలయం",
      hdrKundli: "లాహిరి వేద జ్యోతిష్యం & పొంతన",
      itemChartTitle: "నా జన్మ కుండలి & గ్రహ చక్రం",
      itemChartDesc: "లాహిరి రాశి, 27 నక్షత్రాలు & ప్రస్తుత గోచారం",
      itemSynastryTitle: "కుండలి పొంతన & సంబంధ విశ్లేషణ",
      itemSynastryDesc: "చంద్ర-చంద్ర సామరస్యం & వివాహ పొంతన",
      itemProfileTitle: "నా కుండలి హబ్ & సేవ్ చేసిన చార్టులు",
      itemProfileDesc: "కుటుంబం & భాగస్వామి జన్మ వివరాల నిర్వహణ",
      hdrRemedies: "38 సహజ బ్యాచ్ పుష్ప-ఉపాయాలు",
      itemVaultTitle: "నా పుష్ప-ఉపాయ ఫార్ములాలు",
      itemVaultDesc: "అన్‌లాక్ చేసిన 6-పూల ఫార్ములాలు & నివేదికలు",
      itemHistoryTitle: "సంప్రదింపుల చరిత్ర",
      itemHistoryDesc: "గత రీడింగులు మరియు నివేదికల ఆర్కైవ్",
      itemDosageTitle: "30ml తయారీ & మోతాదు మార్గదర్శి",
      itemDosageDesc: "Tata 1mg లేదా Homeomart ద్వారా ఆర్డర్ & తయారీ",
      hdrLibrary: "భారతీయ మానసిక శాంతి & జ్యోతిష్య నిధి",
      itemGuidesTitle: "100 భారతీయ జీవిత మార్గదర్శకాలు ↗",
      itemGuidesDesc: "ఏలినాటి శని, కుటుంబ సరిహద్దులు, 3 AM ఆలోచనలు",
      itemProtocolsTitle: "లోతైన సోమాటిక్ ప్రోటోకాల్స్ ↗",
      itemProtocolsDesc: "కర్మిక & భావోద్వేగ సమతుల్యత పద్ధతులు",
      itemFaqTitle: "తరచుగా అడిగే ప్రశ్నలు (FAQ)",
      itemFaqDesc: "శాస్త్రీయ ఆధారం, భద్రత & ఆల్కహాల్-లేని ఎంపికలు",
      navAuth: "లాగిన్ / సైన్ అప్",
      navAccount: "నా ఖాతా",
      navNew: "+ కొత్త రీడింగ్",
      mobileMenu: "మెనూ",
      wsConsult: "1. మనస్సు & కుండలి రీడింగ్",
      wsChart: "2. నా జన్మ కుండలి",
      wsSynastry: "3. కుండలి పొంతన",
      wsVault: "4. నా పుష్ప-ఉపాయాలు"
    },
    mr: {
      pillarFree: "✨ मोफत मार्गदर्शन",
      pillarKundli: "🪐 कुंडली व जुळणी",
      pillarRemedies: "🌸 पुष्प-उपाय व व्हॉल्ट",
      pillarLibrary: "📚 ज्ञान संग्रहालय",
      hdrKundli: "लाहिरी वैदिक ज्योतिष व जुळणी",
      itemChartTitle: "माझी जन्मकुंडली व ग्रहचक्र",
      itemChartDesc: "अचूक लाहिरी राशी, २७ नक्षत्रे व चालू गोचर",
      itemSynastryTitle: "कुंडली जुळणी व नातेसंबंध सुसंवाद",
      itemSynastryDesc: "चंद्र-ते-चंद्र सुसंवाद व विवाह विश्लेषण",
      itemProfileTitle: "माझे कुंडली हब व जतन केलेल्या कुंडल्या",
      itemProfileDesc: "कुटुंब व जोडीदाराच्या जन्मपत्रिका व्यवस्थापित करा",
      hdrRemedies: "३८ नैसर्गिक बॅच पुष्प-उपाय",
      itemVaultTitle: "माझे पुष्प-उपाय फॉर्म्युले",
      itemVaultDesc: "अनलॉक केलेले ६-फुलांचे उपाय व सखोल अहवाल",
      itemHistoryTitle: "सल्लामसलत इतिहास",
      itemHistoryDesc: "मागील सर्व निदान व अहवालांचा संग्रह",
      itemDosageTitle: "३० मिली मिश्रण व सेवन मार्गदर्शक",
      itemDosageDesc: "Tata 1mg किंवा Homeomart वरून मागवण्याची पद्धत",
      hdrLibrary: "मानसिक शांती व ज्योतिष ज्ञानकोश",
      itemGuidesTitle: "१०० भारतीय जीवन मार्गदर्शिका ↗",
      itemGuidesDesc: "साडेसाती, कौटुंबिक मर्यादा, रात्री ३ ची अस्वस्थता",
      itemProtocolsTitle: "सखोल सोमॅटिक प्रोटोकॉल्स ↗",
      itemProtocolsDesc: "कर्मिक व भावनिक सीमारेषा आराखडे",
      itemFaqTitle: "नेहमीचे प्रश्न (FAQ) व SOMA·38",
      itemFaqDesc: "शास्त्रीय आधार, सुरक्षितता व अल्कोहोल-मुक्त पर्याय",
      navAuth: "लॉग इन / साइन अप",
      navAccount: "माझे खाते",
      navNew: "+ नवीन मार्गदर्शन",
      mobileMenu: "मेनू",
      wsConsult: "१. मन व कुंडली मार्गदर्शन",
      wsChart: "२. माझी जन्मकुंडली",
      wsSynastry: "३. कुंडली जुळणी",
      wsVault: "४. माझे पुष्प-उपाय"
    },
    ta: {
      pillarFree: "✨ இலவச ஆலோசனை",
      pillarKundli: "🪐 ஜாதகம் & பொருத்தம்",
      pillarRemedies: "🌸 மலர் மருத்துவம் & வால்ட்",
      pillarLibrary: "📚 ஞான நூலகம்",
      hdrKundli: "லாஹிரி வேத ஜோதிடம் & பொருத்தம்",
      itemChartTitle: "என் ஜன்ம ஜாதகம் & கிரக சக்கரம்",
      itemChartDesc: "லாஹிரி ராசி, 27 நட்சத்திரங்கள் & கோட்சாரம்",
      itemSynastryTitle: "ஜாதகப் பொருத்தம் & உறவு பகுப்பாய்வு",
      itemSynastryDesc: "சந்திரன்-சந்திரன் இணக்கம் & திருமணப் பொருத்தம்",
      itemProfileTitle: "என் ஜாதக மையம் & சேமித்த ஜாதகங்கள்",
      itemProfileDesc: "குடும்பம் மற்றும் துணையின் ஜாதகங்களை நிர்வகிக்கவும்",
      hdrRemedies: "38 இயற்கை மலர் தீர்வுகள் (புஷ்ப உபாயம்)",
      itemVaultTitle: "என் மலர் மருந்து கலவைகள்",
      itemVaultDesc: "திறக்கப்பட்ட 6-மலர் மருந்துகள் & முழு அறிக்கைகள்",
      itemHistoryTitle: "ஆலோசனை வரலாறு",
      itemHistoryDesc: "முந்தைய ஆலோசனைகள் மற்றும் அறிக்கைகளின் தொகுப்பு",
      itemDosageTitle: "30ml கலவை & உட்கொள்ளும் முறை",
      itemDosageDesc: "Tata 1mg அல்லது Homeomart வழியாக பெறும் முறை",
      hdrLibrary: "இந்திய மன அமைதி & ஜோதிட களஞ்சியம்",
      itemGuidesTitle: "100 வாழ்க்கை வழிகாட்டிகள் ↗",
      itemGuidesDesc: "ஏழரை சனி, குடும்ப எல்லைகள், இரவு 3 மணி கவலை",
      itemProtocolsTitle: "ஆழ்ந்த சோமாட்டிக் நெறிமுறைகள் ↗",
      itemProtocolsDesc: "கர்ம மற்றும் உணர்ச்சி சமநிலை கட்டமைப்புகள்",
      itemFaqTitle: "அடிக்கடி கேட்கப்படும் கேள்விகள் (FAQ)",
      itemFaqDesc: "அறிவியல் அடிப்படை, பாதுகாப்பு & ஆல்கஹால் இல்லாதவை",
      navAuth: "உள்நுழை / பதிவு செய்",
      navAccount: "என் கணக்கு",
      navNew: "+ புதிய ஆலோசனை",
      mobileMenu: "பட்டியல்",
      wsConsult: "1. மனம் & ஜாதக ஆலோசனை",
      wsChart: "2. என் ஜன்ம ஜாதகம்",
      wsSynastry: "3. ஜாதகப் பொருத்தம்",
      wsVault: "4. என் மலர் மருந்துகள்"
    },
    gu: {
      pillarFree: "✨ નિઃશુલ્ક માર્ગદર્શન",
      pillarKundli: "🪐 કુંડળી અને મેળાપક",
      pillarRemedies: "🌸 પુષ્પ-ઉપાય અને વૉલ્ટ",
      pillarLibrary: "📚 જ્ઞાન પુસ્તકાલય",
      hdrKundli: "લાહિરી વૈદિક જ્યોતિષ અને મેળાપક",
      itemChartTitle: "મારી જન્મકુંડળી અને ગ્રહચક્ર",
      itemChartDesc: "સાચી લાહિરી રાશિ, ૨૭ નક્ષત્રો અને સક્રિય ગોચર",
      itemSynastryTitle: "કુંડળી મેળાપક અને સંબંધ સુમેળ",
      itemSynastryDesc: "ચંદ્ર-થી-ચંદ્ર સુસંગતતા અને લગ્ન વિશ્લેષણ",
      itemProfileTitle: "મારું કુંડળી હબ અને સાચવેલી કુંડળીઓ",
      itemProfileDesc: "પરિવાર અને જીવનસાથીની જન્મ વિગતો સાચવો",
      hdrRemedies: "૩૮ કુદરતી બેચ પુષ્પ-ઉપાય",
      itemVaultTitle: "મારા પુષ્પ-ઉપાય ફોર્મ્યુલા",
      itemVaultDesc: "અનલૉક કરેલા ૬-ફૂલોના ઉપાયો અને સંપૂર્ણ અહેવાલ",
      itemHistoryTitle: "માર્ગદર્શન ઇતિહાસ",
      itemHistoryDesc: "અગાઉના તમામ માર્ગદર્શન અને રિપોર્ટ્સનો સંગ્રહ",
      itemDosageTitle: "૩૦ મિલી મિશ્રણ અને સેવન માર્ગદર્શિકા",
      itemDosageDesc: "Tata 1mg અથવા Homeomart પરથી મંગાવવાની રીત",
      hdrLibrary: "ભારતીય માનસિક શાંતિ અને જ્યોતિષ સંગ્રહ",
      itemGuidesTitle: "૧૦૦ જીવન માર્ગદર્શિકાઓ ↗",
      itemGuidesDesc: "સાડાસાતી, પારિવારિક મર્યાદાઓ, રાત્રે ૩ વાગ્યાની ચિંતા",
      itemProtocolsTitle: "ઊંડા સોમેટિક પ્રોટોકોલ્સ ↗",
      itemProtocolsDesc: "કર્મિક અને ભાવનાત્મક સંતુલન માળખું",
      itemFaqTitle: "સામાન્ય પ્રશ્નો (FAQ) અને SOMA·38",
      itemFaqDesc: "વૈજ્ઞાનિક આધાર, સુરક્ષા અને આલ્કોહોલ-મુક્ત વિકલ્પો",
      navAuth: "લૉગ ઇન / સાઇન અપ",
      navAccount: "મારું ખાતું",
      navNew: "+ નવું માર્ગદર્શન",
      mobileMenu: "મેનૂ",
      wsConsult: "૧. મન અને કુંડળી માર્ગદર્શન",
      wsChart: "૨. મારી જન્મકુંડળી",
      wsSynastry: "૩. કુંડળી મેળાપક",
      wsVault: "૪. મારા પુષ્પ-ઉપાય"
    },
    kn: {
      pillarFree: "✨ ಉಚಿತ ಸಮಾಲೋಚನೆ",
      pillarKundli: "🪐 ಕುಂಡಲಿ & ಹೊಂದಾಣಿಕೆ",
      pillarRemedies: "🌸 ಪುಷ್ಪ-ಉಪಾಯ & ವಾಲ್ಟ್",
      pillarLibrary: "📚 ಜ್ಞಾನ ಗ್ರಂಥಾಲಯ",
      hdrKundli: "ಲಾಹಿರಿ ವೈದಿಕ ಜ್ಯೋತಿಷ್ಯ & ಹೊಂದಾಣಿಕೆ",
      itemChartTitle: "ನನ್ನ ಜನ್ಮ ಕುಂಡಲಿ & ಗ್ರಹ ಚಕ್ರ",
      itemChartDesc: "ಲಾಹಿರಿ ರಾಶಿ, 27 ನಕ್ಷತ್ರಗಳು & ಪ್ರಸ್ತುತ ಗೋಚಾರ",
      itemSynastryTitle: "ಕುಂಡಲಿ ಹೊಂದಾಣಿಕೆ & ಸಂಬಂಧ ವಿಶ್ಲೇಷಣೆ",
      itemSynastryDesc: "ಚಂದ್ರ-ಚಂದ್ರ ಸಾಮರಸ್ಯ & ವಿವಾಹ ಹೊಂದಾಣಿಕೆ",
      itemProfileTitle: "ನನ್ನ ಕುಂಡಲಿ ಹಬ್ & ಉಳಿಸಿದ ಚಾರ್ಟ್‌ಗಳು",
      itemProfileDesc: "ಕುಟುಂಬ ಮತ್ತು ಸಂಗಾತಿಯ ಜನ್ಮ ವಿವರಗಳನ್ನು ನಿರ್ವಹಿಸಿ",
      hdrRemedies: "38 ನೈಸರ್ಗಿಕ ಬ್ಯಾಚ್ ಪುಷ್ಪ-ಉಪಾಯಗಳು",
      itemVaultTitle: "ನನ್ನ ಪುಷ್ಪ-ಉಪಾಯ ಸೂತ್ರಗಳು",
      itemVaultDesc: "ಅನ್‌ಲಾಕ್ ಮಾಡಿದ 6-ಹೂವಿನ ಸೂತ್ರಗಳು & ವರದಿಗಳು",
      itemHistoryTitle: "ಸಮಾಲೋಚನೆ ಇತಿಹಾಸ",
      itemHistoryDesc: "ಹಿಂದಿನ ಎಲ್ಲಾ ಸಮಾಲೋಚನೆಗಳ ಸುರಕ್ಷಿತ ಸಂಗ್ರಹ",
      itemDosageTitle: "30ml ಮಿಶ್ರಣ & ಸೇವನೆ ಮಾರ್ಗದರ್ಶಿ",
      itemDosageDesc: "Tata 1mg ಅಥವಾ Homeomart ಮೂಲಕ ತರಿಸುವ ವಿಧಾನ",
      hdrLibrary: "ಭಾರತೀಯ ಮಾನಸಿಕ ಶಾಂತಿ & ಜ್ಯೋತಿಷ್ಯ ಸಂಗ್ರಹ",
      itemGuidesTitle: "100 ಜೀವನ ಮಾರ್ಗದರ್ಶಿಗಳು ↗",
      itemGuidesDesc: "ಸಾಡೇಸಾತಿ, ಕೌಟುಂಬಿಕ ಗಡಿಗಳು, ರಾತ್ರಿ 3 ಗಂಟೆಯ ಚಿಂತೆ",
      itemProtocolsTitle: "ಆಳವಾದ ಸೊಮ್ಯಾಟಿಕ್ ಪ್ರೋಟೋಕಾಲ್‌ಗಳು ↗",
      itemProtocolsDesc: "ಕರ್ಮಿಕ ಮತ್ತು ಭಾವನಾತ್ಮಕ ಸಮತೋಲನ ಚೌಕಟ್ಟುಗಳು",
      itemFaqTitle: "ಪದೇ ಪದೇ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳು (FAQ)",
      itemFaqDesc: "ವೈಜ್ಞಾನಿಕ ಆಧಾರ, ಸುರಕ್ಷತೆ & ಆಲ್ಕೋಹಾಲ್-ರಹಿತ ಆಯ್ಕೆಗಳು",
      navAuth: "ಲಾಗಿನ್ / ಸೈನ್ ಅಪ್",
      navAccount: "ನನ್ನ ಖಾತೆ",
      navNew: "+ ಹೊಸ ಸಮಾಲೋಚನೆ",
      mobileMenu: "ಮೆನು",
      wsConsult: "1. ಮನಸ್ಸು & ಕುಂಡಲಿ ಸಮಾಲೋಚನೆ",
      wsChart: "2. ನನ್ನ ಜನ್ಮ ಕುಂಡಲಿ",
      wsSynastry: "3. ಕುಂಡಲಿ ಹೊಂದಾಣಿಕೆ",
      wsVault: "4. ನನ್ನ ಪುಷ್ಪ-ಉಪಾಯಗಳು"
    },
    ml: {
      pillarFree: "✨ സൗജന്യ റീഡിംഗ്",
      pillarKundli: "🪐 ജാതകവും പൊരുത്തവും",
      pillarRemedies: "🌸 പുഷ്പ-ഉപായവും വോൾട്ടും",
      pillarLibrary: "📚 ജ്ഞാന ഗ്രന്ഥശാല",
      hdrKundli: "ലാഹിരി വേദ ജ്യോതിഷവും പൊരുത്തവും",
      itemChartTitle: "എന്റെ ജന്മകുണ്ഡലിയും ഗ്രഹചക്രവും",
      itemChartDesc: "ലാഹിരി രാശി, 27 നക്ഷത്രങ്ങൾ, നിലവിലെ ഗോചരം",
      itemSynastryTitle: "ജാതക പൊരുത്തവും ബന്ധ വിശകലനവും",
      itemSynastryDesc: "ചന്ദ്ര-ചന്ദ്ര പൊരുത്തവും വിവാഹ വിശകലനവും",
      itemProfileTitle: "എന്റെ കുണ്ഡലി ഹബ്ബും സേവ് ചെയ്ത ചാർട്ടുകളും",
      itemProfileDesc: "കുടുംബത്തിന്റെയും പങ്കാളിയുടെയും ജാതകങ്ങൾ സൂക്ഷിക്കുക",
      hdrRemedies: "38 പ്രകൃതിദത്ത ബാച്ച് പുഷ്പ-ഉപായങ്ങൾ",
      itemVaultTitle: "എന്റെ പുഷ്പ-ഉപായ ഫോർമുലകൾ",
      itemVaultDesc: "അൺലോക്ക് ചെയ്ത 6-പുഷ്പ ഫോർമുലകളും റിപ്പോർട്ടുകളും",
      itemHistoryTitle: "പരിശോധനാ ചരിത്രം",
      itemHistoryDesc: "മുൻകാല റീഡിംഗുകളുടെയും റിപ്പോർട്ടുകളുടെയും ശേഖരം",
      itemDosageTitle: "30ml മിശ്രിതവും ഉപയോഗക്രമവും",
      itemDosageDesc: "Tata 1mg അല്ലെങ്കിൽ Homeomart വഴി ഓർഡർ ചെയ്യേണ്ട വിധം",
      hdrLibrary: "ഭാരതീയ മാനസിക ശാന്തി & ജ്യോതിഷ ശേഖരം",
      itemGuidesTitle: "100 ജീവിത മാർഗ്ഗനിർദ്ദേശങ്ങൾ ↗",
      itemGuidesDesc: "ഏഴരശ്ശനി, കുടുംബ അതിരുകൾ, രാത്രി 3 മണിയിലെ ചിന്തകൾ",
      itemProtocolsTitle: "ആഴത്തിലുള്ള സൊമാറ്റിക് പ്രോട്ടോക്കോളുകൾ ↗",
      itemProtocolsDesc: "കർമ്മികവും വൈകാരികവുമായ സന്തുലിതാവസ്ഥ",
      itemFaqTitle: "പതിവ് ചോദ്യങ്ങൾ (FAQ)",
      itemFaqDesc: "ശാസ്ത്രീയ അടിത്തറ, സുരക്ഷ, ആൽക്കഹോൾ രഹിത വഴികൾ",
      navAuth: "ലോഗിൻ / സൈൻ അപ്പ്",
      navAccount: "എന്റെ അക്കൗണ്ട്",
      navNew: "+ പുതിയ റീഡിംഗ്",
      mobileMenu: "മെനു",
      wsConsult: "1. മനസ്സും കുണ്ഡലി റീഡിംഗും",
      wsChart: "2. എന്റെ ജന്മകുണ്ഡലി",
      wsSynastry: "3. ജാതക പൊരുത്തം",
      wsVault: "4. എന്റെ പുഷ്പ-ഉപായങ്ങൾ"
    },
    pa: {
      pillarFree: "✨ ਮੁਫ਼ਤ ਸਲਾਹ",
      pillarKundli: "🪐 ਕੁੰਡਲੀ ਅਤੇ ਮਿਲਾਨ",
      pillarRemedies: "🌸 ਪੁਸ਼ਪ-ਉਪਾਅ ਅਤੇ ਵਾਲਟ",
      pillarLibrary: "📚 ਗਿਆਨ ਲਾਇਬ੍ਰੇਰੀ",
      hdrKundli: "ਲਾਹਿਰੀ ਵੈਦਿਕ ਜੋਤਿਸ਼ ਅਤੇ ਮਿਲਾਨ",
      itemChartTitle: "ਮੇਰੀ ਜਨਮ ਕੁੰਡਲੀ ਅਤੇ ਗ੍ਰਹਿ ਚੱਕਰ",
      itemChartDesc: "ਸਹੀ ਲਾਹਿਰੀ ਰਾਸ਼ੀ, 27 ਨਕਸ਼ੱਤਰ ਅਤੇ ਮੌਜੂਦਾ ਗੋਚਰ",
      itemSynastryTitle: "ਕੁੰਡਲੀ ਮਿਲਾਨ ਅਤੇ ਰਿਸ਼ਤਾ ਵਿਸ਼ਲੇਸ਼ਣ",
      itemSynastryDesc: "ਚੰਦਰ-ਤੋਂ-ਚੰਦਰ ਤਾਲਮੇਲ ਅਤੇ ਵਿਆਹ ਅਨੁਕੂਲਤਾ",
      itemProfileTitle: "ਮੇਰਾ ਕੁੰਡਲੀ ਹੱਬ ਅਤੇ ਸੇਵ ਕੀਤੀਆਂ ਕੁੰਡਲੀਆਂ",
      itemProfileDesc: "ਪਰਿਵਾਰ ਅਤੇ ਜੀਵਨ ਸਾਥੀ ਦੇ ਜਨਮ ਵੇਰਵੇ ਸੰਭਾਲੋ",
      hdrRemedies: "38 ਕੁਦਰਤੀ ਬੈਚ ਪੁਸ਼ਪ-ਉਪਾਅ",
      itemVaultTitle: "ਮੇਰੇ ਪੁਸ਼ਪ-ਉਪਾਅ ਫਾਰਮੂਲੇ",
      itemVaultDesc: "ਅਨਲੌਕ ਕੀਤੇ 6-ਫੁੱਲਾਂ ਦੇ ਫਾਰਮੂਲੇ ਅਤੇ ਰਿਪੋਰਟਾਂ",
      itemHistoryTitle: "ਸਲਾਹ ਇਤਿહાਸ",
      itemHistoryDesc: "ਪਿਛਲੀਆਂ ਸਾਰੀਆਂ ਰੀਡਿੰਗਾਂ ਅਤੇ ਰਿਪੋਰਟਾਂ ਦਾ ਸੰਗ੍ਰਹਿ",
      itemDosageTitle: "30ml ਮਿਸ਼ਰਣ ਅਤੇ ਖੁਰਾਕ ਗਾਈਡ",
      itemDosageDesc: "Tata 1mg ਜਾਂ Homeomart ਰਾਹੀਂ ਮੰਗਵਾਉਣ ਦਾ ਤਰੀਕਾ",
      hdrLibrary: "ਭਾਰਤੀ ਮਾਨਸਿਕ ਸ਼ਾਂਤੀ ਅਤੇ ਜੋਤਿਸ਼ ਭੰਡਾਰ",
      itemGuidesTitle: "100 ਜੀਵਨ ਗਾਈਡਾਂ ↗",
      itemGuidesDesc: "ਸਾੜ੍ਹਸਤੀ, ਪਰਿਵਾਰਕ ਸੀਮਾਵਾਂ, ਰਾਤ 3 ਵਜੇ ਦੀ ਚਿੰਤਾ",
      itemProtocolsTitle: "ਡੂੰਘੇ ਸੋਮੈਟਿਕ ਪ੍ਰੋਟੋਕੋਲ ↗",
      itemProtocolsDesc: "ਕਰਮਿਕ ਅਤੇ ਭਾਵਨਾਤਮਕ ਸੰਤੁਲਨ ਢਾਂਚੇ",
      itemFaqTitle: "ਆਮ ਸਵਾਲ (FAQ) ਅਤੇ SOMA·38",
      itemFaqDesc: "ਵਿਗਿਆਨਕ ਆਧਾਰ, ਸੁਰੱਖਿਆ ਅਤੇ ਅਲਕੋਹਲ-ਮੁਕਤ ਵਿਕਲਪ",
      navAuth: "ਲੌਗ ਇਨ / ਸਾਈਨ ਅੱਪ",
      navAccount: "ਮੇਰਾ ਖਾਤਾ",
      navNew: "+ ਨਵੀਂ ਸਲਾਹ",
      mobileMenu: "ਮੇਨੂ",
      wsConsult: "1. ਮਨ ਅਤੇ ਕੁੰਡਲੀ ਸਲਾਹ",
      wsChart: "2. ਮੇਰੀ ਜਨਮ ਕੁੰਡਲੀ",
      wsSynastry: "3. ਕੁੰਡਲੀ ਮਿਲਾਨ",
      wsVault: "4. ਮੇਰੇ ਪੁਸ਼ਪ-ਉਪਾਅ"
    }
  };

  // Rich Page-Level UI Translations for index.html (merged over I18N.en)
  const PAGE_I18N_OVERRIDES = {
    hi: {
      langCode: "hi-IN",
      tagline: "SOMA·38 (सोम·३८) | वैदिक जन्म कुंडली, मानसिक शांति व ३८ प्राकृतिक पुष्प-उपाय",
      headlineHtml: "अपनी जन्म कुंडली व प्राकृतिक पुष्प-उपायों से पाएं सच्ची <span class=\"hero-em-badge\">मानसिक शांति</span>, रिश्तों की स्पष्टता और भीतर के तनाव से मुक्ति।",
      descHtml: "चाहे <strong>रात ३ बजे की ओवरथिंकिंग</strong> हो, परिवार का दबाव (<span class=\"quote-chip\">\"लोग क्या कहेंगे\"</span>), <strong>विवाह / रिश्ते की उलझन</strong>, या भारी <span class=\"astral-chip\">शनि / राहु</span> काल—<strong>SOMA·38</strong> आपकी सटीक <span class=\"kundli-chip\">लाहिरी वैदिक कुंडली</span> (<em>राशि व नक्षत्र</em>), गहन मनोवैज्ञानिक समझ और <strong>डॉ. बैच के ३८ प्राकृतिक पुष्प-उपायों</strong> (<span class=\"remedy-chip\">पुष्प-उपाय</span>) के संगम से मन को हल्का और शांत करता है।",
      intakeLabel: "🙏 आज आपके मन या हृदय पर क्या बोझ है? खुलकर लिखें (मन की बात)",
      intakePlaceholder: "हिन्दी, Hinglish या English में खुलकर लिखें—जैसे परिवार की अपेक्षाएँ, रात ३ बजे की बेचैनी, शादी/रिश्ते की उलझन, या कड़ी मेहनत के बाद भी करियर में रुकावट...",
      optinTitle: "🪐 अपनी जन्म कुंडली का विवरण जोड़ें (जन्म तिथि, समय व स्थान)",
      optinSub: "सटीक लाहिरी लग्न, चंद्र राशि, जन्म नक्षत्र और राहु-केतु / शनि गोचर की गणना के लिए।",
      birthDate: "📅 जन्म तिथि",
      birthTime: "⏰ जन्म समय",
      birthTimeOptional: "⏰ जन्म समय (वैकल्पिक)",
      birthCity: "📍 जन्म स्थान (शहर)",
      birthCityPlaceholder: "जैसे: मुंबई, दिल्ली, बेंगलुरु, पुणे, जयपुर, लखनऊ",
      btnSubmit: "🕉️ मेरी निःशुल्क कुंडली व मानसिक शांति रीडिंग प्राप्त करें (६० सेकंड) →",
      loading: "आपकी लाहिरी जन्म कुंडली (राशि, नक्षत्र, राहु-केतु व शनि) की गणना हो रही है...",
      chatLoading: "आपकी जन्म कुंडली व भावनात्मक स्थिति का विश्लेषण हो रहा है...",
      chatSessionTitle: "गोपनीय SOMA·38 मार्गदर्शन (१००% गुप्त)",
      chatInputPlaceholder: "आगे साझा करें या अपना प्रश्न पूछें...",
      btnSend: "भेजें",
      navAuth: "लॉग इन / साइन अप",
      navProfile: "मेरा कुंडली हब व सहेजी कुंडलियाँ",
      navSynastry: "कुंडली मिलान व संबंध",
      navVault: "मेरे पुष्प-उपाय",
      navNew: "+ नया परामर्श",
      authTitle: "SOMA·38 खाता पोर्टल",
      tabLogin: "लॉग इन",
      tabRegister: "नया खाता बनाएँ",
      authLoginSub: "अपनी सुरक्षित जन्म कुंडली, मिलान व परामर्श इतिहास खोलें।",
      authRegisterSub: "अपनी जन्म कुंडली और पुष्प-उपाय स्थायी रूप से सहेजने के लिए निःशुल्क खाता बनाएँ।",
      googleAuthLogin: "Google से आगे बढ़ें",
      googleAuthReg: "Google से खाता बनाएँ",
      whatsAppAuthLogin: "WhatsApp से लॉग इन करें",
      whatsAppAuthReg: "WhatsApp से खाता बनाएँ",
      lblLoginIdentifier: "ईमेल या मोबाइल नंबर",
      lblLoginPassword: "पासवर्ड",
      btnSubmitLogin: "लॉग इन करें",
      lblRegName: "आपका पूरा नाम",
      lblRegIdentifier: "ईमेल या मोबाइल नंबर",
      lblRegPassword: "पासवर्ड बनाएँ",
      btnSubmitReg: "खाता बनाएँ व आगे बढ़ें",
      chartTitle: "आपकी जन्म कुंडली व ग्रह विश्लेषण",
      synastryTitle: "कुंडली मिलान व संबंध सामंजस्य",
      vaultTitle: "आपके अनलॉक किए गए पुष्प-उपाय",
      historyTitle: "परामर्श इतिहास"
    },
    bn: {
      langCode: "bn-IN",
      tagline: "SOMA·38 (সোম·৩৮) | বৈদিক কুণ্ডলী, মানসিক শান্তি ও ৩৮ প্রাকৃতিক পুষ্প-উপায়",
      headlineHtml: "আপনার জন্ম কুণ্ডলী ও প্রাকৃতিক পুষ্প-উপায়ের মাধ্যমে পান <span class=\"hero-em-badge\">মানসিক শান্তি</span>, সম্পর্কের স্বচ্ছতা ও ভেতরের চাপ থেকে মুক্তি।",
      intakeLabel: "🙏 আজ আপনার মনে কীসের চাপ বা দুশ্চিন্তা চলছে? খুলে লিখুন",
      intakePlaceholder: "বাংলা, Hinglish বা English-এ লিখুন—যেমন পারিবারিক চাপ, রাত ৩টার দুশ্চিন্তা, বিবাহ বা সম্পর্কের বিভ্রান্তি, বা ক্যারিয়ারে স্থবিরতা...",
      optinTitle: "🪐 আপনার জন্ম কুণ্ডলীর তথ্য যোগ করুন (জন্ম তারিখ, সময় ও স্থান)",
      birthDate: "📅 জন্ম তারিখ",
      birthTimeOptional: "⏰ জন্ম সময় (ঐচ্ছিক)",
      birthCity: "📍 জন্মস্থান (শহর)",
      birthCityPlaceholder: "যেমন: কলকাতা, মুম্বাই, দিল্লি, বেঙ্গালুরু",
      btnSubmit: "🕉️ আমার বিনামূল্যে কুণ্ডলী ও মানসিক শান্তির পাঠ পান (৬০ সেকেন্ড) →",
      btnSend: "পাঠান",
      navAuth: "লগ ইন / সাইন আপ",
      navProfile: "আমার কুণ্ডলী হাব ও সংরক্ষিত চার্ট",
      navSynastry: "কুণ্ডলী মিলন ও সম্পর্ক",
      navVault: "আমার পুষ্প-উপায়",
      navNew: "+ নতুন পাঠ",
      authTitle: "SOMA·38 অ্যাকাউন্ট পোর্টাল",
      tabLogin: "লগ ইন",
      tabRegister: "অ্যাকাউন্ট তৈরি করুন",
      btnSubmitLogin: "লগ ইন করুন",
      btnSubmitReg: "অ্যাকাউন্ট তৈরি করুন",
      chartTitle: "আপনার জন্ম কুণ্ডলী ও গ্রহ বিশ্লেষণ",
      synastryTitle: "কুণ্ডলী মিলন ও সম্পর্ক সামঞ্জস্য",
      vaultTitle: "আপনার আনলক করা পুষ্প-উপায়",
      historyTitle: "পরামর্শের ইতিহাস"
    },
    te: {
      langCode: "te-IN",
      tagline: "SOMA·38 | వేద జన్మ కుండలి, మానసిక శాంతి & 38 సహజ పుష్ప-ఉపాయాలు",
      headlineHtml: "మీ జన్మ కుండలి & సహజ పుష్ప-ఉపాయాలతో <span class=\"hero-em-badge\">మానసిక శాంతి</span> పొందండి, సంబంధాల గందరగోళం & అంతర్గత ఒత్తిడిని తొలగించుకోండి.",
      intakeLabel: "🙏 ఈరోజు మీ మనసులో ఉన్న భారం లేదా ఆందోళనను స్వేచ్ఛగా పంచుకోండి",
      intakePlaceholder: "తెలుగు లేదా English లో రాయండి—కుటుంబ ఒత్తిడి, రాత్రి 3 గంటల ఆలోచనలు, వివాహ/సంబంధ సందేహాలు, లేదా కెరీర్ ఆటంకాలు...",
      optinTitle: "🪐 మీ జన్మ కుండలి వివరాలు జోడించండి (పుట్టిన తేదీ, సమయం & ప్రదేశం)",
      birthDate: "📅 పుట్టిన తేదీ",
      birthTimeOptional: "⏰ పుట్టిన సమయం (ఐచ్ఛికం)",
      birthCity: "📍 పుట్టిన ప్రదేశం (నగరం)",
      birthCityPlaceholder: "ఉదా: హైదరాబాద్, విశాఖపట్నం, విజయవాడ, బెంగళూరు",
      btnSubmit: "🕉️ నా ఉచిత కుండలి & మానసిక శాంతి రీడింగ్ పొందండి (60 సెకన్లు) →",
      btnSend: "పంపండి",
      navAuth: "లాగిన్ / సైన్ అప్",
      navProfile: "నా కుండలి హబ్ & సేవ్ చేసిన చార్టులు",
      navSynastry: "కుండలి పొంతన & సంబంధాలు",
      navVault: "నా పుష్ప-ఉపాయాలు",
      navNew: "+ కొత్త రీడింగ్",
      authTitle: "SOMA·38 ఖాతా పోర్టల్",
      tabLogin: "లాగిన్",
      tabRegister: "ఖాతా సృష్టించండి",
      btnSubmitLogin: "లాగిన్ చేయండి",
      btnSubmitReg: "ఖాతా సృష్టించండి",
      chartTitle: "మీ జన్మ కుండలి & గ్రహ విశ్లేషణ",
      synastryTitle: "కుండలి పొంతన & సంబంధ సామరస్యం",
      vaultTitle: "మీ పుష్ప-ఉపాయ ఫార్ములాలు",
      historyTitle: "సంప్రదింపుల చరిత్ర"
    },
    mr: {
      langCode: "mr-IN",
      tagline: "SOMA·38 | वैदिक जन्मकुंडली, मानसिक शांती व ३८ नैसर्गिक पुष्प-उपाय",
      headlineHtml: "तुमच्या जन्मकुंडली व नैसर्गिक पुष्प-उपायांनी मिळवा खरी <span class=\"hero-em-badge\">मानसिक शांती</span>, नात्यांमधील स्पष्टता आणि आतील ताणातून मुक्ती.",
      intakeLabel: "🙏 आज तुमच्या मनावर कोणते दडपण किंवा चिंता आहे? मोकळेपणाने लिहा",
      intakePlaceholder: "मराठी किंवा English मध्ये लिहा—कौटुंबिक अपेक्षा, रात्री ३ ची अस्वस्थता, विवाह/नातेसंबंध गोंधळ किंवा करिअरमधील अडथळे...",
      optinTitle: "🪐 तुमचा जन्मकुंडली तपशील जोडा (जन्मतारीख, वेळ व ठिकाण)",
      birthDate: "📅 जन्मतारीख",
      birthTimeOptional: "⏰ जन्मवेळ (पर्यायी)",
      birthCity: "📍 जन्मठिकाण (शहर)",
      birthCityPlaceholder: "उदा: मुंबई, पुणे, नागपूर, नाशिक, छत्रपती संभाजीनगर",
      btnSubmit: "🕉️ माझे मोफत कुंडली व मानसिक शांती मार्गदर्शन मिळवा (६० सेकंद) →",
      btnSend: "पाठवा",
      navAuth: "लॉग इन / साइन अप",
      navProfile: "माझे कुंडली हब व जतन केलेल्या कुंडल्या",
      navSynastry: "कुंडली जुळणी व नातेसंबंध",
      navVault: "माझे पुष्प-उपाय",
      navNew: "+ नवीन मार्गदर्शन",
      authTitle: "SOMA·38 खाते पोर्टल",
      tabLogin: "लॉग इन",
      tabRegister: "खाते तयार करा",
      btnSubmitLogin: "लॉग इन करा",
      btnSubmitReg: "खाते तयार करा",
      chartTitle: "तुमची जन्मकुंडली व ग्रह विश्लेषण",
      synastryTitle: "कुंडली जुळणी व नातेसंबंध सुसंवाद",
      vaultTitle: "तुमचे अनलॉक केलेले पुष्प-उपाय",
      historyTitle: "सल्लामसलत इतिहास"
    },
    ta: {
      langCode: "ta-IN",
      tagline: "SOMA·38 | வேத ஜாதகம், மன அமைதி & 38 இயற்கை மலர் தீர்வுகள்",
      headlineHtml: "உங்கள் ஜன்ம ஜாதகம் & இயற்கை மலர் தீர்வுகள் மூலம் <span class=\"hero-em-badge\">மன அமைதி</span>, உறவுத் தெளிவு மற்றும் மன அழுத்தத்திலிருந்து விடுதலை பெறுங்கள்.",
      intakeLabel: "🙏 இன்று உங்கள் மனதில் உள்ள பாரம் அல்லது குழப்பத்தை மனம் திறந்து பகிருங்கள்",
      intakePlaceholder: "தமிழ் அல்லது English-ல் எழுதவும்—குடும்ப எதிர்பார்ப்புகள், இரவு 3 மணி கவலை, திருமண/உறவு குழப்பம், அல்லது தொழில் தடைகள்...",
      optinTitle: "🪐 உங்கள் ஜன்ம ஜாதக விவரங்களைச் சேர்க்கவும் (பிறந்த தேதி, நேரம் & இடம்)",
      birthDate: "📅 பிறந்த தேதி",
      birthTimeOptional: "⏰ பிறந்த நேரம் (விருப்பத்தேர்வு)",
      birthCity: "📍 பிறந்த ஊர்",
      birthCityPlaceholder: "எ.கா: சென்னை, கோயம்புத்தூர், மதுரை, திருச்சி, பெங்களூரு",
      btnSubmit: "🕉️ என் இலவச ஜாதகம் & மன அமைதி ஆலோசனையைப் பெறுக (60 விநாடிகள்) →",
      btnSend: "அனுப்பு",
      navAuth: "உள்நுழை / பதிவு செய்",
      navProfile: "என் ஜாதக மையம் & சேமித்த ஜாதகங்கள்",
      navSynastry: "ஜாதகப் பொருத்தம் & உறவுகள்",
      navVault: "என் மலர் மருந்துகள்",
      navNew: "+ புதிய ஆலோசனை",
      authTitle: "SOMA·38 கணக்கு தளம்",
      tabLogin: "உள்நுழை",
      tabRegister: "கணக்கை உருவாக்கு",
      btnSubmitLogin: "உள்நுழைக",
      btnSubmitReg: "கணக்கை உருவாக்குக",
      chartTitle: "உங்கள் ஜன்ம ஜாதகம் & கிரக ஆய்வு",
      synastryTitle: "ஜாதகப் பொருத்தம் & உறவு இணக்கம்",
      vaultTitle: "உங்கள் மலர் மருந்து கலவைகள்",
      historyTitle: "ஆலோசனை வரலாறு"
    },
    gu: {
      langCode: "gu-IN",
      tagline: "SOMA·38 | વૈદિક જન્મકુંડળી, માનસિક શાંતિ અને ૩૮ કુદરતી પુષ્પ-ઉપાય",
      headlineHtml: "તમારી જન્મકુંડળી અને કુદરતી પુષ્પ-ઉપાયોથી મેળવો સાચી <span class=\"hero-em-badge\">માનસિક શાંતિ</span>, સંબંધોની સ્પષ્ટતા અને આંતરિક તણાવથી મુક્તિ.",
      intakeLabel: "🙏 આજે તમારા મન કે હૃદય પર શું ભાર છે? નિઃસંકોચ લખો",
      intakePlaceholder: "ગુજરાતી અથવા English માં લખો—પારિવારિક અપેક્ષાઓ, રાત્રે ૩ વાગ્યાની ચિંતા, લગ્ન/સંબંધની મૂંઝવણ અથવા કારકિર્દીમાં અવરોધ...",
      optinTitle: "🪐 તમારી જન્મકુંડળીની વિગતો ઉમેરો (જન્મ તારીખ, સમય અને સ્થળ)",
      birthDate: "📅 જન્મ તારીખ",
      birthTimeOptional: "⏰ જન્મ સમય (વૈકલ્પિક)",
      birthCity: "📍 જન્મ સ્થળ (શહેર)",
      birthCityPlaceholder: "દા.ત. અમદાવાદ, સુરત, વડોદરા, રાજકોટ, મુંબઈ",
      btnSubmit: "🕉️ મારું નિઃશુલ્ક કુંડળી અને માનસિક શાંતિ માર્ગદર્શન મેળવો (૬૦ સેકન્ડ) →",
      btnSend: "મોકલો",
      navAuth: "લૉગ ઇન / સાઇન અપ",
      navProfile: "મારું કુંડળી હબ અને સાચવેલી કુંડળીઓ",
      navSynastry: "કુંડળી મેળાપક અને સંબંધો",
      navVault: "મારા પુષ્પ-ઉપાય",
      navNew: "+ નવું માર્ગદર્શન",
      authTitle: "SOMA·38 એકાઉન્ટ પોર્ટલ",
      tabLogin: "લૉગ ઇન",
      tabRegister: "ખાતું બનાવો",
      btnSubmitLogin: "લૉગ ઇન કરો",
      btnSubmitReg: "ખાતું બનાવો",
      chartTitle: "તમારી જન્મકુંડળી અને ગ્રહ વિશ્લેષण",
      synastryTitle: "કુંડળી મેળાપક અને સંબંધ સુમેળ",
      vaultTitle: "તમારા અનલૉક કરેલા પુષ્પ-ઉપાય",
      historyTitle: "માર્ગદર્શન ઇતિહાસ"
    },
    kn: {
      langCode: "kn-IN",
      tagline: "SOMA·38 | ವೈದಿಕ ಜನ್ಮ ಕುಂಡಲಿ, ಮಾನಸಿಕ ಶಾಂತಿ & 38 ನೈಸರ್ಗಿಕ ಪುಷ್ಪ-ಉಪಾಯಗಳು",
      headlineHtml: "ನಿಮ್ಮ ಜನ್ಮ ಕುಂಡಲಿ & ನೈಸರ್ಗಿಕ ಪುಷ್ಪ-ಉಪಾಯಗಳಿಂದ ಪಡೆಯಿರಿ <span class=\"hero-em-badge\">ಮಾನಸಿಕ ಶಾಂತಿ</span>, ಸಂಬಂಧಗಳ ಸ್ಪಷ್ಟತೆ ಮತ್ತು ಆಂತರಿಕ ಒತ್ತಡದಿಂದ ಬಿಡುಗಡೆ.",
      intakeLabel: "🙏 ಇಂದು ನಿಮ್ಮ ಮನಸ್ಸಿನಲ್ಲಿರುವ ಭಾರ ಅಥವಾ ಚಿಂತೆಯನ್ನು ಮುಕ್ತವಾಗಿ ಹಂಚಿಕೊಳ್ಳಿ",
      intakePlaceholder: "ಕನ್ನಡ ಅಥವಾ English ನಲ್ಲಿ ಬರೆಯಿರಿ—ಕುಟುಂಬದ ಒತ್ತಡ, ರಾತ್ರಿ 3 ಗಂಟೆಯ ಯೋಚನೆಗಳು, ಮದುವೆ/ಸಂಬಂಧ ಗೊಂದಲ, ಅಥವಾ ವೃತ್ತಿ ಅಡೆತಡೆಗಳು...",
      optinTitle: "🪐 ನಿಮ್ಮ ಜನ್ಮ ಕುಂಡಲಿ ವಿವರಗಳನ್ನು ಸೇರಿಸಿ (ಜನ್ಮ ದಿನಾಂಕ, ಸಮಯ & ಸ್ಥಳ)",
      birthDate: "📅 ಜನ್ಮ ದಿನಾಂಕ",
      birthTimeOptional: "⏰ ಜನ್ಮ ಸಮಯ (ಐಚ್ಛಿಕ)",
      birthCity: "📍 ಜನ್ಮ ಸ್ಥಳ (ನಗರ)",
      birthCityPlaceholder: "ಉದಾ: ಬೆಂಗಳೂರು, ಮೈಸೂರು, ಮಂಗಳೂರು, ಹುಬ್ಬಳ್ಳಿ",
      btnSubmit: "🕉️ ನನ್ನ ಉಚಿತ ಕುಂಡಲಿ & ಮಾನಸಿಕ ಶಾಂತಿ ಸಮಾಲೋಚನೆ ಪಡೆಯಿರಿ (60 ಸೆಕೆಂಡು) →",
      btnSend: "ಕಳುಹಿಸಿ",
      navAuth: "ಲಾಗಿನ್ / ಸೈನ್ ಅಪ್",
      navProfile: "ನನ್ನ ಕುಂಡಲಿ ಹಬ್ & ಉಳಿಸಿದ ಚಾರ್ಟ್‌ಗಳು",
      navSynastry: "ಕುಂಡಲಿ ಹೊಂದಾಣಿಕೆ & ಸಂಬಂಧಗಳು",
      navVault: "ನನ್ನ ಪುಷ್ಪ-ಉಪಾಯಗಳು",
      navNew: "+ ಹೊಸ ಸಮಾಲೋಚನೆ",
      authTitle: "SOMA·38 ಖಾತೆ ಪೋರ್ಟಲ್",
      tabLogin: "ಲಾಗಿನ್",
      tabRegister: "ಖಾತೆ ರಚಿಸಿ",
      btnSubmitLogin: "ಲಾಗಿನ್ ಮಾಡಿ",
      btnSubmitReg: "ಖಾತೆ ರಚಿಸಿ",
      chartTitle: "ನಿಮ್ಮ ಜನ್ಮ ಕುಂಡಲಿ & ಗ್ರಹ ವಿಶ್ಲೇಷಣೆ",
      synastryTitle: "ಕುಂಡಲಿ ಹೊಂದಾಣಿಕೆ & ಸಂಬಂಧ ಸಾಮರಸ್ಯ",
      vaultTitle: "ನಿಮ್ಮ ಪುಷ್ಪ-ಉಪಾಯ ಸೂತ್ರಗಳು",
      historyTitle: "ಸಮಾಲೋಚನೆ ಇತಿಹಾಸ"
    },
    ml: {
      langCode: "ml-IN",
      tagline: "SOMA·38 | വേദ ജന്മകുണ്ഡലി, മാനസിക ശാന്തി & 38 പ്രകൃതിദത്ത പുഷ്പ-ഉപായങ്ങൾ",
      headlineHtml: "നിങ്ങളുടെ ജന്മകുണ്ഡലിയും പ്രകൃതിദത്ത പുഷ്പ-ഉപായങ്ങളും വഴി <span class=\"hero-em-badge\">മാനസിക ശാന്തി</span>, ബന്ധങ്ങളിലെ വ്യക്തത, ഉള്ളിലെ സമ്മർദ്ദത്തിൽ നിന്നുള്ള ആശ്വാസം എന്നിവ നേടുക.",
      intakeLabel: "🙏 ഇന്ന് നിങ്ങളുടെ മനസ്സിനെ അലട്ടുന്ന കാര്യം തുറന്നു പങ്കുവെക്കുക",
      intakePlaceholder: "മലയാളത്തിലോ English-ലോ എഴുതുക—കുടുംബ സമ്മർദ്ദം, രാത്രി 3 മണിയിലെ അമിത ചിന്ത, വിവാഹ/ബന്ധ സംശയങ്ങൾ, കരിയർ തടസ്സങ്ങൾ...",
      optinTitle: "🪐 നിങ്ങളുടെ ജന്മകുണ്ഡലി വിവരങ്ങൾ ചേർക്കുക (ജനന തീയതി, സമയം & സ്ഥലം)",
      birthDate: "📅 ജനന തീയതി",
      birthTimeOptional: "⏰ ജനന സമയം (ഐച്ഛികം)",
      birthCity: "📍 ജനന സ്ഥലം (നഗരം)",
      birthCityPlaceholder: "ഉദാ: കൊച്ചി, തിരുവനന്തപുരം, കോഴിക്കോട്, തൃശ്ശൂർ",
      btnSubmit: "🕉️ എന്റെ സൗജന്യ കുണ്ഡലി & മാനസിക ശാന്തി റീഡിംഗ് നേടുക (60 സെക്കൻഡ്) →",
      btnSend: "അയയ്ക്കുക",
      navAuth: "ലോഗിൻ / സൈൻ അപ്പ്",
      navProfile: "എന്റെ കുണ്ഡലി ഹബ്ബും സേവ് ചെയ്ത ചാർട്ടുകളും",
      navSynastry: "ജാതക പൊരുത്തവും ബന്ധങ്ങളും",
      navVault: "എന്റെ പുഷ്പ-ഉപായങ്ങൾ",
      navNew: "+ പുതിയ റീഡിംഗ്",
      authTitle: "SOMA·38 അക്കൗണ്ട് പോർട്ടൽ",
      tabLogin: "ലോഗിൻ",
      tabRegister: "അക്കൗണ്ട് സൃഷ്ടിക്കുക",
      btnSubmitLogin: "ലോഗിൻ ചെയ്യുക",
      btnSubmitReg: "അക്കൗണ്ട് സൃഷ്ടിക്കുക",
      chartTitle: "നിങ്ങളുടെ ജന്മകുണ്ഡലിയും ഗ്രഹ വിശകലനവും",
      synastryTitle: "ജാതക പൊരുത്തവും ബന്ധ സമന്വയവും",
      vaultTitle: "നിങ്ങളുടെ പുഷ്പ-ഉപായ ഫോർമുലകൾ",
      historyTitle: "പരിശോധനാ ചരിത്രം"
    },
    pa: {
      langCode: "pa-IN",
      tagline: "SOMA·38 | ਵੈਦਿਕ ਜਨਮ ਕੁੰਡਲੀ, ਮਾਨਸਿਕ ਸ਼ਾਂਤੀ ਅਤੇ 38 ਕੁਦਰਤੀ ਪੁਸ਼ਪ-ਉਪਾਅ",
      headlineHtml: "ਆਪਣੀ ਜਨਮ ਕੁੰਡਲੀ ਅਤੇ ਕੁਦਰਤੀ ਪੁਸ਼ਪ-ਉਪਾਵਾਂ ਨਾਲ ਪਾਓ ਸੱਚੀ <span class=\"hero-em-badge\">ਮਾਨਸਿਕ ਸ਼ਾਂਤੀ</span>, ਰਿਸ਼ਤਿਆਂ ਦੀ ਸਪੱਸ਼ਟਤਾ ਅਤੇ ਅੰਦਰੂਨੀ ਤਣਾਅ ਤੋਂ ਮੁਕਤੀ।",
      intakeLabel: "🙏 ਅੱਜ ਤੁਹਾਡੇ ਮਨ ਜਾਂ ਦਿਲ 'ਤੇ ਕੀ ਬੋਝ ਹੈ? ਖੁੱਲ੍ਹ ਕੇ ਲਿਖੋ",
      intakePlaceholder: "ਪੰਜਾਬੀ ਜਾਂ English ਵਿੱਚ ਲਿਖੋ—ਪਰਿਵਾਰਕ ਉਮੀਦਾਂ, ਰਾਤ 3 ਵਜੇ ਦੀ ਚਿੰਤਾ, ਵਿਆਹ/ਰਿਸ਼ਤੇ ਦੀ ਉਲਝਣ, ਜਾਂ ਕਰੀਅਰ ਵਿੱਚ ਰੁਕਾਵਟ...",
      optinTitle: "🪐 ਆਪਣੀ ਜਨਮ ਕੁੰਡਲੀ ਦੇ ਵੇਰਵੇ ਸ਼ਾਮਲ ਕਰੋ (ਜਨਮ ਮਿਤੀ, ਸਮਾਂ ਅਤੇ ਸਥਾਨ)",
      birthDate: "📅 ਜਨਮ ਮਿਤੀ",
      birthTimeOptional: "⏰ ਜਨਮ ਸਮਾਂ (ਵਿਕਲਪਿਕ)",
      birthCity: "📍 ਜਨਮ ਸਥਾਨ (ਸ਼ਹਿਰ)",
      birthCityPlaceholder: "ਜਿਵੇਂ: ਚੰਡੀਗੜ੍ਹ, ਅੰਮ੍ਰਿਤਸਰ, ਲੁਧਿਆਣਾ, ਜਲੰਧਰ, ਦਿੱਲੀ",
      btnSubmit: "🕉️ ਮੇਰੀ ਮੁਫ਼ਤ ਕੁੰਡਲੀ ਅਤੇ ਮਾਨਸਿਕ ਸ਼ਾਂਤੀ ਸਲਾਹ ਪ੍ਰਾਪਤ ਕਰੋ (60 ਸਕਿੰਟ) →",
      btnSend: "ਭੇਜੋ",
      navAuth: "ਲੌਗ ਇਨ / ਸਾਈਨ ਅੱਪ",
      navProfile: "ਮੇਰਾ ਕੁੰਡਲੀ ਹੱਬ ਅਤੇ ਸੇਵ ਕੀਤੀਆਂ ਕੁੰਡਲੀਆਂ",
      navSynastry: "ਕੁੰਡਲੀ ਮਿਲਾਨ ਅਤੇ ਰਿਸ਼ਤੇ",
      navVault: "ਮੇਰੇ ਪੁਸ਼ਪ-ਉਪਾਅ",
      navNew: "+ ਨਵੀਂ ਸਲਾਹ",
      authTitle: "SOMA·38 ਖਾਤਾ ਪੋਰਟਲ",
      tabLogin: "ਲੌਗ ਇਨ",
      tabRegister: "ਨਵਾਂ ਖਾਤਾ ਬਣਾਓ",
      btnSubmitLogin: "ਲੌਗ ਇਨ ਕਰੋ",
      btnSubmitReg: "ਖਾਤਾ ਬਣਾਓ",
      chartTitle: "ਤੁਹਾਡੀ ਜਨਮ ਕੁੰਡਲੀ ਅਤੇ ਗ੍ਰਹਿ ਵਿਸ਼ਲੇਸ਼ਣ",
      synastryTitle: "ਕੁੰਡਲੀ ਮਿਲਾਨ ਅਤੇ ਰਿਸ਼ਤਾ ਤਾਲਮੇਲ",
      vaultTitle: "ਤੁਹਾਡੇ ਅਨਲੌਕ ਕੀਤੇ ਪੁਸ਼ਪ-ਉਪਾਅ",
      historyTitle: "ਸਲਾਹ ਇਤਿਹਾਸ"
    }
  };

  function getStoredLang() {
    const raw = localStorage.getItem("soma_lang") || "en";
    if (LANG_CODES.includes(raw)) return raw;
    localStorage.setItem("soma_lang", "en");
    return "en";
  }

  function getStoredTheme() {
    return localStorage.getItem("soma_in_theme") || localStorage.getItem("soma_theme") || "light";
  }

  function setStoredTheme(next) {
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("soma_in_theme", next);
    localStorage.setItem("soma_theme", next);
    const btn = document.getElementById("themeToggle");
    if (btn) btn.textContent = next === "dark" ? "☀️" : "🌙";
    const legacyBtn = document.getElementById("themeBtn") || document.getElementById("btnThemeToggle");
    if (legacyBtn) legacyBtn.textContent = next === "dark" ? "☀️" : "🌙";
  }

  function populateLangSelect(selectEl, activeLang) {
    if (!selectEl) return;
    selectEl.innerHTML = SUPPORTED_LANGS.map(
      (l) => `<option value="${l.code}"${l.code === activeLang ? " selected" : ""}>${l.label}</option>`
    ).join("");
    selectEl.value = activeLang;
  }

  function applyNavbarLabels(lang) {
    const n = NAV_LABELS[lang] || NAV_LABELS.en;
    const langMeta = SUPPORTED_LANGS.find((l) => l.code === lang) || SUPPORTED_LANGS[0];
    document.documentElement.lang = langMeta.htmlLang;

    const setTxt = (id, val) => {
      const el = document.getElementById(id);
      if (el && val) el.textContent = val;
    };

    // Pillars & Headers
    setTxt("navTxtPillarFree", n.pillarFree);
    setTxt("navTxtPillarKundli", n.pillarKundli);
    setTxt("navTxtPillarRemedies", n.pillarRemedies);
    setTxt("navTxtPillarLibrary", n.pillarLibrary);
    setTxt("navHdrKundli", n.hdrKundli);
    setTxt("navHdrRemedies", n.hdrRemedies);
    setTxt("navHdrLibrary", n.hdrLibrary);

    // Dropdown Items
    setTxt("navTxtChartTitle", n.itemChartTitle);
    setTxt("navTxtChartDesc", n.itemChartDesc);
    setTxt("txtNavSynastry", n.itemSynastryTitle);
    setTxt("navTxtSynastryDesc", n.itemSynastryDesc);
    setTxt("txtNavProfile", n.itemProfileTitle);
    setTxt("navTxtProfileDesc", n.itemProfileDesc);

    setTxt("txtNavVault", n.itemVaultTitle);
    setTxt("navTxtVaultDesc", n.itemVaultDesc);
    setTxt("navTxtHistoryTitle", n.itemHistoryTitle);
    setTxt("navTxtHistoryDesc", n.itemHistoryDesc);
    setTxt("navTxtDosageTitle", n.itemDosageTitle);
    setTxt("navTxtDosageDesc", n.itemDosageDesc);

    setTxt("navTxtGuidesTitle", n.itemGuidesTitle);
    setTxt("navTxtGuidesDesc", n.itemGuidesDesc);
    setTxt("navTxtProtocolsTitle", n.itemProtocolsTitle);
    setTxt("navTxtProtocolsDesc", n.itemProtocolsDesc);
    setTxt("txtNavFaq", n.itemFaqTitle);
    setTxt("navTxtFaqDesc", n.itemFaqDesc);

    // Auth & Mobile & Workspace Tabs
    setTxt("btnNavAuth", n.navAuth);
    setTxt("btnNavAccountLink", n.navAccount);
    setTxt("btnNavNew", n.navNew);
    setTxt("navTxtMobileMenu", n.mobileMenu);

    // Mobile dropdown titles
    setTxt("mobTxtFreeTitle", n.pillarFree.replace(/^✨\s*/, ""));
    setTxt("mobTxtChartTitle", n.itemChartTitle);
    setTxt("mobTxtSynastryTitle", n.itemSynastryTitle);
    setTxt("mobTxtVaultTitle", n.itemVaultTitle);
    setTxt("mobTxtProfileTitle", n.itemProfileTitle);
    setTxt("mobTxtGuidesTitle", n.itemGuidesTitle);
    setTxt("mobTxtProtocolsTitle", n.itemProtocolsTitle);
    setTxt("mobTxtFaqTitle", n.itemFaqTitle);

    // Workspace tabs on index.html
    setTxt("txtWsConsult", n.wsConsult);
    setTxt("txtWsChart", n.wsChart);
    setTxt("txtWsSynastry", n.wsSynastry);
    setTxt("txtWsVault", n.wsVault);
  }

  function bindPopoverPositioning(rootEl) {
    const scope = rootEl || document;
    const supportsAnchorArea =
      typeof CSS !== "undefined" &&
      CSS.supports &&
      CSS.supports("position-area", "block-end span-inline-end");

    function positionNavPopover(popoverEl, triggerEl) {
      if (!popoverEl || !triggerEl || supportsAnchorArea) return;
      const rect = triggerEl.getBoundingClientRect();
      const popRect = popoverEl.getBoundingClientRect();
      const vw = document.documentElement.clientWidth;
      const vh = document.documentElement.clientHeight;
      let left = rect.left;
      if (left + popRect.width > vw - 12) {
        left = Math.max(12, rect.right - popRect.width);
      }
      let top = rect.bottom + 8;
      if (top + popRect.height > vh - 12 && rect.top - popRect.height - 8 > 12) {
        top = rect.top - popRect.height - 8;
      }
      popoverEl.style.left = `${Math.round(left)}px`;
      popoverEl.style.top = `${Math.round(top)}px`;
    }

    scope.querySelectorAll("[popovertarget]").forEach((btn) => {
      if (btn.dataset.somaPopoverBound === "1") return;
      btn.dataset.somaPopoverBound = "1";
      const targetId = btn.getAttribute("popovertarget");
      const pop = document.getElementById(targetId);
      if (!pop) return;
      pop.addEventListener("toggle", (e) => {
        if (e.newState === "open") {
          positionNavPopover(pop, btn);
        }
      });
    });
  }

  // Render pixel-identical Shared 4-Pillar Navbar on Secondary Pages (/blog, /protocols, /privacy, /terms, /cookies)
  function mountSharedSecondaryNavbar() {
    const mount = document.getElementById("soma38SharedNavbar");
    if (!mount) return;
    const activePillar = mount.getAttribute("data-active-pillar") || "library";
    const hasAuth = Boolean(localStorage.getItem("reset_auth_token"));

    mount.innerHTML = `
<nav class="nav-bar soma38-shared-nav" aria-label="Primary SOMA·38 Navigation">
  <div class="nav-brand-cluster">
    <a href="/" class="nav-logo" aria-label="SOMA·38 (सोम·३८) Home">
      <img src="/soma38_logo_horizontal.png" alt="SOMA·38 (सोम·३८)" class="nav-logo-img">
    </a>
  </div>

  <div class="nav-center-pillars">
    <a href="/" class="nav-trigger-btn${activePillar === "consult" ? " active-pillar" : ""}" id="btnNavConsultPillar">
      <span id="navTxtPillarFree">✨ Free Reading</span>
    </a>

    <button type="button" class="nav-trigger-btn${activePillar === "kundli" ? " active-pillar" : ""}" id="triggerNavKundli" popovertarget="navMenuKundli">
      <span id="navTxtPillarKundli">🪐 Kundli &amp; Match</span>
      <span class="nav-caret" aria-hidden="true">▾</span>
    </button>
    <div id="navMenuKundli" popover="auto" class="nav-popover-panel">
      <div class="nav-popover-header" id="navHdrKundli">Sidereal Jyotish &amp; Synastry</div>
      <a href="/?view=chart" class="nav-dropdown-item">
        <span class="nav-dropdown-icon">🪐</span>
        <span class="nav-dropdown-text">
          <span class="nav-dropdown-title" id="navTxtChartTitle">My Janma Kundli &amp; Graha Wheel</span>
          <span class="nav-dropdown-desc" id="navTxtChartDesc">True Lahiri Sidereal Rashi, 27 Nakshatras &amp; Active Transits</span>
        </span>
      </a>
      <a href="/?view=synastry" class="nav-dropdown-item">
        <span class="nav-dropdown-icon">💍</span>
        <span class="nav-dropdown-text">
          <span class="nav-dropdown-title" id="txtNavSynastry">Kundli Match &amp; Synastry</span>
          <span class="nav-dropdown-desc" id="navTxtSynastryDesc">Dual Bi-Wheel Compatibility, Moon-to-Moon &amp; Rishta Alchemy</span>
        </span>
      </a>
      <a href="/?view=profile" class="nav-dropdown-item">
        <span class="nav-dropdown-icon">👥</span>
        <span class="nav-dropdown-text">
          <span class="nav-dropdown-title" id="txtNavProfile">My Kundli Hub &amp; Saved Charts</span>
          <span class="nav-dropdown-desc" id="navTxtProfileDesc">Manage Family, Partner &amp; Personal Birth Profiles</span>
        </span>
      </a>
    </div>

    <button type="button" class="nav-trigger-btn${activePillar === "remedies" ? " active-pillar" : ""}" id="triggerNavRemedies" popovertarget="navMenuRemedies">
      <span id="navTxtPillarRemedies">🌸 Remedies &amp; Vault</span>
      <span class="nav-caret" aria-hidden="true">▾</span>
    </button>
    <div id="navMenuRemedies" popover="auto" class="nav-popover-panel">
      <div class="nav-popover-header" id="navHdrRemedies">38 Natural Pushpa Upaya</div>
      <a href="/?view=vault" class="nav-dropdown-item">
        <span class="nav-dropdown-icon">🌸</span>
        <span class="nav-dropdown-text">
          <span class="nav-dropdown-title" id="txtNavVault">My Flower Remedies</span>
          <span class="nav-dropdown-desc" id="navTxtVaultDesc">Permanent Vault of Unlocked 6-Flower Formulas &amp; Dossiers</span>
        </span>
      </a>
      <a href="/?view=history" class="nav-dropdown-item">
        <span class="nav-dropdown-icon">📖</span>
        <span class="nav-dropdown-text">
          <span class="nav-dropdown-title" id="navTxtHistoryTitle">Consultation History</span>
          <span class="nav-dropdown-desc" id="navTxtHistoryDesc">Chronological Archive of Past Readings &amp; Mirror Letters</span>
        </span>
      </a>
      <a href="/?view=compounding" class="nav-dropdown-item">
        <span class="nav-dropdown-icon">💧</span>
        <span class="nav-dropdown-text">
          <span class="nav-dropdown-title" id="navTxtDosageTitle">30ml Mixing &amp; Dosage Guide</span>
          <span class="nav-dropdown-desc" id="navTxtDosageDesc">How to Prepare &amp; Order via Tata 1mg or Homeomart India</span>
        </span>
      </a>
    </div>

    <button type="button" class="nav-trigger-btn${activePillar === "library" ? " active-pillar" : ""}" id="triggerNavLibrary" popovertarget="navMenuLibrary">
      <span id="navTxtPillarLibrary">📚 Wisdom Library</span>
      <span class="nav-caret" aria-hidden="true">▾</span>
    </button>
    <div id="navMenuLibrary" popover="auto" class="nav-popover-panel">
      <div class="nav-popover-header" id="navHdrLibrary">Indian Wellness &amp; Jyotish Archive</div>
      <a href="/blog" class="nav-dropdown-item">
        <span class="nav-dropdown-icon">📚</span>
        <span class="nav-dropdown-text">
          <span class="nav-dropdown-title" id="navTxtGuidesTitle">100 Indian Life Guides ↗</span>
          <span class="nav-dropdown-desc" id="navTxtGuidesDesc">Sade Sati, Parivar Boundaries, 3 AM Overthinking &amp; Rishta</span>
        </span>
      </a>
      <a href="/protocols" class="nav-dropdown-item">
        <span class="nav-dropdown-icon">📜</span>
        <span class="nav-dropdown-text">
          <span class="nav-dropdown-title" id="navTxtProtocolsTitle">Deep Somatic Protocols ↗</span>
          <span class="nav-dropdown-desc" id="navTxtProtocolsDesc">Clinical-Grade Karmic, Gestalt &amp; Boundary Frameworks</span>
        </span>
      </a>
      <a href="/?view=faq" class="nav-dropdown-item">
        <span class="nav-dropdown-icon">❓</span>
        <span class="nav-dropdown-text">
          <span class="nav-dropdown-title" id="txtNavFaq">FAQ &amp; About SOMA·38</span>
          <span class="nav-dropdown-desc" id="navTxtFaqDesc">Scientific Basis, Safety, Alcohol-Free Options &amp; Sourcing</span>
        </span>
      </a>
    </div>
  </div>

  <div class="nav-actions">
    <div class="controls-group">
      <select class="lang-select" id="langSelect" title="Language"></select>
      <button type="button" class="btn-theme-toggle" id="themeToggle" title="Switch Light / Dark Theme">🌙</button>
    </div>

    ${
      hasAuth
        ? `<div style="display:flex;align-items:center;gap:6px;">
             <a href="/?view=profile" class="btn-nav" id="btnNavAccountLink">My Account</a>
             <a href="/" class="btn-nav btn-nav-primary" id="btnNavNew">+ New Reading</a>
           </div>`
        : `<div style="display:flex;align-items:center;gap:6px;">
             <a href="/?auth=1" class="btn-nav btn-nav-primary" id="btnNavAuth">Log In / Sign Up</a>
           </div>`
    }

    <button type="button" class="btn-mobile-menu" id="triggerNavMobile" popovertarget="navMenuMobile">
      <span>☰</span>
      <span id="navTxtMobileMenu">Menu</span>
    </button>
    <div id="navMenuMobile" popover="auto" class="nav-popover-panel">
      <div class="nav-popover-header">SOMA·38</div>
      <a href="/" class="nav-dropdown-item">
        <span class="nav-dropdown-icon">✨</span>
        <span class="nav-dropdown-text"><span class="nav-dropdown-title" id="mobTxtFreeTitle">Free Reading</span></span>
      </a>
      <a href="/?view=chart" class="nav-dropdown-item">
        <span class="nav-dropdown-icon">🪐</span>
        <span class="nav-dropdown-text"><span class="nav-dropdown-title" id="mobTxtChartTitle">My Janma Kundli &amp; Graha Wheel</span></span>
      </a>
      <a href="/?view=synastry" class="nav-dropdown-item">
        <span class="nav-dropdown-icon">💍</span>
        <span class="nav-dropdown-text"><span class="nav-dropdown-title" id="mobTxtSynastryTitle">Kundli Match &amp; Synastry</span></span>
      </a>
      <a href="/?view=vault" class="nav-dropdown-item">
        <span class="nav-dropdown-icon">🌸</span>
        <span class="nav-dropdown-text"><span class="nav-dropdown-title" id="mobTxtVaultTitle">My Flower Remedies</span></span>
      </a>
      <a href="/?view=profile" class="nav-dropdown-item">
        <span class="nav-dropdown-icon">👥</span>
        <span class="nav-dropdown-text"><span class="nav-dropdown-title" id="mobTxtProfileTitle">My Kundli Hub &amp; Saved Charts</span></span>
      </a>
      <a href="/blog" class="nav-dropdown-item">
        <span class="nav-dropdown-icon">📚</span>
        <span class="nav-dropdown-text"><span class="nav-dropdown-title" id="mobTxtGuidesTitle">100 Indian Life Guides ↗</span></span>
      </a>
      <a href="/protocols" class="nav-dropdown-item">
        <span class="nav-dropdown-icon">📜</span>
        <span class="nav-dropdown-text"><span class="nav-dropdown-title" id="mobTxtProtocolsTitle">Deep Somatic Protocols ↗</span></span>
      </a>
      <a href="/?view=faq" class="nav-dropdown-item">
        <span class="nav-dropdown-icon">❓</span>
        <span class="nav-dropdown-text"><span class="nav-dropdown-title" id="mobTxtFaqTitle">FAQ &amp; About SOMA·38</span></span>
      </a>
    </div>
  </div>
</nav>`;

    const lang = getStoredLang();
    const selectEl = mount.querySelector("#langSelect");
    populateLangSelect(selectEl, lang);
    selectEl?.addEventListener("change", (e) => {
      const nextLang = e.target.value;
      if (!LANG_CODES.includes(nextLang)) return;
      localStorage.setItem("soma_lang", nextLang);
      applyNavbarLabels(nextLang);
      if (typeof window.setPolicyLang === "function") {
        window.setPolicyLang(nextLang === "pt" ? "pt" : "en");
      }
    });

    const themeBtn = mount.querySelector("#themeToggle");
    themeBtn?.addEventListener("click", () => {
      const curr = document.documentElement.getAttribute("data-theme") || "light";
      setStoredTheme(curr === "dark" ? "light" : "dark");
    });

    setStoredTheme(getStoredTheme());
    applyNavbarLabels(lang);
    bindPopoverPositioning(mount);
  }

  // Hydrate Primary SPA (index.html)
  function hydratePrimaryApp() {
    if (typeof window.I18N === "object" && window.I18N && window.I18N.en) {
      // Ensure clean SOMA·38 English defaults
      window.I18N.en.authTitle = "SOMA·38 Account Portal";
      window.I18N.en.navNew = "+ New Reading";

      // Register all 9 common Indian regional languages inheriting 100% of I18N.en keys
      Object.keys(PAGE_I18N_OVERRIDES).forEach((code) => {
        window.I18N[code] = Object.assign({}, window.I18N.en, PAGE_I18N_OVERRIDES[code]);
      });
    }

    const activeLang = getStoredLang();
    const selectEl = document.getElementById("langSelect");
    populateLangSelect(selectEl, activeLang);

    // Wrap global changeLanguage & applyLanguageUI so navbar pillars & workspace tabs always translate too
    const origApply = window.applyLanguageUI;
    if (typeof origApply === "function" && !origApply.__somaWrapped) {
      const wrappedApply = function () {
        origApply();
        const cur = getStoredLang();
        applyNavbarLabels(cur);
      };
      wrappedApply.__somaWrapped = true;
      window.applyLanguageUI = wrappedApply;
    }

    if (typeof window.changeLanguage === "function") {
      window.changeLanguage(activeLang);
    } else {
      applyNavbarLabels(activeLang);
    }
    setStoredTheme(getStoredTheme());
  }

  function boot() {
    if (!("popover" in HTMLElement.prototype)) {
      import("https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js").catch(() => {});
    }
    if (document.getElementById("soma38SharedNavbar")) {
      mountSharedSecondaryNavbar();
    } else {
      hydratePrimaryApp();
    }
  }

  window.SOMA38_SUPPORTED_LANGS = SUPPORTED_LANGS;
  window.SOMA38_APPLY_NAV_LABELS = applyNavbarLabels;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
