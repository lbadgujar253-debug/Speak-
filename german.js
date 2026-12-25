/* ==========================================================================
   LINGO German Course Data — A1 to C2 (Hindi Explanations & Script Support)
   ========================================================================== */

window.LINGO_GERMAN = {
  langCode: "de-DE",
  name: "German",
  hindiName: "जर्मन (Deutsch)",
  levels: [
    { id: "A1", label: "A1", hindi: "बिल्कुल शुरुआत (A0/A1)" },
    { id: "A2", label: "A2", hindi: "रोज़मर्रा जीवन" },
    { id: "B1", label: "B1", hindi: "स्वतंत्र बातचीत" },
    { id: "B2", label: "B2", hindi: "ऑफ़िस व पढ़ाई" },
    { id: "C1", label: "C1", hindi: "एडवांस्ड फ़्लुएंसी" },
    { id: "C2", label: "C2", hindi: "मास्टरी स्तर" }
  ],
  alphabet: [
    { l: "A", s: "आ" }, { l: "B", s: "बे" }, { l: "C", s: "त्से" }, { l: "D", s: "डे" },
    { l: "E", s: "ए" }, { l: "F", s: "एफ़" }, { l: "G", s: "गे" }, { l: "H", s: "हा" },
    { l: "I", s: "ई" }, { l: "J", s: "यॉट (य)" }, { l: "K", s: "का" }, { l: "L", s: "एल" },
    { l: "M", s: "एम" }, { l: "N", s: "एन" }, { l: "O", s: "ओ" }, { l: "P", s: "पे" },
    { l: "Q", s: "कू" }, { l: "R", s: "एर" }, { l: "S", s: "एस (ज़)" }, { l: "T", s: "टे" },
    { l: "U", s: "ऊ" }, { l: "V", s: "फ़ाओ (फ़)" }, { l: "W", s: "वे (व)" }, { l: "X", s: "इक्स" },
    { l: "Y", s: "इप्सिलॉन" }, { l: "Z", s: "त्सेट (त्स)" },
    { l: "Ä", s: "ऐ" }, { l: "Ö", s: "ओए (होंठ गोल)" }, { l: "Ü", s: "उई (ई बोलकर गोल होंठ)" }, { l: "ß", s: "एस-त्सेट (स)" }
  ],
  roadmap: [
    { level: "A1", goal: "Alphabet, greetings, numbers, apna parichay, café & basic sentences." },
    { level: "A2", goal: "Shopping, doctor visit, past tense (Perfekt), directions aur routine." },
    { level: "B1", goal: "Work life, opinions, travel problems, Nebensatz (weil/dass)." },
    { level: "B2", goal: "Professional emails, interviews, debates aur German news samajhna." },
    { level: "C1", goal: "Academic/corporate fluency, idioms aur nuanced presentations." },
    { level: "C2", goal: "Near-native mastery, literature, humor aur subtle expressions." }
  ],
  lessons: [
    {
      id: "de-a1-1",
      level: "A1",
      title: "Hallo! Greetings & Introductions",
      hindiTitle: "नमस्ते और अपना परिचय (A1 शुरुआत)",
      duration: "7 min",
      topic: "German A1 Greetings",
      summary: "जर्मनी में किसी से पहली बार मिलने पर बोलने वाले सबसे ज़रूरी वाक्य।",
      hindiTip: "जर्मन में बड़ों या अनजान लोगों से 'Sie' (आप) कहते हैं, और दोस्तों से 'du' (तुम)। जैसे: Wie heißen Sie? (आपका नाम क्या है?)",
      phrases: [
        { text: "Hallo! Guten Morgen.", pron: "हालो! गूटेन मॉर्गन।", hi: "नमस्ते! सुप्रभात।" },
        { text: "Guten Tag!", pron: "गूटेन टाग!", hi: "नमस्कार! (दोपहर)" },
        { text: "Wie geht es Ihnen?", pron: "वी गेट एस ईनेन?", hi: "आप कैसे हैं? (सम्मान से)" },
        { text: "Mir geht es gut, danke.", pron: "मीयर गेट एस गूट, डाँके।", hi: "मैं ठीक हूँ, धन्यवाद।" },
        { text: "Ich heiße Rahul.", pron: "इख़ हाइसे राहुल।", hi: "मेरा नाम राहुल है।" },
        { text: "Tschüss! / Auf Wiedersehen!", pron: "च्यूस! / आउफ़ वीडरज़ेन!", hi: "बाय! / फिर मिलेंगे! (formal)" }
      ],
      dialogue: [
        { speaker: "A", text: "Hallo! Ich heiße Anna. Wie heißt du?", hi: "हेलो! मेरा नाम एना है। तुम्हारा नाम क्या है?" },
        { speaker: "B", text: "Hallo Anna! Ich heiße Rahul. Freut mich!", hi: "हेलो एना! मेरा नाम राहुल है। मिलकर खुशी हुई!" }
      ]
    },
    {
      id: "de-a1-2",
      level: "A1",
      title: "Numbers, Days & Months",
      hindiTitle: "गिनती, दिन और महीने",
      duration: "8 min",
      topic: "German Numbers & Time",
      summary: "उम्र, फोन नंबर, समय और तारीख बताने के लिए 1-10 गिनती और हफ्ते के दिन।",
      hindiTip: "जर्मन में 'W' को 'व' (wie = वी) और 'V' को 'फ़' (vier = फ़ीयर) पढ़ते हैं। 'Z' को 'त्स' (zwei = त्स्वाइ) बोलते हैं!",
      phrases: [
        { text: "eins, zwei, drei, vier, fünf", pron: "आइन्स, त्स्वाइ, ड्राइ, फ़ीयर, फ़्यून्फ़", hi: "1, 2, 3, 4, 5" },
        { text: "sechs, sieben, acht, neun, zehn", pron: "ज़ेक्स, ज़ीबेन, आख़्ट, नॉइन, त्सेन", hi: "6, 7, 8, 9, 10" },
        { text: "Montag, Dienstag, Mittwoch, Donnerstag", pron: "मॉनटाग, डीन्सटाग, मिटवॉख़, डॉनर्सटाग", hi: "सोमवार, मंगलवार, बुधवार, गुरुवार" },
        { text: "Freitag, Samstag, Sonntag", pron: "फ़्राइटाग, ज़ाम्सटाग, ज़ॉनटाग", hi: "शुक्रवार, शनिवार, रविवार" },
        { text: "Januar, Februar, März, April", pron: "यानूआर, फ़ेब्रुआर, मेर्ट्स, आप्रिल", hi: "जनवरी, फ़रवरी, मार्च, अप्रैल" }
      ],
      dialogue: [
        { speaker: "A", text: "Welcher Tag ist heute?", hi: "आज कौन-सा दिन है?" },
        { speaker: "B", text: "Heute ist Montag.", hi: "आज सोमवार है।" }
      ]
    },
    {
      id: "de-a1-3",
      level: "A1",
      title: "Simple Grammar in Hindi: der, die, das",
      hindiTitle: "आसान हिंदी में: der, die, das क्या है?",
      duration: "7 min",
      topic: "German Articles",
      summary: "बिना रटे जर्मन articles की सबसे आसान शुरुआत।",
      hindiTip: "जर्मन में हर noun का gender होता है: der = पुरुष (masculine), die = स्त्री (feminine) और plural भी, das = नपुंसक (neutral)। नियम: नए शब्द हमेशा article के साथ याद करें — जैसे 'das Wasser' (पानी), न कि सिर्फ़ 'Wasser'!",
      phrases: [
        { text: "der Mann / der Kaffee", pron: "डेयर मान / डेयर काफ़े", hi: "आदमी / कॉफ़ी (masculine)" },
        { text: "die Frau / die Milch", pron: "डी फ़्राउ / डी मिल्ख़", hi: "महिला / दूध (feminine)" },
        { text: "das Kind / das Wasser", pron: "डास किंड / डास वासर", hi: "बच्चा / पानी (neutral)" },
        { text: "Ich trinke gern Kaffee.", pron: "इख़ ट्रिंके गेर्न काफ़े।", hi: "मुझे कॉफ़ी पीना पसंद है।" }
      ],
      dialogue: [
        { speaker: "A", text: "Möchtest du Wasser oder Tee?", hi: "क्या तुम पानी लोगे या चाय?" },
        { speaker: "B", text: "Ein Wasser, bitte!", hi: "एक पानी, कृपया!" }
      ]
    },
    {
      id: "de-a2-1",
      level: "A2",
      title: "Einkaufen & Im Café (Shopping)",
      hindiTitle: "खरीदारी और कैफ़े में बातचीत",
      duration: "8 min",
      topic: "German Daily Conversation",
      summary: "दुकान पर दाम पूछना और विनम्रता से ऑर्डर देना।",
      hindiTip: "'Ich möchte...' (मैं लेना चाहूँगा) किसी भी चीज़ का ऑर्डर देने का सबसे polite और आसान तरीका है।",
      phrases: [
        { text: "Wie viel kostet das?", pron: "वी फ़ील कॉस्टेट डास?", hi: "इसकी कीमत कितनी है?" },
        { text: "Ich möchte einen Tee, bitte.", pron: "इख़ म्यॉख़्टे आइनेन टे, बिटे।", hi: "मुझे एक चाय चाहिए, कृपया।" },
        { text: "Die Rechnung, bitte!", pron: "डी रेख़नुंग, बिटे!", hi: "बिल दे दीजिए, कृपया!" }
      ],
      dialogue: [
        { speaker: "Kellner", text: "Was möchten Sie trinken?", hi: "आप क्या पीना चाहेंगे?" },
        { speaker: "Sie", text: "Einen Apfelsaft, bitte.", hi: "एक सेब का जूस, कृपया।" }
      ]
    },
    {
      id: "de-b1-1",
      level: "B1",
      title: "Gründe nennen mit 'weil' (Giving Reasons)",
      hindiTitle: "'क्योंकि' (weil) के साथ कारण बताना",
      duration: "9 min",
      topic: "German Sentence Structure",
      summary: "अपनी बात के पीछे कारण जोड़कर ज़्यादा natural जर्मन बोलना।",
      hindiTip: "जर्मन का Golden Rule: जैसे ही वाक्य में 'weil' (क्योंकि) आता है, क्रिया (verb) एकदम वाक्य के आख़िर में चली जाती है! उदा.: Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.",
      phrases: [
        { text: "Ich lerne Deutsch, weil ich nach Berlin gehen möchte.", pron: "इख़ लेर्ने डॉइच, वाइल इख़ नाख़ बर्लिन गेएन म्यॉख़्टे।", hi: "मैं जर्मन सीख रहा हूँ क्योंकि मैं बर्लिन जाना चाहता हूँ।" },
        { text: "Meiner Meinung nach ist das eine gute Idee.", pron: "माइनर माइनूंग नाख़ इस्ट डास आइने गूटे इडे।", hi: "मेरी राय में यह एक अच्छा विचार है।" }
      ],
      dialogue: [
        { speaker: "A", text: "Warum kommst du heute später?", hi: "आज तुम देर से क्यों आ रहे हो?" },
        { speaker: "B", text: "Weil der Zug Verspätung hat.", hi: "क्योंकि ट्रेन लेट है।" }
      ]
    },
    {
      id: "de-b2-1",
      level: "B2",
      title: "Im Beruf & Vorstellungsgespräch",
      hindiTitle: "नौकरी और इंटरव्यू में जर्मन",
      duration: "10 min",
      topic: "German Professional",
      summary: "ज़्यादा औपचारिक (formal) और कार्यस्थल के लिए उपयुक्त वाक्य।",
      hindiTip: "B2 स्तर पर कनेक्टर्स का इस्तेमाल ज़रूरी है: obwohl (हालाँकि), trotzdem (फिर भी), deshalb (इसलिए)।",
      phrases: [
        { text: "Ich habe drei Jahre Erfahrung in diesem Bereich.", pron: "इख़ हाबे ड्राइ यारे एरफ़ारूंग इन डीज़म बेराइख़।", hi: "मुझे इस क्षेत्र में तीन साल का अनुभव है।" },
        { text: "Obwohl die Aufgabe schwierig war, haben wir sie rechtzeitig erledigt.", pron: "ऑबवोल डी आउफ़गाबे श्विरिग वार, हाबेन वीयर ज़ी रेख़्ट्ज़ाइटिग एरलेडिग्ट।", hi: "हालाँकि काम मुश्किल था, हमने इसे समय पर पूरा किया।" }
      ],
      dialogue: [
        { speaker: "Chef", text: "Können Sie das Projekt bis Freitag vorstellen?", hi: "क्या आप शुक्रवार तक प्रोजेक्ट प्रस्तुत कर सकते हैं?" },
        { speaker: "Sie", text: "Ja, ich bereite die Präsentation gern vor.", hi: "जी, मैं ख़ुशी से प्रेज़ेंटेशन तैयार कर दूँगा।" }
      ]
    },
    {
      id: "de-c1-1",
      level: "C1",
      title: "Präzise Argumentation (Academic & Business)",
      hindiTitle: "तर्कसंगत और सटीक अभिव्यक्ति",
      duration: "11 min",
      topic: "German Advanced",
      summary: "C1 स्तर पर निष्पक्ष व औपचारिक भाषा का उपयोग।",
      hindiTip: "C1 में 'es ist wichtig' की बजाय 'es empfiehlt sich' या 'es liegt auf der Hand' जैसे सटीक expressions अपनाएँ।",
      phrases: [
        { text: "Es liegt auf der Hand, dass regelmäßige Praxis entscheidend ist.", pron: "एस लीक्ट आउफ़ डेयर हांड, डास रेगेलमैसिगे प्राक्सिस एंटशाइडेंड इस्ट।", hi: "यह बिल्कुल साफ़ है कि नियमित अभ्यास निर्णायक है।" },
        { text: "Zusammenfassend lässt sich festhalten, dass wir gut vorankommen.", pron: "त्सुज़ामेनफ़ासेंड लेस्ट ज़िख़ फ़ेस्टहाल्टेन, डास वीयर गूट फ़ोरआनकॉमेन।", hi: "सारांश में कहा जा सकता है कि हम अच्छी प्रगति कर रहे हैं।" }
      ],
      dialogue: [
        { speaker: "A", text: "Wie bewerten Sie die aktuelle Entwicklung?", hi: "आप मौजूदा विकास का मूल्यांकन कैसे करते हैं?" },
        { speaker: "B", text: "Insgesamt positiv, wenngleich wir einige Risiken beachten sollten.", hi: "कुल मिलाकर सकारात्मक, हालाँकि हमें कुछ जोखिमों पर ध्यान देना चाहिए।" }
      ]
    },
    {
      id: "de-c2-1",
      level: "C2",
      title: "Stilistische Feinheiten & Redewendungen",
      hindiTitle: "मुहावरे और सूक्ष्म भाषा-शैली (C2)",
      duration: "12 min",
      topic: "German Mastery",
      summary: "Native जर्मन बोलने वालों की तरह सूक्ष्म भाव और मुहावरे समझना।",
      hindiTip: "C2 का उद्देश्य हर कठिन शब्द रटना नहीं, बल्कि tone, humor और सांस्कृतिक संदर्भ को स्वाभाविक रूप से पकड़ना है।",
      phrases: [
        { text: "Das bringt es genau auf den Punkt.", pron: "डास ब्रिंग्ट एस गेनाउ आउफ़ डेन पुंक्ट।", hi: "इसने बात को बिल्कुल सही निशाने पर रखा है।" },
        { text: "Übung macht den Meister.", pron: "उइबुंग माख़्ट डेन माइस्टर।", hi: "अभ्यास ही इंसान को निपुण बनाता है।" }
      ],
      dialogue: [
        { speaker: "A", text: "Du sprichst ja mittlerweile fließend Deutsch!", hi: "तुम तो अब एकदम फ़र्राटेदार जर्मन बोलते हो!" },
        { speaker: "B", text: "Danke! Ohne tägliches Sprechen hätte ich das nicht geschafft.", hi: "धन्यवाद! रोज़ बोलने के बिना यह संभव नहीं होता।" }
      ]
    }
  ]
};
