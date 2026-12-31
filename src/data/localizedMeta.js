/**
 * Localized chapter titles, subtitles, and verse theme pills (tags).
 * English defaults come directly from `src/data/chapters.json`.
 * All other languages fall back gracefully to English for any missing entry.
 */
export const LOCALIZED_META = {
  hi: {
    chapters: {
      1: { title: 'अर्जुनविषादयोग', subtitle: 'अर्जुन का संदेह और विषाद' },
      2: { title: 'सांख्ययोग', subtitle: 'तत्त्वज्ञान का मार्ग' },
      3: { title: 'कर्मयोग', subtitle: 'निष्काम कर्म का मार्ग' },
      4: { title: 'ज्ञानकर्मसंन्यासयोग', subtitle: 'ज्ञान और कर्म का समन्वय' },
      5: { title: 'कर्मसंन्यासयोग', subtitle: 'संन्यास और कर्म का योग' },
      6: { title: 'ध्यानयोग', subtitle: 'ध्यान और आत्मसंयम' },
      7: { title: 'ज्ञानविज्ञानयोग', subtitle: 'ज्ञान और अनुभव' },
      8: { title: 'अक्षरब्रह्मयोग', subtitle: 'शाश्वत ब्रह्म का मार्ग' },
      9: { title: 'राजविद्याराजगुह्ययोग', subtitle: 'परम विद्या और रहस्य' },
      10: { title: 'विभूतियोग', subtitle: 'ईश्वर की अनंत विभूतियाँ' },
      11: { title: 'विश्वरूपदर्शनयोग', subtitle: 'विराट् स्वरूप का दर्शन' },
      12: { title: 'भक्तियोग', subtitle: 'भक्ति का मार्ग' },
      13: { title: 'क्षेत्रक्षेत्रज्ञविभागयोग', subtitle: 'क्षेत्र और क्षेत्रज्ञ का विवेक' },
      14: { title: 'गुणत्रयविभागयोग', subtitle: 'तीनों गुणों का बोध' },
      15: { title: 'पुरुषोत्तमयोग', subtitle: 'परम पुरुष का योग' },
      16: { title: 'दैवासुरसम्पद्विभागयोग', subtitle: 'दैवी और आसुरी स्वभाव' },
      17: { title: 'श्रद्धात्रयविभागयोग', subtitle: 'तीन प्रकार की श्रद्धा' },
      18: { title: 'मोक्षसंन्यासयोग', subtitle: 'त्याग और समर्पण की सिद्धि' },
    },
    tags: {
      "Arjuna's Dilemma": 'अर्जुन का संदेह',
      'Transcendental Knowledge': 'तत्त्वज्ञान',
      Impermanence: 'नश्वरता',
      Stillness: 'स्थिरता',
      Detachment: 'अनासक्ति',
      Balance: 'समत्व',
      Mindfulness: 'सजगता',
      'Path of Selfless Service': 'निष्काम कर्म',
      Authenticity: 'प्रामाणिकता',
      'Path of Knowledge and the Disciplines of Action': 'ज्ञान और कर्म',
      Purpose: 'उद्देश्य',
      'Path of Renunciation': 'त्याग का मार्ग',
      'Path of Meditation': 'ध्यान का मार्ग',
      'Self-Belief': 'आत्मविश्वास',
      Focus: 'एकाग्रता',
      'Self-Knowledge and Enlightenment': 'आत्मज्ञान',
      'Path of the Eternal God': 'शाश्वत मार्ग',
      'Yoga through the King of Sciences': 'परम विद्या',
      'Yoga through Appreciating the Infinite Opulences of God': 'दिव्य विभूतियाँ',
      'Yoga through Beholding the Cosmic Form of God': 'विश्वरूप दर्शन',
      'The Yoga of Devotion': 'भक्तियोग',
      Peace: 'शांति',
      'Yoga through Distinguishing the Field and the Knower of the Field': 'क्षेत्र-क्षेत्रज्ञ विवेक',
      'Yoga through Understanding the Three Modes of Material Nature': 'त्रिगुण बोध',
      'The Yoga of the Supreme Divine Personality': 'पुरुषोत्तम योग',
      'Yoga through Discerning the Divine and Demoniac Natures': 'दैवी-आसुरी विवेक',
      'Yoga through Discerning the Three Divisions of Faith': 'श्रद्धा का विवेक',
      'Yoga through the Perfection of Renunciation and Surrender': 'मोक्ष व समर्पण',
      Surrender: 'समर्पण',
    },
  },

  sa: {
    chapters: {
      1: { title: 'अर्जुनविषादयोगः', subtitle: 'अर्जुनस्य विषादः' },
      2: { title: 'साङ्ख्ययोगः', subtitle: 'तत्त्वज्ञानयोगः' },
      3: { title: 'कर्मयोगः', subtitle: 'निष्कामकर्मयोगः' },
      4: { title: 'ज्ञानकर्मसंन्यासयोगः', subtitle: 'ज्ञानकर्मसमन्वयः' },
      5: { title: 'कर्मसंन्यासयोगः', subtitle: 'संन्यासयोगः' },
      6: { title: 'ध्यानयोगः', subtitle: 'आत्मसंयमयोगः' },
      7: { title: 'ज्ञानविज्ञानयोगः', subtitle: 'ज्ञानविज्ञानम्' },
      8: { title: 'अक्षरब्रह्मयोगः', subtitle: 'अक्षरब्रह्मप्राप्तिः' },
      9: { title: 'राजविद्याराजगुह्ययोगः', subtitle: 'राजविद्यायोगः' },
      10: { title: 'विभूतियोगः', subtitle: 'ईश्वरविभूतयः' },
      11: { title: 'विश्वरूपदर्शनयोगः', subtitle: 'विश्वरूपदर्शनम्' },
      12: { title: 'भक्तियोगः', subtitle: 'भक्तिमार्गः' },
      13: { title: 'क्षेत्रक्षेत्रज्ञविभागयोगः', subtitle: 'क्षेत्रक्षेत्रज्ञविवेकः' },
      14: { title: 'गुणत्रयविभागयोगः', subtitle: 'गुणत्रयबोधः' },
      15: { title: 'पुरुषोत्तमयोगः', subtitle: 'पुरुषोत्तमप्राप्तिः' },
      16: { title: 'दैवासुरसम्पद्विभागयोगः', subtitle: 'दैवासुरविवेकः' },
      17: { title: 'श्रद्धात्रयविभागयोगः', subtitle: 'श्रद्धात्रयविवेकः' },
      18: { title: 'मोक्षसंन्यासयोगः', subtitle: 'मोक्षसंन्यासः' },
    },
    tags: {
      "Arjuna's Dilemma": 'अर्जुनविषादः',
      'Transcendental Knowledge': 'तत्त्वज्ञानम्',
      Impermanence: 'अनित्यता',
      Stillness: 'स्थिरता',
      Detachment: 'अनासक्तिः',
      Balance: 'समत्वम्',
      Mindfulness: 'सजगता',
      'Path of Selfless Service': 'निष्कामकर्म',
      Authenticity: 'प्रामाणिकता',
      'Path of Knowledge and the Disciplines of Action': 'ज्ञानकर्मयोगः',
      Purpose: 'स्वधर्मः',
      'Path of Renunciation': 'संन्यासः',
      'Path of Meditation': 'ध्यानम्',
      'Self-Belief': 'आत्मविश्वासः',
      Focus: 'एकाग्रता',
      'Self-Knowledge and Enlightenment': 'आत्मज्ञानम्',
      'Path of the Eternal God': 'अक्षरब्रह्म',
      'Yoga through the King of Sciences': 'राजविद्या',
      'Yoga through Appreciating the Infinite Opulences of God': 'दिव्यविभूतयः',
      'Yoga through Beholding the Cosmic Form of God': 'विश्वरूपम्',
      'The Yoga of Devotion': 'भक्तियोगः',
      Peace: 'शान्तिः',
      'Yoga through Distinguishing the Field and the Knower of the Field': 'क्षेत्रक्षेत्रज्ञविवेकः',
      'Yoga through Understanding the Three Modes of Material Nature': 'गुणत्रयम्',
      'The Yoga of the Supreme Divine Personality': 'पुरुषोत्तमः',
      'Yoga through Discerning the Divine and Demoniac Natures': 'दैवासुरविवेकः',
      'Yoga through Discerning the Three Divisions of Faith': 'श्रद्धात्रयम्',
      'Yoga through the Perfection of Renunciation and Surrender': 'मोक्षसंन्यासः',
      Surrender: 'शरणागतिः',
    },
  },

  mr: {
    chapters: {
      1: { title: 'अर्जुनविषादयोग', subtitle: 'अर्जुनाचा संभ्रम आणि विषाद' },
      2: { title: 'सांख्ययोग', subtitle: 'तत्त्वज्ञानाचा मार्ग' },
      3: { title: 'कर्मयोग', subtitle: 'निष्काम कर्माचा मार्ग' },
      4: { title: 'ज्ञानकर्मसंन्यासयोग', subtitle: 'ज्ञान आणि कर्माचा समन्वय' },
      5: { title: 'कर्मसंन्यासयोग', subtitle: 'संन्यास आणि कर्माचा योग' },
      6: { title: 'ध्यानयोग', subtitle: 'ध्यान आणि आत्मसंयम' },
      7: { title: 'ज्ञानविज्ञानयोग', subtitle: 'ज्ञान आणि अनुभूती' },
      8: { title: 'अक्षरब्रह्मयोग', subtitle: 'शाश्वत ब्रह्माचा मार्ग' },
      9: { title: 'राजविद्याराजगुह्ययोग', subtitle: 'परम विद्या आणि रहस्य' },
      10: { title: 'विभूतियोग', subtitle: 'ईश्वराच्या अनंत विभूती' },
      11: { title: 'विश्वरूपदर्शनयोग', subtitle: 'विश्वस्वरूपाचे दर्शन' },
      12: { title: 'भक्तियोग', subtitle: 'भक्तीचा मार्ग' },
      13: { title: 'क्षेत्रक्षेत्रज्ञविभागयोग', subtitle: 'क्षेत्र आणि क्षेत्रज्ञाचा विवेक' },
      14: { title: 'गुणत्रयविभागयोग', subtitle: 'तिन्ही गुणांचे आकलन' },
      15: { title: 'पुरुषोत्तमयोग', subtitle: 'परम पुरुषाचा योग' },
      16: { title: 'दैवासुरसम्पद्विभागयोग', subtitle: 'दैवी आणि आसुरी स्वभाव' },
      17: { title: 'श्रद्धात्रयविभागयोग', subtitle: 'तीन प्रकारची श्रद्धा' },
      18: { title: 'मोक्षसंन्यासयोग', subtitle: 'त्याग आणि समर्पणाची सिद्धि' },
    },
    tags: {
      "Arjuna's Dilemma": 'अर्जुनाचा संभ्रम',
      'Transcendental Knowledge': 'तत्त्वज्ञान',
      Impermanence: 'नश्वरता',
      Stillness: 'स्थिरता',
      Detachment: 'अनासक्ती',
      Balance: 'समत्व',
      Mindfulness: 'सजगता',
      'Path of Selfless Service': 'निष्काम कर्म',
      Authenticity: 'प्रामाणिकता',
      'Path of Knowledge and the Disciplines of Action': 'ज्ञान आणि कर्म',
      Purpose: 'उद्दिष्ट',
      'Path of Renunciation': 'त्यागाचा मार्ग',
      'Path of Meditation': 'ध्यानाचा मार्ग',
      'Self-Belief': 'आत्मविश्वास',
      Focus: 'एकाग्रता',
      'Self-Knowledge and Enlightenment': 'आत्मज्ञान',
      'Path of the Eternal God': 'शाश्वत मार्ग',
      'Yoga through the King of Sciences': 'परम विद्या',
      'Yoga through Appreciating the Infinite Opulences of God': 'दिव्य विभूती',
      'Yoga through Beholding the Cosmic Form of God': 'विश्वरूप दर्शन',
      'The Yoga of Devotion': 'भक्तियोग',
      Peace: 'शांतता',
      'Yoga through Distinguishing the Field and the Knower of the Field': 'क्षेत्र-क्षेत्रज्ञ विवेक',
      'Yoga through Understanding the Three Modes of Material Nature': 'त्रिगुण बोध',
      'The Yoga of the Supreme Divine Personality': 'पुरुषोत्तम योग',
      'Yoga through Discerning the Divine and Demoniac Natures': 'दैवी-आसुरी विवेक',
      'Yoga through Discerning the Three Divisions of Faith': 'श्रद्धेचा विवेक',
      'Yoga through the Perfection of Renunciation and Surrender': 'मोक्ष व समर्पण',
      Surrender: 'समर्पण',
    },
  },

  bn: {
    chapters: {
      1: { title: 'অর্জুনবিষাদযোগ', subtitle: 'অর্জুনের সংশয় ও বিষাদ' },
      2: { title: 'সাংখ্যযোগ', subtitle: 'তত্ত্বজ্ঞানের পথ' },
      3: { title: 'কর্মযোগ', subtitle: 'নিষ্কাম কর্মের পথ' },
      4: { title: 'জ্ঞানকর্মসন্ন্যাসযোগ', subtitle: 'জ্ঞান ও কর্মের সমন্বয়' },
      5: { title: 'কর্মসন্ন্যাসযোগ', subtitle: 'সন্ন্যাস ও কর্মের যোগ' },
      6: { title: 'ধ্যানযোগ', subtitle: 'ধ্যান ও আত্মসংযম' },
      7: { title: 'জ্ঞানবিজ্ঞানযোগ', subtitle: 'জ্ঞান ও অনুভূতি' },
      8: { title: 'অক্ষরব্রহ্মযোগ', subtitle: 'শাশ্বত ব্রহ্মের পথ' },
      9: { title: 'রাজবিদ্যারাজগুহ্যযোগ', subtitle: 'পরম বিদ্যা ও রহস্য' },
      10: { title: 'বিভূতিযোগ', subtitle: 'ঈশ্বরের অনন্ত বিভূতি' },
      11: { title: 'বিশ্বরূপদর্শনযোগ', subtitle: 'বিশ্বরূপের দর্শন' },
      12: { title: 'ভক্তিযোগ', subtitle: 'ভক্তির পথ' },
      13: { title: 'ক্ষেত্রক্ষেত্রজ্ঞবিভাগযোগ', subtitle: 'ক্ষেত্র ও ক্ষেত্রজ্ঞের বিবেক' },
      14: { title: 'গুণত্রয়বিভাগযোগ', subtitle: 'তিন গুণের বোধ' },
      15: { title: 'পুরুষোত্তমযোগ', subtitle: 'পরম পুরুষের যোগ' },
      16: { title: 'দৈবাসুরসম্পদ্বিভাগযোগ', subtitle: 'দৈবী ও আসুরী স্বভাব' },
      17: { title: 'শ্রদ্ধাত্রয়বিভাগযোগ', subtitle: 'তিন প্রকারের শ্রদ্ধা' },
      18: { title: 'মোক্ষসন্ন্যাসযোগ', subtitle: 'ত্যাগ ও সমর্পণের সিদ্ধি' },
    },
    tags: {
      "Arjuna's Dilemma": 'অর্জুনের সংশয়',
      'Transcendental Knowledge': 'তত্ত্বজ্ঞান',
      Impermanence: 'নশ্বরতা',
      Stillness: 'স্থিরতা',
      Detachment: 'অনাসক্তি',
      Balance: 'সমত্ব',
      Mindfulness: 'সচেতনতা',
      'Path of Selfless Service': 'নিষ্কাম কর্ম',
      Authenticity: 'প্রামাণিকতা',
      'Path of Knowledge and the Disciplines of Action': 'জ্ঞান ও কর্ম',
      Purpose: 'উদ্দেশ্য',
      'Path of Renunciation': 'ত্যাগের পথ',
      'Path of Meditation': 'ধ্যানের পথ',
      'Self-Belief': 'আত্মবিশ্বাস',
      Focus: 'একাগ্রতা',
      'Self-Knowledge and Enlightenment': 'আত্মজ্ঞান',
      'Path of the Eternal God': 'শাশ্বত পথ',
      'Yoga through the King of Sciences': 'পরম বিদ্যা',
      'Yoga through Appreciating the Infinite Opulences of God': 'দিব্য বিভূতি',
      'Yoga through Beholding the Cosmic Form of God': 'বিশ্বরূপ দর্শন',
      'The Yoga of Devotion': 'ভক্তিযোগ',
      Peace: 'শান্তি',
      'Yoga through Distinguishing the Field and the Knower of the Field': 'ক্ষেত্র-ক্ষেত্রজ্ঞ বিবেক',
      'Yoga through Understanding the Three Modes of Material Nature': 'ত্রিগুণ বোধ',
      'The Yoga of the Supreme Divine Personality': 'পুরুষোত্তম যোগ',
      'Yoga through Discerning the Divine and Demoniac Natures': 'দৈবী-আসুরী বিবেক',
      'Yoga through Discerning the Three Divisions of Faith': 'শ্রদ্ধার বিবেক',
      'Yoga through the Perfection of Renunciation and Surrender': 'মোক্ষ ও সমর্পণ',
      Surrender: 'সমর্পণ',
    },
  },

  pa: {
    "chapters": {
      "1": {
        "title": "ਅਰਜੁਨਵਿਸ਼ਾਦਯੋਗ",
        "subtitle": "ਅਰਜੁਨ ਦਾ ਸੰਦੇਹ ਅਤੇ ਵਿਸ਼ਾਦ"
      },
      "2": {
        "title": "ਸਾਂਖਯਯੋਗ",
        "subtitle": "ਤੱਤਵਗਿਆਨ ਦਾ ਮਾਰਗ"
      },
      "3": {
        "title": "ਕਰਮਯੋਗ",
        "subtitle": "ਨਿਸ਼ਕਾਮ ਕਰਮ ਦਾ ਮਾਰਗ"
      },
      "4": {
        "title": "ਗਿਆਨਕਰਮਸੰਨਿਆਸਯੋਗ",
        "subtitle": "ਗਿਆਨ ਅਤੇ ਕਰਮ ਦਾ ਸੁਮੇਲ"
      },
      "5": {
        "title": "ਕਰਮਸੰਨਿਆਸਯੋਗ",
        "subtitle": "ਸੰਨਿਆਸ ਅਤੇ ਕਰਮ ਦਾ ਯੋਗ"
      },
      "6": {
        "title": "ਧਿਆਨਯੋਗ",
        "subtitle": "ਧਿਆਨ ਅਤੇ ਆਤਮ-ਸੰਯਮ"
      },
      "7": {
        "title": "ਗਿਆਨਵਿਗਿਆਨਯੋਗ",
        "subtitle": "ਗਿਆਨ ਅਤੇ ਅਨੁਭਵ"
      },
      "8": {
        "title": "ਅਕਸ਼ਰਬ੍ਰਹਮਯੋਗ",
        "subtitle": "ਸਦੀਵੀ ਬ੍ਰਹਮ ਦਾ ਮਾਰਗ"
      },
      "9": {
        "title": "ਰਾਜਵਿਦਿਆਰਾਜਗੁਹਯਯੋਗ",
        "subtitle": "ਪਰਮ ਵਿਦਿਆ ਅਤੇ ਰਹੱਸ"
      },
      "10": {
        "title": "ਵਿਭੂਤੀਯੋਗ",
        "subtitle": "ਈਸ਼ਵਰ ਦੀਆਂ ਅਨੰਤ ਵਿਭੂਤੀਆਂ"
      },
      "11": {
        "title": "ਵਿਸ਼ਵਰੂਪਦਰਸ਼ਨਯੋਗ",
        "subtitle": "ਵਿਰਾਟ ਸਰੂਪ ਦਾ ਦਰਸ਼ਨ"
      },
      "12": {
        "title": "ਭਗਤੀਯੋਗ",
        "subtitle": "ਭਗਤੀ ਦਾ ਮਾਰਗ"
      },
      "13": {
        "title": "ਕਸ਼ੇਤਰਕਸ਼ੇਤਰਗਿਆਵਿਭਾਗਯੋਗ",
        "subtitle": "ਕਸ਼ੇਤਰ ਅਤੇ ਕਸ਼ੇਤਰਗਿਆ ਦਾ ਵਿਵੇਕ"
      },
      "14": {
        "title": "ਗੁਣਤ੍ਰਯਵਿਭਾਗਯੋਗ",
        "subtitle": "ਤਿੰਨ ਗੁਣਾਂ ਦੀ ਸਮਝ"
      },
      "15": {
        "title": "ਪੁਰਸ਼ੋਤਮਯੋਗ",
        "subtitle": "ਪਰਮ ਪੁਰਸ਼ ਦਾ ਯੋਗ"
      },
      "16": {
        "title": "ਦੈਵਾਸੁਰਸੰਪਦਵਿਭਾਗਯੋਗ",
        "subtitle": "ਦੈਵੀ ਅਤੇ ਆਸੁਰੀ ਸੁਭਾਅ"
      },
      "17": {
        "title": "ਸ਼ਰਧਾਤ੍ਰਯਵਿਭਾਗਯੋਗ",
        "subtitle": "ਤਿੰਨ ਪ੍ਰਕਾਰ ਦੀ ਸ਼ਰਧਾ"
      },
      "18": {
        "title": "ਮੋਕਸ਼ਸੰਨਿਆਸਯੋਗ",
        "subtitle": "ਤਿਆਗ ਅਤੇ ਸਮਰਪਣ ਦੀ ਸਿੱਧੀ"
      }
    },
    "tags": {
      "Arjuna's Dilemma": "ਅਰਜੁਨ ਦਾ ਸੰਦੇਹ",
      "Transcendental Knowledge": "ਤੱਤਵਗਿਆਨ",
      "Impermanence": "ਨਾਸ਼ਵਾਨਤਾ",
      "Stillness": "ਸਥਿਰਤਾ",
      "Detachment": "ਅਨਾਸਕਤੀ",
      "Balance": "ਸਮਤਵ",
      "Mindfulness": "ਸਜਗਤਾ",
      "Path of Selfless Service": "ਨਿਸ਼ਕਾਮ ਕਰਮ",
      "Authenticity": "ਪ੍ਰਮਾਣਿਕਤਾ",
      "Path of Knowledge and the Disciplines of Action": "ਗਿਆਨ ਅਤੇ ਕਰਮ",
      "Purpose": "ਉਦੇਸ਼",
      "Path of Renunciation": "ਤਿਆਗ ਦਾ ਮਾਰਗ",
      "Path of Meditation": "ਧਿਆਨ ਦਾ ਮਾਰਗ",
      "Self-Belief": "ਆਤਮ-ਵਿਸ਼ਵਾਸ",
      "Focus": "ਏਕਾਗਰਤਾ",
      "Self-Knowledge and Enlightenment": "ਆਤਮ-ਗਿਆਨ",
      "Path of the Eternal God": "ਸਦੀਵੀ ਮਾਰਗ",
      "Yoga through the King of Sciences": "ਪਰਮ ਵਿਦਿਆ",
      "Yoga through Appreciating the Infinite Opulences of God": "ਦੈਵੀ ਵਿਭੂਤੀਆਂ",
      "Yoga through Beholding the Cosmic Form of God": "ਵਿਸ਼ਵਰੂਪ ਦਰਸ਼ਨ",
      "The Yoga of Devotion": "ਭਗਤੀਯੋਗ",
      "Peace": "ਸ਼ਾਂਤੀ",
      "Yoga through Distinguishing the Field and the Knower of the Field": "ਕਸ਼ੇਤਰ-ਕਸ਼ੇਤਰਗਿਆ ਵਿਵੇਕ",
      "Yoga through Understanding the Three Modes of Material Nature": "ਤ੍ਰਿਗੁਣ ਬੋਧ",
      "The Yoga of the Supreme Divine Personality": "ਪੁਰਸ਼ੋਤਮ ਯੋਗ",
      "Yoga through Discerning the Divine and Demoniac Natures": "ਦੈਵੀ-ਆਸੁਰੀ ਵਿਵੇਕ",
      "Yoga through Discerning the Three Divisions of Faith": "ਸ਼ਰਧਾ ਦਾ ਵਿਵੇਕ",
      "Yoga through the Perfection of Renunciation and Surrender": "ਮੋਕਸ਼ ਅਤੇ ਸਮਰਪਣ",
      "Surrender": "ਸਮਰਪਣ"
    }
  },

  gu: {
    "chapters": {
      "1": {
        "title": "અર્જુનવિષાદયોગ",
        "subtitle": "અર્જુનનો સંદેહ અને વિષાદ"
      },
      "2": {
        "title": "સાંખ્યયોગ",
        "subtitle": "તત્ત્વજ્ઞાનનો માર્ગ"
      },
      "3": {
        "title": "કર્મયોગ",
        "subtitle": "નિષ્કામ કર્મનો માર્ગ"
      },
      "4": {
        "title": "જ્ઞાનકર્મસંન્યાસયોગ",
        "subtitle": "જ્ઞાન અને કર્મનો સમન્વય"
      },
      "5": {
        "title": "કર્મસંન્યાસયોગ",
        "subtitle": "સંન્યાસ અને કર્મનો યોગ"
      },
      "6": {
        "title": "ધ્યાનયોગ",
        "subtitle": "ધ્યાન અને આત્મસંયમ"
      },
      "7": {
        "title": "જ્ઞાનવિજ્ઞાનયોગ",
        "subtitle": "જ્ઞાન અને અનુભૂતિ"
      },
      "8": {
        "title": "અક્ષરબ્રહ્મયોગ",
        "subtitle": "શાશ્વત બ્રહ્મનો માર્ગ"
      },
      "9": {
        "title": "રાજવિદ્યારાજગુહ્યયોગ",
        "subtitle": "પરમ વિદ્યા અને રહસ્ય"
      },
      "10": {
        "title": "વિભૂતિયોગ",
        "subtitle": "ઈશ્વરની અનંત વિભૂતિઓ"
      },
      "11": {
        "title": "વિશ્વરૂપદર્શનયોગ",
        "subtitle": "વિરાટ સ્વરૂપના દર્શન"
      },
      "12": {
        "title": "ભક્તિયોગ",
        "subtitle": "ભક્તિનો માર્ગ"
      },
      "13": {
        "title": "ક્ષેત્રક્ષેત્રજ્ઞવિભાગયોગ",
        "subtitle": "ક્ષેત્ર અને ક્ષેત્રજ્ઞનો વિવેક"
      },
      "14": {
        "title": "ગુણત્રયવિભાગયોગ",
        "subtitle": "ત્રણ ગુણોનો બોધ"
      },
      "15": {
        "title": "પુરુષોત્તમયોગ",
        "subtitle": "પરમ પુરુષનો યોગ"
      },
      "16": {
        "title": "દૈવાસુરસમ્પદ્વિભાગયોગ",
        "subtitle": "દૈવી અને આસુરી સ્વભાવ"
      },
      "17": {
        "title": "શ્રદ્ધાત્રયવિભાગયોગ",
        "subtitle": "ત્રણ પ્રકારની શ્રદ્ધા"
      },
      "18": {
        "title": "મોક્ષસંન્યાસયોગ",
        "subtitle": "ત્યાગ અને સમર્પણની સિદ્ધિ"
      }
    },
    "tags": {
      "Arjuna's Dilemma": "અર્જુનનો સંદેહ",
      "Transcendental Knowledge": "તત્ત્વજ્ઞાન",
      "Impermanence": "નશ્વરતા",
      "Stillness": "સ્થિરતા",
      "Detachment": "અનાસક્તિ",
      "Balance": "સમત્વ",
      "Mindfulness": "સજગતા",
      "Path of Selfless Service": "નિષ્કામ કર્મ",
      "Authenticity": "પ્રામાણિકતા",
      "Path of Knowledge and the Disciplines of Action": "જ્ઞાન અને કર્મ",
      "Purpose": "ઉદ્દેશ",
      "Path of Renunciation": "ત્યાગનો માર્ગ",
      "Path of Meditation": "ધ્યાનનો માર્ગ",
      "Self-Belief": "આત્મવિશ્વાસ",
      "Focus": "એકાગ્રતા",
      "Self-Knowledge and Enlightenment": "આત્મજ્ઞાન",
      "Path of the Eternal God": "શાશ્વત માર્ગ",
      "Yoga through the King of Sciences": "પરમ વિદ્યા",
      "Yoga through Appreciating the Infinite Opulences of God": "દિવ્ય વિભૂતિઓ",
      "Yoga through Beholding the Cosmic Form of God": "વિશ્વરૂપ દર્શન",
      "The Yoga of Devotion": "ભક્તિયોગ",
      "Peace": "શાંતિ",
      "Yoga through Distinguishing the Field and the Knower of the Field": "ક્ષેત્ર-ક્ષેત્રજ્ઞ વિવેક",
      "Yoga through Understanding the Three Modes of Material Nature": "ત્રિગુણ બોધ",
      "The Yoga of the Supreme Divine Personality": "પુરુષોત્તમ યોગ",
      "Yoga through Discerning the Divine and Demoniac Natures": "દૈવી-આસુરી વિવેક",
      "Yoga through Discerning the Three Divisions of Faith": "શ્રદ્ધાનો વિવેક",
      "Yoga through the Perfection of Renunciation and Surrender": "મોક્ષ અને સમર્પણ",
      "Surrender": "સમર્પણ"
    }
  },

  ta: {
    "chapters": {
      "1": {
        "title": "அர்ஜுன விஷாத யோகம்",
        "subtitle": "அர்ஜுனனின் தயக்கமும் துயரமும்"
      },
      "2": {
        "title": "ஸாங்க்ய யோகம்",
        "subtitle": "தத்துவ ஞானத்தின் பாதை"
      },
      "3": {
        "title": "கர்ம யோகம்",
        "subtitle": "பற்றற்ற செயலின் பாதை"
      },
      "4": {
        "title": "ஞான கர்ம சந்நியாச யோகம்",
        "subtitle": "ஞானமும் செயலும் இணையும் வழி"
      },
      "5": {
        "title": "கர்ம சந்நியாச யோகம்",
        "subtitle": "துறவும் செயலும்"
      },
      "6": {
        "title": "தியான யோகம்",
        "subtitle": "தியானமும் தன்னடக்கமும்"
      },
      "7": {
        "title": "ஞான விஞ்ஞான யோகம்",
        "subtitle": "ஞானமும் அனுபவ அறிவும்"
      },
      "8": {
        "title": "அக்ஷர பிரம்ம யோகம்",
        "subtitle": "நித்திய பிரம்மத்தின் பாதை"
      },
      "9": {
        "title": "ராஜ வித்யா ராஜ குஹ்ய யோகம்",
        "subtitle": "பரம கல்வியும் ரகசியமும்"
      },
      "10": {
        "title": "விபூதி யோகம்",
        "subtitle": "இறைவனின் எல்லையற்ற பெருமைகள்"
      },
      "11": {
        "title": "விஸ்வரூப தரிசன யோகம்",
        "subtitle": "விஸ்வரூப தரிசனம்"
      },
      "12": {
        "title": "பக்தி யோகம்",
        "subtitle": "பக்தியின் பாதை"
      },
      "13": {
        "title": "க்ஷேத்திர க்ஷேத்திரக்ஞ விபாக யோகம்",
        "subtitle": "உடலும் அறிபவரும்"
      },
      "14": {
        "title": "குணத்ரய விபாக யோகம்",
        "subtitle": "முக்குணங்களின் புரிதல்"
      },
      "15": {
        "title": "புருஷோத்தம யோகம்",
        "subtitle": "பரம புருஷனின் யோகம்"
      },
      "16": {
        "title": "தைவாசுர சம்பத் விபாக யோகம்",
        "subtitle": "தெய்வீகமும் அசுரத் தன்மையும்"
      },
      "17": {
        "title": "ஸ்ரத்தாத்ரய விபாக யோகம்",
        "subtitle": "மூன்று வகை நம்பிக்கை"
      },
      "18": {
        "title": "மோக்ஷ சந்நியாச யோகம்",
        "subtitle": "துறவும் சரணாகதியும்"
      }
    },
    "tags": {
      "Arjuna's Dilemma": "அர்ஜுனனின் தயக்கம்",
      "Transcendental Knowledge": "தத்துவ ஞானம்",
      "Impermanence": "நிலையாமை",
      "Stillness": "அமைதி நிலை",
      "Detachment": "பற்றின்மை",
      "Balance": "சமநிலை",
      "Mindfulness": "விழிப்புணர்வு",
      "Path of Selfless Service": "பற்றற்ற செயல்",
      "Authenticity": "உண்மைத்தன்மை",
      "Path of Knowledge and the Disciplines of Action": "ஞானமும் செயலும்",
      "Purpose": "நோக்கம்",
      "Path of Renunciation": "துறவுப் பாதை",
      "Path of Meditation": "தியானப் பாதை",
      "Self-Belief": "தன்னம்பிக்கை",
      "Focus": "ஒருமுகப்பாடு",
      "Self-Knowledge and Enlightenment": "தன்னறிவு",
      "Path of the Eternal God": "நித்திய பாதை",
      "Yoga through the King of Sciences": "பரம கல்வி",
      "Yoga through Appreciating the Infinite Opulences of God": "தெய்வீகப் பெருமை",
      "Yoga through Beholding the Cosmic Form of God": "விஸ்வரூப தரிசனம்",
      "The Yoga of Devotion": "பக்தி யோகம்",
      "Peace": "அமைதி",
      "Yoga through Distinguishing the Field and the Knower of the Field": "உடல்-ஆன்மா வேறுபாடு",
      "Yoga through Understanding the Three Modes of Material Nature": "முக்குண அறிவு",
      "The Yoga of the Supreme Divine Personality": "புருஷோத்தம யோகம்",
      "Yoga through Discerning the Divine and Demoniac Natures": "தெய்வீக-அசுர வேறுபாடு",
      "Yoga through Discerning the Three Divisions of Faith": "நம்பிக்கையின் பகுப்பு",
      "Yoga through the Perfection of Renunciation and Surrender": "முக்தியும் சரணாகதியும்",
      "Surrender": "சரணாகதி"
    }
  },

  te: {
    "chapters": {
      "1": {
        "title": "అర్జున విషాద యోగం",
        "subtitle": "అర్జునుని సందేహం మరియు విషాదం"
      },
      "2": {
        "title": "సాంఖ్య యోగం",
        "subtitle": "తత్త్వజ్ఞాన మార్గం"
      },
      "3": {
        "title": "కర్మ యోగం",
        "subtitle": "నిష్కామ కర్మ మార్గం"
      },
      "4": {
        "title": "జ్ఞాన కర్మ సన్యాస యోగం",
        "subtitle": "జ్ఞానం మరియు కర్మల సమన్వయం"
      },
      "5": {
        "title": "కర్మ సన్యాస యోగం",
        "subtitle": "సన్యాసం మరియు కర్మ యోగం"
      },
      "6": {
        "title": "ధ్యాన యోగం",
        "subtitle": "ధ్యానం మరియు ఆత్మసంయమం"
      },
      "7": {
        "title": "జ్ఞాన విజ్ఞాన యోగం",
        "subtitle": "జ్ఞానం మరియు అనుభూతి"
      },
      "8": {
        "title": "అక్షర బ్రహ్మ యోగం",
        "subtitle": "శాశ్వత బ్రహ్మ మార్గం"
      },
      "9": {
        "title": "రాజవిద్యా రాజగుహ్య యోగం",
        "subtitle": "పరమ విద్య మరియు రహస్యం"
      },
      "10": {
        "title": "విభూతి యోగం",
        "subtitle": "భగవంతుని అనంత విభూతులు"
      },
      "11": {
        "title": "విశ్వరూప దర్శన యోగం",
        "subtitle": "విరాట్ స్వరూప దర్శనం"
      },
      "12": {
        "title": "భక్తి యోగం",
        "subtitle": "భక్తి మార్గం"
      },
      "13": {
        "title": "క్షేత్ర క్షేత్రజ్ఞ విభాగ యోగం",
        "subtitle": "క్షేత్రం మరియు క్షేత్రజ్ఞుని వివేకం"
      },
      "14": {
        "title": "గుణత్రయ విభాగ యోగం",
        "subtitle": "మూడు గుణాల అవగాహన"
      },
      "15": {
        "title": "పురుషోత్తమ యోగం",
        "subtitle": "పరమ పురుషుని యోగం"
      },
      "16": {
        "title": "దైవాసుర సంపద్విభాగ యోగం",
        "subtitle": "దైవీ మరియు ఆసురీ స్వభావాలు"
      },
      "17": {
        "title": "శ్రద్ధాత్రయ విభాగ యోగం",
        "subtitle": "మూడు రకాల శ్రద్ధ"
      },
      "18": {
        "title": "మోక్ష సన్యాస యోగం",
        "subtitle": "త్యాగం మరియు శరణాగతి సిద్ధి"
      }
    },
    "tags": {
      "Arjuna's Dilemma": "అర్జునుని సందేహం",
      "Transcendental Knowledge": "తత్త్వజ్ఞానం",
      "Impermanence": "నశ్వరత్వం",
      "Stillness": "స్థిరత్వం",
      "Detachment": "అనాసక్తి",
      "Balance": "సమత్వం",
      "Mindfulness": "ఎరుక",
      "Path of Selfless Service": "నిష్కామ కర్మ",
      "Authenticity": "ప్రామాణికత",
      "Path of Knowledge and the Disciplines of Action": "జ్ఞానం మరియు కర్మ",
      "Purpose": "లక్ష్యం",
      "Path of Renunciation": "త్యాగ మార్గం",
      "Path of Meditation": "ధ్యాన మార్గం",
      "Self-Belief": "ఆత్మవిశ్వాసం",
      "Focus": "ఏకాగ్రత",
      "Self-Knowledge and Enlightenment": "ఆత్మజ్ఞానం",
      "Path of the Eternal God": "శాశ్వత మార్గం",
      "Yoga through the King of Sciences": "పరమ విద్య",
      "Yoga through Appreciating the Infinite Opulences of God": "దివ్య విభూతులు",
      "Yoga through Beholding the Cosmic Form of God": "విశ్వరూప దర్శనం",
      "The Yoga of Devotion": "భక్తి యోగం",
      "Peace": "శాంతి",
      "Yoga through Distinguishing the Field and the Knower of the Field": "క్షేత్ర-క్షేత్రజ్ఞ వివేకం",
      "Yoga through Understanding the Three Modes of Material Nature": "త్రిగుణ అవగాహన",
      "The Yoga of the Supreme Divine Personality": "పురుషోత్తమ యోగం",
      "Yoga through Discerning the Divine and Demoniac Natures": "దైవీ-ఆసురీ వివేకం",
      "Yoga through Discerning the Three Divisions of Faith": "శ్రద్ధా వివేకం",
      "Yoga through the Perfection of Renunciation and Surrender": "మోక్షం మరియు శరణాగతి",
      "Surrender": "శరణాగతి"
    }
  },

  kn: {
    "chapters": {
      "1": {
        "title": "ಅರ್ಜುನ ವಿಷಾದ ಯೋಗ",
        "subtitle": "ಅರ್ಜುನನ ಸಂದೇಹ ಮತ್ತು ವಿಷಾದ"
      },
      "2": {
        "title": "ಸಾಂಖ್ಯ ಯೋಗ",
        "subtitle": "ತತ್ತ್ವಜ್ಞಾನದ ಮಾರ್ಗ"
      },
      "3": {
        "title": "ಕರ್ಮ ಯೋಗ",
        "subtitle": "ನಿಷ್ಕಾಮ ಕರ್ಮದ ಮಾರ್ಗ"
      },
      "4": {
        "title": "ಜ್ಞಾನ ಕರ್ಮ ಸನ್ಯಾಸ ಯೋಗ",
        "subtitle": "ಜ್ಞಾನ ಮತ್ತು ಕರ್ಮದ ಸಮನ್ವಯ"
      },
      "5": {
        "title": "ಕರ್ಮ ಸನ್ಯಾಸ ಯೋಗ",
        "subtitle": "ಸನ್ಯಾಸ ಮತ್ತು ಕರ್ಮದ ಯೋಗ"
      },
      "6": {
        "title": "ಧ್ಯಾನ ಯೋಗ",
        "subtitle": "ಧ್ಯಾನ ಮತ್ತು ಆತ್ಮಸಂಯಮ"
      },
      "7": {
        "title": "ಜ್ಞಾನ ವಿಜ್ಞಾನ ಯೋಗ",
        "subtitle": "ಜ್ಞಾನ ಮತ್ತು ಅನುಭೂತಿ"
      },
      "8": {
        "title": "ಅಕ್ಷರ ಬ್ರಹ್ಮ ಯೋಗ",
        "subtitle": "ಶಾಶ್ವತ ಬ್ರಹ್ಮದ ಮಾರ್ಗ"
      },
      "9": {
        "title": "ರಾಜವಿದ್ಯಾ ರಾಜಗುಹ್ಯ ಯೋಗ",
        "subtitle": "ಪರಮ ವಿದ್ಯೆ ಮತ್ತು ರಹಸ್ಯ"
      },
      "10": {
        "title": "ವಿಭೂತಿ ಯೋಗ",
        "subtitle": "ಈಶ್ವರನ ಅನಂತ ವಿಭೂತಿಗಳು"
      },
      "11": {
        "title": "ವಿಶ್ವರೂಪ ದರ್ಶನ ಯೋಗ",
        "subtitle": "ವಿರಾಟ್ ಸ್ವರೂಪದ ದರ್ಶನ"
      },
      "12": {
        "title": "ಭಕ್ತಿ ಯೋಗ",
        "subtitle": "ಭಕ್ತಿಯ ಮಾರ್ಗ"
      },
      "13": {
        "title": "ಕ್ಷೇತ್ರ ಕ್ಷೇತ್ರಜ್ಞ ವಿಭಾಗ ಯೋಗ",
        "subtitle": "ಕ್ಷೇತ್ರ ಮತ್ತು ಕ್ಷೇತ್ರಜ್ಞನ ವಿವೇಕ"
      },
      "14": {
        "title": "ಗುಣತ್ರಯ ವಿಭಾಗ ಯೋಗ",
        "subtitle": "ಮೂರು ಗುಣಗಳ ಅರಿವು"
      },
      "15": {
        "title": "ಪುರುಷೋತ್ತಮ ಯೋಗ",
        "subtitle": "ಪರಮ ಪುರುಷನ ಯೋಗ"
      },
      "16": {
        "title": "ದೈವಾಸುರ ಸಂಪದ್ವಿಭಾಗ ಯೋಗ",
        "subtitle": "ದೈವೀ ಮತ್ತು ಆಸುರೀ ಸ್ವಭಾವ"
      },
      "17": {
        "title": "ಶ್ರದ್ಧಾತ್ರಯ ವಿಭಾಗ ಯೋಗ",
        "subtitle": "ಮೂರು ಬಗೆಯ ಶ್ರದ್ಧೆ"
      },
      "18": {
        "title": "ಮೋಕ್ಷ ಸನ್ಯಾಸ ಯೋಗ",
        "subtitle": "ತ್ಯಾಗ ಮತ್ತು ಶರಣಾಗತಿಯ ಸಿದ್ಧಿ"
      }
    },
    "tags": {
      "Arjuna's Dilemma": "ಅರ್ಜುನನ ಸಂದೇಹ",
      "Transcendental Knowledge": "ತತ್ತ್ವಜ್ಞಾನ",
      "Impermanence": "ನಶ್ವರತೆ",
      "Stillness": "ಸ್ಥಿರತೆ",
      "Detachment": "ಅನಾಸಕ್ತಿ",
      "Balance": "ಸಮತ್ವ",
      "Mindfulness": "ಎಚ್ಚರಿಕೆ",
      "Path of Selfless Service": "ನಿಷ್ಕಾಮ ಕರ್ಮ",
      "Authenticity": "ಪ್ರಾಮಾಣಿಕತೆ",
      "Path of Knowledge and the Disciplines of Action": "ಜ್ಞಾನ ಮತ್ತು ಕರ್ಮ",
      "Purpose": "ಉದ್ದೇಶ",
      "Path of Renunciation": "ತ್ಯಾಗದ ಮಾರ್ಗ",
      "Path of Meditation": "ಧ್ಯಾನದ ಮಾರ್ಗ",
      "Self-Belief": "ಆತ್ಮವಿಶ್ವಾಸ",
      "Focus": "ಏಕಾಗ್ರತೆ",
      "Self-Knowledge and Enlightenment": "ಆತ್ಮಜ್ಞಾನ",
      "Path of the Eternal God": "ಶಾಶ್ವತ ಮಾರ್ಗ",
      "Yoga through the King of Sciences": "ಪರಮ ವಿದ್ಯೆ",
      "Yoga through Appreciating the Infinite Opulences of God": "ದಿವ್ಯ ವಿಭೂತಿಗಳು",
      "Yoga through Beholding the Cosmic Form of God": "ವಿಶ್ವರೂಪ ದರ್ಶನ",
      "The Yoga of Devotion": "ಭಕ್ತಿ ಯೋಗ",
      "Peace": "ಶಾಂತಿ",
      "Yoga through Distinguishing the Field and the Knower of the Field": "ಕ್ಷೇತ್ರ-ಕ್ಷೇತ್ರಜ್ಞ ವಿವೇಕ",
      "Yoga through Understanding the Three Modes of Material Nature": "ತ್ರಿಗುಣ ಅರಿವು",
      "The Yoga of the Supreme Divine Personality": "ಪುರುಷೋತ್ತಮ ಯೋಗ",
      "Yoga through Discerning the Divine and Demoniac Natures": "ದೈವೀ-ಆಸುರೀ ವಿವೇಕ",
      "Yoga through Discerning the Three Divisions of Faith": "ಶ್ರದ್ಧೆಯ ವಿವೇಕ",
      "Yoga through the Perfection of Renunciation and Surrender": "ಮೋಕ್ಷ ಮತ್ತು ಶರಣಾಗತಿ",
      "Surrender": "ಶರಣಾಗತಿ"
    }
  },

  or: {
    "chapters": {
      "1": {
        "title": "ଅର୍ଜୁନବିଷାଦଯୋଗ",
        "subtitle": "ଅର୍ଜୁନଙ୍କ ସନ୍ଦେହ ଓ ବିଷାଦ"
      },
      "2": {
        "title": "ସାଂଖ୍ୟଯୋଗ",
        "subtitle": "ତତ୍ତ୍ୱଜ୍ଞାନର ମାର୍ଗ"
      },
      "3": {
        "title": "କର୍ମଯୋଗ",
        "subtitle": "ନିଷ୍କାମ କର୍ମର ମାର୍ଗ"
      },
      "4": {
        "title": "ଜ୍ଞାନକର୍ମସନ୍ନ୍ୟାସଯୋଗ",
        "subtitle": "ଜ୍ଞାନ ଓ କର୍ମର ସମନ୍ୱୟ"
      },
      "5": {
        "title": "କର୍ମସନ୍ନ୍ୟାସଯୋଗ",
        "subtitle": "ସନ୍ନ୍ୟାସ ଓ କର୍ମର ଯୋଗ"
      },
      "6": {
        "title": "ଧ୍ୟାନଯୋଗ",
        "subtitle": "ଧ୍ୟାନ ଓ ଆତ୍ମସଂଯମ"
      },
      "7": {
        "title": "ଜ୍ଞାନବିଜ୍ଞାନଯୋଗ",
        "subtitle": "ଜ୍ଞାନ ଓ ଅନୁଭୂତି"
      },
      "8": {
        "title": "ଅକ୍ଷରବ୍ରହ୍ମଯୋଗ",
        "subtitle": "ଶାଶ୍ୱତ ବ୍ରହ୍ମର ମାର୍ଗ"
      },
      "9": {
        "title": "ରାଜବିଦ୍ୟାରାଜଗୁହ୍ୟଯୋଗ",
        "subtitle": "ପରମ ବିଦ୍ୟା ଓ ରହସ୍ୟ"
      },
      "10": {
        "title": "ବିଭୂତିଯୋଗ",
        "subtitle": "ଈଶ୍ୱରଙ୍କ ଅନନ୍ତ ବିଭୂତି"
      },
      "11": {
        "title": "ବିଶ୍ୱରୂପଦର୍ଶନଯୋଗ",
        "subtitle": "ବିରାଟ ସ୍ୱରୂପର ଦର୍ଶନ"
      },
      "12": {
        "title": "ଭକ୍ତିଯୋଗ",
        "subtitle": "ଭକ୍ତିର ମାର୍ଗ"
      },
      "13": {
        "title": "କ୍ଷେତ୍ରକ୍ଷେତ୍ରଜ୍ଞବିଭାଗଯୋଗ",
        "subtitle": "କ୍ଷେତ୍ର ଓ କ୍ଷେତ୍ରଜ୍ଞର ବିବେକ"
      },
      "14": {
        "title": "ଗୁଣତ୍ରୟବିଭାଗଯୋଗ",
        "subtitle": "ତିନି ଗୁଣର ବୋଧ"
      },
      "15": {
        "title": "ପୁରୁଷୋତ୍ତମଯୋଗ",
        "subtitle": "ପରମ ପୁରୁଷଙ୍କ ଯୋଗ"
      },
      "16": {
        "title": "ଦୈବାସୁରସମ୍ପଦ୍‌ବିଭାଗଯୋଗ",
        "subtitle": "ଦୈବୀ ଓ ଆସୁରୀ ସ୍ୱଭାବ"
      },
      "17": {
        "title": "ଶ୍ରଦ୍ଧାତ୍ରୟବିଭାଗଯୋଗ",
        "subtitle": "ତିନି ପ୍ରକାର ଶ୍ରଦ୍ଧା"
      },
      "18": {
        "title": "ମୋକ୍ଷସନ୍ନ୍ୟାସଯୋଗ",
        "subtitle": "ତ୍ୟାଗ ଓ ସମର୍ପଣର ସିଦ୍ଧି"
      }
    },
    "tags": {
      "Arjuna's Dilemma": "ଅର୍ଜୁନଙ୍କ ସନ୍ଦେହ",
      "Transcendental Knowledge": "ତତ୍ତ୍ୱଜ୍ଞାନ",
      "Impermanence": "ନଶ୍ୱରତା",
      "Stillness": "ସ୍ଥିରତା",
      "Detachment": "ଅନାସକ୍ତି",
      "Balance": "ସମତ୍ୱ",
      "Mindfulness": "ସଜାଗତା",
      "Path of Selfless Service": "ନିଷ୍କାମ କର୍ମ",
      "Authenticity": "ପ୍ରାମାଣିକତା",
      "Path of Knowledge and the Disciplines of Action": "ଜ୍ଞାନ ଓ କର୍ମ",
      "Purpose": "ଉଦ୍ଦେଶ୍ୟ",
      "Path of Renunciation": "ତ୍ୟାଗର ମାର୍ଗ",
      "Path of Meditation": "ଧ୍ୟାନର ମାର୍ଗ",
      "Self-Belief": "ଆତ୍ମବିଶ୍ୱାସ",
      "Focus": "ଏକାଗ୍ରତା",
      "Self-Knowledge and Enlightenment": "ଆତ୍ମଜ୍ଞାନ",
      "Path of the Eternal God": "ଶାଶ୍ୱତ ମାର୍ଗ",
      "Yoga through the King of Sciences": "ପରମ ବିଦ୍ୟା",
      "Yoga through Appreciating the Infinite Opulences of God": "ଦିବ୍ୟ ବିଭୂତି",
      "Yoga through Beholding the Cosmic Form of God": "ବିଶ୍ୱରୂପ ଦର୍ଶନ",
      "The Yoga of Devotion": "ଭକ୍ତିଯୋଗ",
      "Peace": "ଶାନ୍ତି",
      "Yoga through Distinguishing the Field and the Knower of the Field": "କ୍ଷେତ୍ର-କ୍ଷେତ୍ରଜ୍ଞ ବିବେକ",
      "Yoga through Understanding the Three Modes of Material Nature": "ତ୍ରିଗୁଣ ବୋଧ",
      "The Yoga of the Supreme Divine Personality": "ପୁରୁଷୋତ୍ତମ ଯୋଗ",
      "Yoga through Discerning the Divine and Demoniac Natures": "ଦୈବୀ-ଆସୁରୀ ବିବେକ",
      "Yoga through Discerning the Three Divisions of Faith": "ଶ୍ରଦ୍ଧାର ବିବେକ",
      "Yoga through the Perfection of Renunciation and Surrender": "ମୋକ୍ଷ ଓ ସମର୍ପଣ",
      "Surrender": "ସମର୍ପଣ"
    }
  },

  ml: {
    "chapters": {
      "1": {
        "title": "അർജ്ജുനവിഷാദയോഗം",
        "subtitle": "അർജ്ജുനന്റെ സംശയവും വിഷാദവും"
      },
      "2": {
        "title": "സാംഖ്യയോഗം",
        "subtitle": "തത്ത്വജ്ഞാനത്തിന്റെ മാർഗ്ഗം"
      },
      "3": {
        "title": "കർമ്മയോഗം",
        "subtitle": "നിഷ്കാമ കർമ്മത്തിന്റെ മാർഗ്ഗം"
      },
      "4": {
        "title": "ജ്ഞാനകർമ്മസന്ന്യാസയോഗം",
        "subtitle": "ജ്ഞാനവും കർമ്മവും"
      },
      "5": {
        "title": "കർമ്മസന്ന്യാസയോഗം",
        "subtitle": "സന്ന്യാസവും കർമ്മയോഗവും"
      },
      "6": {
        "title": "ധ്യാനയോഗം",
        "subtitle": "ധ്യാനവും ആത്മസംയമനവും"
      },
      "7": {
        "title": "ജ്ഞാനവിജ്ഞാനയോഗം",
        "subtitle": "ജ്ഞാനവും അനുഭവവും"
      },
      "8": {
        "title": "അക്ഷരബ്രഹ്മയോഗം",
        "subtitle": "ശാശ്വത ബ്രഹ്മത്തിന്റെ മാർഗ്ഗം"
      },
      "9": {
        "title": "രാജവിദ്യാരാജഗുഹ്യയോഗം",
        "subtitle": "പരമവിദ്യയും രഹസ്യവും"
      },
      "10": {
        "title": "വിഭൂതിയോഗം",
        "subtitle": "ഈശ്വരന്റെ അനന്ത വിഭൂതികൾ"
      },
      "11": {
        "title": "വിശ്വരൂപദർശനയോഗം",
        "subtitle": "വിശ്വരൂപ ദർശനം"
      },
      "12": {
        "title": "ഭക്തിയോഗം",
        "subtitle": "ഭക്തിയുടെ മാർഗ്ഗം"
      },
      "13": {
        "title": "ക്ഷേത്രക്ഷേത്രജ്ഞവിഭാഗയോഗം",
        "subtitle": "ക്ഷേത്രവും ക്ഷേത്രജ്ഞനും"
      },
      "14": {
        "title": "ഗുണത്രയവിഭാഗയോഗം",
        "subtitle": "മൂന്ന് ഗുണങ്ങളുടെ അറിവ്"
      },
      "15": {
        "title": "പുരുഷോത്തമയോഗം",
        "subtitle": "പരമപുരുഷന്റെ യോഗം"
      },
      "16": {
        "title": "ദൈവാസുരസമ്പദ്വിഭാഗയോഗം",
        "subtitle": "ദൈവീകവും ആസുരീകവുമായ സ്വഭാവം"
      },
      "17": {
        "title": "ശ്രദ്ധാത്രയവിഭാഗയോഗം",
        "subtitle": "മൂന്ന് വിധം ശ്രദ്ധ"
      },
      "18": {
        "title": "മോക്ഷസന്ന്യാസയോഗം",
        "subtitle": "ത്യാഗത്തിന്റെയും സമർപ്പണത്തിന്റെയും സിദ്ധി"
      }
    },
    "tags": {
      "Arjuna's Dilemma": "അർജ്ജുനന്റെ സംശയം",
      "Transcendental Knowledge": "തത്ത്വജ്ഞാനം",
      "Impermanence": "നശ്വരത",
      "Stillness": "സ്ഥിരത",
      "Detachment": "അനാസക്തി",
      "Balance": "സമത്വം",
      "Mindfulness": "ബോധപൂർവ്വത",
      "Path of Selfless Service": "നിഷ്കാമ കർമ്മം",
      "Authenticity": "ആധികാരികത",
      "Path of Knowledge and the Disciplines of Action": "ജ്ഞാനവും കർമ്മവും",
      "Purpose": "ലക്ഷ്യം",
      "Path of Renunciation": "ത്യാഗമാർഗ്ഗം",
      "Path of Meditation": "ധ്യാനമാർഗ്ഗം",
      "Self-Belief": "ആത്മവിശ്വാസം",
      "Focus": "ഏകാഗ്രത",
      "Self-Knowledge and Enlightenment": "ആത്മജ്ഞാനം",
      "Path of the Eternal God": "ശാശ്വത മാർഗ്ഗം",
      "Yoga through the King of Sciences": "പരമവിദ്യ",
      "Yoga through Appreciating the Infinite Opulences of God": "ദിവ്യ വിഭൂതികൾ",
      "Yoga through Beholding the Cosmic Form of God": "വിശ്വരൂപ ദർശനം",
      "The Yoga of Devotion": "ഭക്തിയോഗം",
      "Peace": "ശാന്തി",
      "Yoga through Distinguishing the Field and the Knower of the Field": "ക്ഷേത്ര-ക്ഷേത്രജ്ഞ വിവേകം",
      "Yoga through Understanding the Three Modes of Material Nature": "ത്രിഗുണ ബോധം",
      "The Yoga of the Supreme Divine Personality": "പുരുഷോത്തമ യോഗം",
      "Yoga through Discerning the Divine and Demoniac Natures": "ദൈവീക-ആസുരീക വിവേകം",
      "Yoga through Discerning the Three Divisions of Faith": "ശ്രദ്ധയുടെ വിവേകം",
      "Yoga through the Perfection of Renunciation and Surrender": "മോക്ഷവും സമർപ്പണവും",
      "Surrender": "സമർപ്പണം"
    }
  },


  'zh-CN': {
    "chapters": {
      "1": {
        "title": "阿周那悲叹瑜伽",
        "subtitle": "阿周那的困惑与悲叹"
      },
      "2": {
        "title": "数论瑜伽",
        "subtitle": "超然知识之道"
      },
      "3": {
        "title": "业瑜伽",
        "subtitle": "无私行动之道"
      },
      "4": {
        "title": "智业弃舍瑜伽",
        "subtitle": "知识与行动的融合"
      },
      "5": {
        "title": "业弃舍瑜伽",
        "subtitle": "弃舍与行动之道"
      },
      "6": {
        "title": "禅定瑜伽",
        "subtitle": "冥想与自律之道"
      },
      "7": {
        "title": "智识瑜伽",
        "subtitle": "知识与觉悟"
      },
      "8": {
        "title": "不灭梵瑜伽",
        "subtitle": "永恒之道"
      },
      "9": {
        "title": "王明王密瑜伽",
        "subtitle": "至高学问与奥秘"
      },
      "10": {
        "title": "荣耀瑜伽",
        "subtitle": "神之无限荣耀"
      },
      "11": {
        "title": "宇宙法相瑜伽",
        "subtitle": "宇宙法相之观"
      },
      "12": {
        "title": "虔诚瑜伽",
        "subtitle": "虔诚奉献之道"
      },
      "13": {
        "title": "田与知田者瑜伽",
        "subtitle": "物质与觉知之辨"
      },
      "14": {
        "title": "三德瑜伽",
        "subtitle": "理解自然三德"
      },
      "15": {
        "title": "至高人格瑜伽",
        "subtitle": "至高神性之道"
      },
      "16": {
        "title": "神魔本性瑜伽",
        "subtitle": "神性与魔性之辨"
      },
      "17": {
        "title": "三信瑜伽",
        "subtitle": "三种信念之辨"
      },
      "18": {
        "title": "解脱弃舍瑜伽",
        "subtitle": "弃舍与归依的圆满"
      }
    },
    "tags": {
      "Arjuna's Dilemma": "阿周那的困惑",
      "Transcendental Knowledge": "超然知识",
      "Impermanence": "无常",
      "Stillness": "宁静",
      "Detachment": "无执",
      "Balance": "平衡",
      "Mindfulness": "正念",
      "Path of Selfless Service": "无私行动",
      "Authenticity": "真诚",
      "Path of Knowledge and the Disciplines of Action": "知识与行动",
      "Purpose": "使命",
      "Path of Renunciation": "弃舍之道",
      "Path of Meditation": "冥想之道",
      "Self-Belief": "自信",
      "Focus": "专注",
      "Self-Knowledge and Enlightenment": "自我觉悟",
      "Path of the Eternal God": "永恒之道",
      "Yoga through the King of Sciences": "至高学问",
      "Yoga through Appreciating the Infinite Opulences of God": "无限荣耀",
      "Yoga through Beholding the Cosmic Form of God": "宇宙法相",
      "The Yoga of Devotion": "虔诚瑜伽",
      "Peace": "平和",
      "Yoga through Distinguishing the Field and the Knower of the Field": "田与知田者",
      "Yoga through Understanding the Three Modes of Material Nature": "自然三德",
      "The Yoga of the Supreme Divine Personality": "至高人格",
      "Yoga through Discerning the Divine and Demoniac Natures": "神魔之辨",
      "Yoga through Discerning the Three Divisions of Faith": "信念之辨",
      "Yoga through the Perfection of Renunciation and Surrender": "解脱与归依",
      "Surrender": "归依"
    }
  },

  es: {
    "chapters": {
      "1": {
        "title": "Arjuna Visada Yoga",
        "subtitle": "El dilema de Arjuna"
      },
      "2": {
        "title": "Sankhya Yoga",
        "subtitle": "Conocimiento trascendental"
      },
      "3": {
        "title": "Karma Yoga",
        "subtitle": "Sendero de la acción desinteresada"
      },
      "4": {
        "title": "Jnana Karma Sanyasa Yoga",
        "subtitle": "Conocimiento y acción"
      },
      "5": {
        "title": "Karma Sanyasa Yoga",
        "subtitle": "Sendero de la renuncia"
      },
      "6": {
        "title": "Dhyana Yoga",
        "subtitle": "Sendero de la meditación"
      },
      "7": {
        "title": "Gyaan Vigyana Yoga",
        "subtitle": "Autoconocimiento e iluminación"
      },
      "8": {
        "title": "Akshara Brahma Yoga",
        "subtitle": "Sendero de lo eterno"
      },
      "9": {
        "title": "Raja Vidya Yoga",
        "subtitle": "El rey de las ciencias"
      },
      "10": {
        "title": "Vibhooti Yoga",
        "subtitle": "Las opulencias divinas"
      },
      "11": {
        "title": "Vishwaroopa Darshana Yoga",
        "subtitle": "La forma cósmica"
      },
      "12": {
        "title": "Bhakti Yoga",
        "subtitle": "El yoga de la devoción"
      },
      "13": {
        "title": "Ksetra Ksetrajna Yoga",
        "subtitle": "El campo y el conocedor"
      },
      "14": {
        "title": "Gunatraya Vibhaga Yoga",
        "subtitle": "Las tres modalidades"
      },
      "15": {
        "title": "Purushottama Yoga",
        "subtitle": "La Persona Suprema"
      },
      "16": {
        "title": "Daivasura Sampad Yoga",
        "subtitle": "Naturaleza divina y demoníaca"
      },
      "17": {
        "title": "Sraddhatraya Vibhaga Yoga",
        "subtitle": "Las tres clases de fe"
      },
      "18": {
        "title": "Moksha Sanyaas Yoga",
        "subtitle": "Renuncia y entrega"
      }
    },
    "tags": {
      "Arjuna's Dilemma": "Dilema de Arjuna",
      "Transcendental Knowledge": "Conocimiento trascendental",
      "Impermanence": "Impermanencia",
      "Stillness": "Quietud",
      "Detachment": "Desapego",
      "Balance": "Equilibrio",
      "Mindfulness": "Atención plena",
      "Path of Selfless Service": "Acción desinteresada",
      "Authenticity": "Autenticidad",
      "Path of Knowledge and the Disciplines of Action": "Conocimiento y acción",
      "Purpose": "Propósito",
      "Path of Renunciation": "Renuncia",
      "Path of Meditation": "Meditación",
      "Self-Belief": "Autoconfianza",
      "Focus": "Enfoque",
      "Self-Knowledge and Enlightenment": "Autoconocimiento",
      "Path of the Eternal God": "Sendero eterno",
      "Yoga through the King of Sciences": "Ciencia suprema",
      "Yoga through Appreciating the Infinite Opulences of God": "Opulencia divina",
      "Yoga through Beholding the Cosmic Form of God": "Forma cósmica",
      "The Yoga of Devotion": "Devoción",
      "Peace": "Paz",
      "Yoga through Distinguishing the Field and the Knower of the Field": "Campo y conocedor",
      "Yoga through Understanding the Three Modes of Material Nature": "Tres modalidades",
      "The Yoga of the Supreme Divine Personality": "Persona Suprema",
      "Yoga through Discerning the Divine and Demoniac Natures": "Divino y demoníaco",
      "Yoga through Discerning the Three Divisions of Faith": "Tres clases de fe",
      "Yoga through the Perfection of Renunciation and Surrender": "Liberación y entrega",
      "Surrender": "Entrega"
    }
  },

  de: {
    "chapters": {
      "1": {
        "title": "Arjuna Visada Yoga",
        "subtitle": "Arjunas Dilemma"
      },
      "2": {
        "title": "Sankhya Yoga",
        "subtitle": "Transzendentales Wissen"
      },
      "3": {
        "title": "Karma Yoga",
        "subtitle": "Pfad des selbstlosen Handelns"
      },
      "4": {
        "title": "Jnana Karma Sanyasa Yoga",
        "subtitle": "Wissen und Handeln"
      },
      "5": {
        "title": "Karma Sanyasa Yoga",
        "subtitle": "Pfad der Entsagung"
      },
      "6": {
        "title": "Dhyana Yoga",
        "subtitle": "Pfad der Meditation"
      },
      "7": {
        "title": "Gyaan Vigyana Yoga",
        "subtitle": "Selbsterkenntnis und Erleuchtung"
      },
      "8": {
        "title": "Akshara Brahma Yoga",
        "subtitle": "Pfad des Ewigen"
      },
      "9": {
        "title": "Raja Vidya Yoga",
        "subtitle": "Königliches Wissen"
      },
      "10": {
        "title": "Vibhooti Yoga",
        "subtitle": "Göttliche Herrlichkeit"
      },
      "11": {
        "title": "Vishwaroopa Darshana Yoga",
        "subtitle": "Die kosmische Gestalt"
      },
      "12": {
        "title": "Bhakti Yoga",
        "subtitle": "Yoga der Hingabe"
      },
      "13": {
        "title": "Ksetra Ksetrajna Yoga",
        "subtitle": "Das Feld und der Kenner"
      },
      "14": {
        "title": "Gunatraya Vibhaga Yoga",
        "subtitle": "Die drei Erscheinungsweisen"
      },
      "15": {
        "title": "Purushottama Yoga",
        "subtitle": "Das Höchste Wesen"
      },
      "16": {
        "title": "Daivasura Sampad Yoga",
        "subtitle": "Göttliche und dämonische Natur"
      },
      "17": {
        "title": "Sraddhatraya Vibhaga Yoga",
        "subtitle": "Die drei Arten des Glaubens"
      },
      "18": {
        "title": "Moksha Sanyaas Yoga",
        "subtitle": "Entsagung und Hingabe"
      }
    },
    "tags": {
      "Arjuna's Dilemma": "Arjunas Dilemma",
      "Transcendental Knowledge": "Transzendentales Wissen",
      "Impermanence": "Vergänglichkeit",
      "Stillness": "Stille",
      "Detachment": "Gelassenheit",
      "Balance": "Balance",
      "Mindfulness": "Achtsamkeit",
      "Path of Selfless Service": "Selbstloses Handeln",
      "Authenticity": "Authentizität",
      "Path of Knowledge and the Disciplines of Action": "Wissen und Handeln",
      "Purpose": "Bestimmung",
      "Path of Renunciation": "Entsagung",
      "Path of Meditation": "Meditation",
      "Self-Belief": "Selbstvertrauen",
      "Focus": "Fokus",
      "Self-Knowledge and Enlightenment": "Selbsterkenntnis",
      "Path of the Eternal God": "Ewiger Pfad",
      "Yoga through the King of Sciences": "Höchstes Wissen",
      "Yoga through Appreciating the Infinite Opulences of God": "Göttliche Fülle",
      "Yoga through Beholding the Cosmic Form of God": "Kosmische Gestalt",
      "The Yoga of Devotion": "Hingabe",
      "Peace": "Frieden",
      "Yoga through Distinguishing the Field and the Knower of the Field": "Feld und Kenner",
      "Yoga through Understanding the Three Modes of Material Nature": "Drei Gunas",
      "The Yoga of the Supreme Divine Personality": "Höchstes Wesen",
      "Yoga through Discerning the Divine and Demoniac Natures": "Göttlich und dämonisch",
      "Yoga through Discerning the Three Divisions of Faith": "Arten des Glaubens",
      "Yoga through the Perfection of Renunciation and Surrender": "Befreiung und Hingabe",
      "Surrender": "Hingabe"
    }
  },

  ja: {
    "chapters": {
      "1": {
        "title": "アルジュナ悲嘆のヨーガ",
        "subtitle": "アルジュナの苦悩"
      },
      "2": {
        "title": "サーンキヤ・ヨーガ",
        "subtitle": "超越的知識の道"
      },
      "3": {
        "title": "カルマ・ヨーガ",
        "subtitle": "無私の行為の道"
      },
      "4": {
        "title": "ジュニャーナ・カルマ・ヨーガ",
        "subtitle": "知と行為の道"
      },
      "5": {
        "title": "カルマ・サンニャーサ・ヨーガ",
        "subtitle": "放棄と行為の道"
      },
      "6": {
        "title": "ディヤーナ・ヨーガ",
        "subtitle": "瞑想の道"
      },
      "7": {
        "title": "ジュニャーナ・ヴィジュニャーナ",
        "subtitle": "自己認識と悟り"
      },
      "8": {
        "title": "アクシャラ・ブラフマン",
        "subtitle": "永遠の道"
      },
      "9": {
        "title": "ラージャ・ヴィディヤー",
        "subtitle": "王なる知のヨーガ"
      },
      "10": {
        "title": "ヴィブーティ・ヨーガ",
        "subtitle": "神の無限の栄光"
      },
      "11": {
        "title": "ヴィシュヴァルーパ・ダルシャナ",
        "subtitle": "宇宙の姿の顕現"
      },
      "12": {
        "title": "バクティ・ヨーガ",
        "subtitle": "信愛のヨーガ"
      },
      "13": {
        "title": "クシェートラ・クシェートラジュニャ",
        "subtitle": "場と場を知る者"
      },
      "14": {
        "title": "グナトラヤ・ヴィバーガ",
        "subtitle": "自然の三性質"
      },
      "15": {
        "title": "プルショッタマ・ヨーガ",
        "subtitle": "至高人格神のヨーガ"
      },
      "16": {
        "title": "ダイヴァースラ・サンパド",
        "subtitle": "神性と魔性の識別"
      },
      "17": {
        "title": "シュラッダー・トラヤ",
        "subtitle": "三種の信仰"
      },
      "18": {
        "title": "モークシャ・サンニャーサ",
        "subtitle": "解脱と帰依"
      }
    },
    "tags": {
      "Arjuna's Dilemma": "アルジュナの苦悩",
      "Transcendental Knowledge": "超越的知識",
      "Impermanence": "無常",
      "Stillness": "静けさ",
      "Detachment": "無執着",
      "Balance": "調和",
      "Mindfulness": "マインドフルネス",
      "Path of Selfless Service": "無私の行為",
      "Authenticity": "誠実さ",
      "Path of Knowledge and the Disciplines of Action": "知と行為",
      "Purpose": "目的",
      "Path of Renunciation": "放棄の道",
      "Path of Meditation": "瞑想の道",
      "Self-Belief": "自己信頼",
      "Focus": "集中",
      "Self-Knowledge and Enlightenment": "自己認識",
      "Path of the Eternal God": "永遠の道",
      "Yoga through the King of Sciences": "至高の学",
      "Yoga through Appreciating the Infinite Opulences of God": "神の栄光",
      "Yoga through Beholding the Cosmic Form of God": "宇宙の姿",
      "The Yoga of Devotion": "信愛",
      "Peace": "平安",
      "Yoga through Distinguishing the Field and the Knower of the Field": "場と知る者",
      "Yoga through Understanding the Three Modes of Material Nature": "三つのグナ",
      "The Yoga of the Supreme Divine Personality": "至高の存在",
      "Yoga through Discerning the Divine and Demoniac Natures": "神性と魔性",
      "Yoga through Discerning the Three Divisions of Faith": "信仰の分類",
      "Yoga through the Perfection of Renunciation and Surrender": "解脱と帰依",
      "Surrender": "帰依"
    }
  },

  fr: {
    "chapters": {
      "1": {
        "title": "Arjuna Visada Yoga",
        "subtitle": "Le dilemme d’Arjuna"
      },
      "2": {
        "title": "Sankhya Yoga",
        "subtitle": "La connaissance transcendantale"
      },
      "3": {
        "title": "Karma Yoga",
        "subtitle": "La voie de l’action désintéressée"
      },
      "4": {
        "title": "Jnana Karma Sanyasa Yoga",
        "subtitle": "Connaissance et action"
      },
      "5": {
        "title": "Karma Sanyasa Yoga",
        "subtitle": "La voie du renoncement"
      },
      "6": {
        "title": "Dhyana Yoga",
        "subtitle": "La voie de la méditation"
      },
      "7": {
        "title": "Gyaan Vigyana Yoga",
        "subtitle": "Connaissance de soi"
      },
      "8": {
        "title": "Akshara Brahma Yoga",
        "subtitle": "La voie de l’Éternel"
      },
      "9": {
        "title": "Raja Vidya Yoga",
        "subtitle": "La science royale"
      },
      "10": {
        "title": "Vibhooti Yoga",
        "subtitle": "Les opulences divines"
      },
      "11": {
        "title": "Vishwaroopa Darshana Yoga",
        "subtitle": "La forme cosmique"
      },
      "12": {
        "title": "Bhakti Yoga",
        "subtitle": "Le yoga de la dévotion"
      },
      "13": {
        "title": "Ksetra Ksetrajna Yoga",
        "subtitle": "Le champ et le connaisseur"
      },
      "14": {
        "title": "Gunatraya Vibhaga Yoga",
        "subtitle": "Les trois gunas"
      },
      "15": {
        "title": "Purushottama Yoga",
        "subtitle": "La Personne Suprême"
      },
      "16": {
        "title": "Daivasura Sampad Yoga",
        "subtitle": "Natures divine et démoniaque"
      },
      "17": {
        "title": "Sraddhatraya Vibhaga Yoga",
        "subtitle": "Les trois sortes de foi"
      },
      "18": {
        "title": "Moksha Sanyaas Yoga",
        "subtitle": "Renoncement et abandon"
      }
    },
    "tags": {
      "Arjuna's Dilemma": "Dilemme d’Arjuna",
      "Transcendental Knowledge": "Connaissance transcendantale",
      "Impermanence": "Impermanence",
      "Stillness": "Quiétude",
      "Detachment": "Détachement",
      "Balance": "Équilibre",
      "Mindfulness": "Pleine conscience",
      "Path of Selfless Service": "Action désintéressée",
      "Authenticity": "Authenticité",
      "Path of Knowledge and the Disciplines of Action": "Connaissance et action",
      "Purpose": "Sens",
      "Path of Renunciation": "Renoncement",
      "Path of Meditation": "Méditation",
      "Self-Belief": "Confiance en soi",
      "Focus": "Concentration",
      "Self-Knowledge and Enlightenment": "Connaissance de soi",
      "Path of the Eternal God": "Voie éternelle",
      "Yoga through the King of Sciences": "Science suprême",
      "Yoga through Appreciating the Infinite Opulences of God": "Opulence divine",
      "Yoga through Beholding the Cosmic Form of God": "Forme cosmique",
      "The Yoga of Devotion": "Dévotion",
      "Peace": "Paix",
      "Yoga through Distinguishing the Field and the Knower of the Field": "Champ et connaisseur",
      "Yoga through Understanding the Three Modes of Material Nature": "Trois gunas",
      "The Yoga of the Supreme Divine Personality": "Personne Suprême",
      "Yoga through Discerning the Divine and Demoniac Natures": "Divin et démoniaque",
      "Yoga through Discerning the Three Divisions of Faith": "Trois sortes de foi",
      "Yoga through the Perfection of Renunciation and Surrender": "Libération et abandon",
      "Surrender": "Abandon"
    }
  },

  'pt-BR': {
    "chapters": {
      "1": {
        "title": "Arjuna Visada Yoga",
        "subtitle": "O dilema de Arjuna"
      },
      "2": {
        "title": "Sankhya Yoga",
        "subtitle": "Conhecimento transcendental"
      },
      "3": {
        "title": "Karma Yoga",
        "subtitle": "Caminho da ação altruísta"
      },
      "4": {
        "title": "Jnana Karma Sanyasa Yoga",
        "subtitle": "Conhecimento e ação"
      },
      "5": {
        "title": "Karma Sanyasa Yoga",
        "subtitle": "Caminho da renúncia"
      },
      "6": {
        "title": "Dhyana Yoga",
        "subtitle": "Caminho da meditação"
      },
      "7": {
        "title": "Gyaan Vigyana Yoga",
        "subtitle": "Autoconhecimento e iluminação"
      },
      "8": {
        "title": "Akshara Brahma Yoga",
        "subtitle": "Caminho do Eterno"
      },
      "9": {
        "title": "Raja Vidya Yoga",
        "subtitle": "O rei das ciências"
      },
      "10": {
        "title": "Vibhooti Yoga",
        "subtitle": "As opulências divinas"
      },
      "11": {
        "title": "Vishwaroopa Darshana Yoga",
        "subtitle": "A forma cósmica"
      },
      "12": {
        "title": "Bhakti Yoga",
        "subtitle": "O yoga da devoção"
      },
      "13": {
        "title": "Ksetra Ksetrajna Yoga",
        "subtitle": "O campo e o conhecedor"
      },
      "14": {
        "title": "Gunatraya Vibhaga Yoga",
        "subtitle": "Os três modos da natureza"
      },
      "15": {
        "title": "Purushottama Yoga",
        "subtitle": "A Pessoa Suprema"
      },
      "16": {
        "title": "Daivasura Sampad Yoga",
        "subtitle": "Natureza divina e demoníaca"
      },
      "17": {
        "title": "Sraddhatraya Vibhaga Yoga",
        "subtitle": "Os três tipos de fé"
      },
      "18": {
        "title": "Moksha Sanyaas Yoga",
        "subtitle": "Renúncia e entrega"
      }
    },
    "tags": {
      "Arjuna's Dilemma": "Dilema de Arjuna",
      "Transcendental Knowledge": "Conhecimento transcendental",
      "Impermanence": "Impermanência",
      "Stillness": "Quietude",
      "Detachment": "Desapego",
      "Balance": "Equilíbrio",
      "Mindfulness": "Atenção plena",
      "Path of Selfless Service": "Ação altruísta",
      "Authenticity": "Autenticidade",
      "Path of Knowledge and the Disciplines of Action": "Conhecimento e ação",
      "Purpose": "Propósito",
      "Path of Renunciation": "Renúncia",
      "Path of Meditation": "Meditação",
      "Self-Belief": "Autoconfiança",
      "Focus": "Foco",
      "Self-Knowledge and Enlightenment": "Autoconhecimento",
      "Path of the Eternal God": "Caminho eterno",
      "Yoga through the King of Sciences": "Ciência suprema",
      "Yoga through Appreciating the Infinite Opulences of God": "Opulência divina",
      "Yoga through Beholding the Cosmic Form of God": "Forma cósmica",
      "The Yoga of Devotion": "Devoção",
      "Peace": "Paz",
      "Yoga through Distinguishing the Field and the Knower of the Field": "Campo e conhecedor",
      "Yoga through Understanding the Three Modes of Material Nature": "Três modos",
      "The Yoga of the Supreme Divine Personality": "Pessoa Suprema",
      "Yoga through Discerning the Divine and Demoniac Natures": "Divino e demoníaco",
      "Yoga through Discerning the Three Divisions of Faith": "Tipos de fé",
      "Yoga through the Perfection of Renunciation and Surrender": "Libertação e entrega",
      "Surrender": "Entrega"
    }
  },

  ko: {
    "chapters": {
      "1": {
        "title": "아르주나의 비탄 요가",
        "subtitle": "아르주나의 고뇌"
      },
      "2": {
        "title": "상키야 요가",
        "subtitle": "초월적 지식의 길"
      },
      "3": {
        "title": "카르마 요가",
        "subtitle": "무사심 행위의 길"
      },
      "4": {
        "title": "즈냐나 카르마 요가",
        "subtitle": "지식과 행위의 조화"
      },
      "5": {
        "title": "카르마 산냐사 요가",
        "subtitle": "포기와 행위의 길"
      },
      "6": {
        "title": "디야나 요가",
        "subtitle": "명상의 길"
      },
      "7": {
        "title": "즈냐나 비즈냐나 요가",
        "subtitle": "자아 인식과 깨달음"
      },
      "8": {
        "title": "악샤라 브라흐마 요가",
        "subtitle": "영원한 브라흐만의 길"
      },
      "9": {
        "title": "라자 비디야 요가",
        "subtitle": "왕의 지혜와 비밀"
      },
      "10": {
        "title": "비부티 요가",
        "subtitle": "신의 무한한 영광"
      },
      "11": {
        "title": "비슈바루파 다르샤나",
        "subtitle": "우주적 형상의 현현"
      },
      "12": {
        "title": "박티 요가",
        "subtitle": "헌신의 요가"
      },
      "13": {
        "title": "크셰트라 크셰트라즈냐",
        "subtitle": "장과 장을 아는 자"
      },
      "14": {
        "title": "구나트라야 비바가",
        "subtitle": "물질의 세 가지 성질"
      },
      "15": {
        "title": "푸루쇼타마 요가",
        "subtitle": "지존자의 요가"
      },
      "16": {
        "title": "다이바수라 삼파드",
        "subtitle": "신성과 마성의 분별"
      },
      "17": {
        "title": "슈라다트라야 비바가",
        "subtitle": "세 가지 믿음"
      },
      "18": {
        "title": "모크샤 산냐사 요가",
        "subtitle": "해탈과 귀의"
      }
    },
    "tags": {
      "Arjuna's Dilemma": "아르주나의 고뇌",
      "Transcendental Knowledge": "초월적 지식",
      "Impermanence": "무상함",
      "Stillness": "고요함",
      "Detachment": "무집착",
      "Balance": "균형",
      "Mindfulness": "마음챙김",
      "Path of Selfless Service": "무사심 행위",
      "Authenticity": "진정성",
      "Path of Knowledge and the Disciplines of Action": "지식과 행위",
      "Purpose": "목적",
      "Path of Renunciation": "포기의 길",
      "Path of Meditation": "명상의 길",
      "Self-Belief": "자기신뢰",
      "Focus": "집중",
      "Self-Knowledge and Enlightenment": "자아 인식",
      "Path of the Eternal God": "영원한 길",
      "Yoga through the King of Sciences": "지존의 지혜",
      "Yoga through Appreciating the Infinite Opulences of God": "신의 영광",
      "Yoga through Beholding the Cosmic Form of God": "우주적 형상",
      "The Yoga of Devotion": "헌신",
      "Peace": "평화",
      "Yoga through Distinguishing the Field and the Knower of the Field": "장과 아는 자",
      "Yoga through Understanding the Three Modes of Material Nature": "세 가지 구나",
      "The Yoga of the Supreme Divine Personality": "지존자",
      "Yoga through Discerning the Divine and Demoniac Natures": "신성과 마성",
      "Yoga through Discerning the Three Divisions of Faith": "믿음의 분류",
      "Yoga through the Perfection of Renunciation and Surrender": "해탈과 귀의",
      "Surrender": "귀의"
    }
  },

  ru: {
    "chapters": {
      "1": {
        "title": "Арджуна-вишада-йога",
        "subtitle": "Дилемма Арджуны"
      },
      "2": {
        "title": "Санкхья-йога",
        "subtitle": "Трансцендентное знание"
      },
      "3": {
        "title": "Карма-йога",
        "subtitle": "Путь бескорыстного действия"
      },
      "4": {
        "title": "Джняна-карма-санньяса-йога",
        "subtitle": "Знание и действие"
      },
      "5": {
        "title": "Карма-санньяса-йога",
        "subtitle": "Путь отречения"
      },
      "6": {
        "title": "Дхьяна-йога",
        "subtitle": "Путь медитации"
      },
      "7": {
        "title": "Джняна-виджняна-йога",
        "subtitle": "Самопознание и просветление"
      },
      "8": {
        "title": "Акшара-брахма-йога",
        "subtitle": "Путь Вечного"
      },
      "9": {
        "title": "Раджа-видья-йога",
        "subtitle": "Царское знание"
      },
      "10": {
        "title": "Вибхути-йога",
        "subtitle": "Божественные совершенства"
      },
      "11": {
        "title": "Вишварупа-даршана-йога",
        "subtitle": "Вселенская форма"
      },
      "12": {
        "title": "Бхакти-йога",
        "subtitle": "Йога преданности"
      },
      "13": {
        "title": "Кшетра-кшетраджня-йога",
        "subtitle": "Поле и знающий поле"
      },
      "14": {
        "title": "Гунатрая-вибхага-йога",
        "subtitle": "Три гуны природы"
      },
      "15": {
        "title": "Пурушоттама-йога",
        "subtitle": "Высшая Личность"
      },
      "16": {
        "title": "Дайвасура-сампад-йога",
        "subtitle": "Божественная и демоническая природа"
      },
      "17": {
        "title": "Шраддхатрая-вибхага-йога",
        "subtitle": "Три вида веры"
      },
      "18": {
        "title": "Мокша-санньяса-йога",
        "subtitle": "Отречение и предание"
      }
    },
    "tags": {
      "Arjuna's Dilemma": "Дилемма Арджуны",
      "Transcendental Knowledge": "Высшее знание",
      "Impermanence": "Непостоянство",
      "Stillness": "Тишина",
      "Detachment": "Непривязанность",
      "Balance": "Равновесие",
      "Mindfulness": "Осознанность",
      "Path of Selfless Service": "Бескорыстный труд",
      "Authenticity": "Подлинность",
      "Path of Knowledge and the Disciplines of Action": "Знание и действие",
      "Purpose": "Предназначение",
      "Path of Renunciation": "Отречение",
      "Path of Meditation": "Медитация",
      "Self-Belief": "Вера в себя",
      "Focus": "Фокус",
      "Self-Knowledge and Enlightenment": "Самопознание",
      "Path of the Eternal God": "Вечный путь",
      "Yoga through the King of Sciences": "Царское знание",
      "Yoga through Appreciating the Infinite Opulences of God": "Божественное величие",
      "Yoga through Beholding the Cosmic Form of God": "Вселенская форма",
      "The Yoga of Devotion": "Преданность",
      "Peace": "Мир",
      "Yoga through Distinguishing the Field and the Knower of the Field": "Поле и знающий",
      "Yoga through Understanding the Three Modes of Material Nature": "Три гуны",
      "The Yoga of the Supreme Divine Personality": "Высшая Личность",
      "Yoga through Discerning the Divine and Demoniac Natures": "Добро и зло",
      "Yoga through Discerning the Three Divisions of Faith": "Три вида веры",
      "Yoga through the Perfection of Renunciation and Surrender": "Освобождение",
      "Surrender": "Предание"
    }
  },

  it: {
    "chapters": {
      "1": {
        "title": "Arjuna Visada Yoga",
        "subtitle": "Il dilemma di Arjuna"
      },
      "2": {
        "title": "Sankhya Yoga",
        "subtitle": "Conoscenza trascendentale"
      },
      "3": {
        "title": "Karma Yoga",
        "subtitle": "Via dell’azione disinteressata"
      },
      "4": {
        "title": "Jnana Karma Sanyasa Yoga",
        "subtitle": "Conoscenza e azione"
      },
      "5": {
        "title": "Karma Sanyasa Yoga",
        "subtitle": "Via della rinuncia"
      },
      "6": {
        "title": "Dhyana Yoga",
        "subtitle": "Via della meditazione"
      },
      "7": {
        "title": "Gyaan Vigyana Yoga",
        "subtitle": "Conoscenza di sé"
      },
      "8": {
        "title": "Akshara Brahma Yoga",
        "subtitle": "Via dell’Eterno"
      },
      "9": {
        "title": "Raja Vidya Yoga",
        "subtitle": "La scienza regale"
      },
      "10": {
        "title": "Vibhooti Yoga",
        "subtitle": "Le opulenze divine"
      },
      "11": {
        "title": "Vishwaroopa Darshana Yoga",
        "subtitle": "La forma cosmica"
      },
      "12": {
        "title": "Bhakti Yoga",
        "subtitle": "Lo yoga della devozione"
      },
      "13": {
        "title": "Ksetra Ksetrajna Yoga",
        "subtitle": "Il campo e il conoscitore"
      },
      "14": {
        "title": "Gunatraya Vibhaga Yoga",
        "subtitle": "I tre guna"
      },
      "15": {
        "title": "Purushottama Yoga",
        "subtitle": "La Persona Suprema"
      },
      "16": {
        "title": "Daivasura Sampad Yoga",
        "subtitle": "Natura divina e demoniaca"
      },
      "17": {
        "title": "Sraddhatraya Vibhaga Yoga",
        "subtitle": "I tre tipi di fede"
      },
      "18": {
        "title": "Moksha Sanyaas Yoga",
        "subtitle": "Rinuncia e abbandono"
      }
    },
    "tags": {
      "Arjuna's Dilemma": "Dilemma di Arjuna",
      "Transcendental Knowledge": "Conoscenza trascendentale",
      "Impermanence": "Impermanenza",
      "Stillness": "Quiete",
      "Detachment": "Distacco",
      "Balance": "Equilibrio",
      "Mindfulness": "Consapevolezza",
      "Path of Selfless Service": "Azione disinteressata",
      "Authenticity": "Autenticità",
      "Path of Knowledge and the Disciplines of Action": "Conoscenza e azione",
      "Purpose": "Scopo",
      "Path of Renunciation": "Rinuncia",
      "Path of Meditation": "Meditazione",
      "Self-Belief": "Fiducia in sé",
      "Focus": "Concentrazione",
      "Self-Knowledge and Enlightenment": "Conoscenza di sé",
      "Path of the Eternal God": "Via eterna",
      "Yoga through the King of Sciences": "Scienza suprema",
      "Yoga through Appreciating the Infinite Opulences of God": "Opulenza divina",
      "Yoga through Beholding the Cosmic Form of God": "Forma cosmica",
      "The Yoga of Devotion": "Devozione",
      "Peace": "Pace",
      "Yoga through Distinguishing the Field and the Knower of the Field": "Campo e conoscitore",
      "Yoga through Understanding the Three Modes of Material Nature": "Tre guna",
      "The Yoga of the Supreme Divine Personality": "Persona Suprema",
      "Yoga through Discerning the Divine and Demoniac Natures": "Divino e demoniaco",
      "Yoga through Discerning the Three Divisions of Faith": "Tipi di fede",
      "Yoga through the Perfection of Renunciation and Surrender": "Liberazione e resa",
      "Surrender": "Resa"
    }
  },

  nl: {
    "chapters": {
      "1": {
        "title": "Arjuna Visada Yoga",
        "subtitle": "Arjuna’s dilemma"
      },
      "2": {
        "title": "Sankhya Yoga",
        "subtitle": "Transcendente kennis"
      },
      "3": {
        "title": "Karma Yoga",
        "subtitle": "Pad van onbaatzuchtige actie"
      },
      "4": {
        "title": "Jnana Karma Sanyasa Yoga",
        "subtitle": "Kennis en actie"
      },
      "5": {
        "title": "Karma Sanyasa Yoga",
        "subtitle": "Pad van onthechting"
      },
      "6": {
        "title": "Dhyana Yoga",
        "subtitle": "Pad van meditatie"
      },
      "7": {
        "title": "Gyaan Vigyana Yoga",
        "subtitle": "Zelfkennis en verlichting"
      },
      "8": {
        "title": "Akshara Brahma Yoga",
        "subtitle": "Pad van het Eeuwige"
      },
      "9": {
        "title": "Raja Vidya Yoga",
        "subtitle": "De koninklijke kennis"
      },
      "10": {
        "title": "Vibhooti Yoga",
        "subtitle": "Goddelijke pracht"
      },
      "11": {
        "title": "Vishwaroopa Darshana Yoga",
        "subtitle": "De kosmische vorm"
      },
      "12": {
        "title": "Bhakti Yoga",
        "subtitle": "De yoga van toewijding"
      },
      "13": {
        "title": "Ksetra Ksetrajna Yoga",
        "subtitle": "Het veld en de kenner"
      },
      "14": {
        "title": "Gunatraya Vibhaga Yoga",
        "subtitle": "De drie guna’s"
      },
      "15": {
        "title": "Purushottama Yoga",
        "subtitle": "De Hoogste Persoon"
      },
      "16": {
        "title": "Daivasura Sampad Yoga",
        "subtitle": "Goddelijke en demonische aard"
      },
      "17": {
        "title": "Sraddhatraya Vibhaga Yoga",
        "subtitle": "Drie soorten geloof"
      },
      "18": {
        "title": "Moksha Sanyaas Yoga",
        "subtitle": "Onthechting en overgave"
      }
    },
    "tags": {
      "Arjuna's Dilemma": "Arjuna’s dilemma",
      "Transcendental Knowledge": "Transcendente kennis",
      "Impermanence": "Vergankelijkheid",
      "Stillness": "Stilte",
      "Detachment": "Onthechting",
      "Balance": "Balans",
      "Mindfulness": "Opmerkzaamheid",
      "Path of Selfless Service": "Onbaatzuchtig werk",
      "Authenticity": "Authenticiteit",
      "Path of Knowledge and the Disciplines of Action": "Kennis en actie",
      "Purpose": "Doel",
      "Path of Renunciation": "Onthechting",
      "Path of Meditation": "Meditatie",
      "Self-Belief": "Zelfvertrouwen",
      "Focus": "Focus",
      "Self-Knowledge and Enlightenment": "Zelfkennis",
      "Path of the Eternal God": "Eeuwig pad",
      "Yoga through the King of Sciences": "Hoogste kennis",
      "Yoga through Appreciating the Infinite Opulences of God": "Goddelijke overvloed",
      "Yoga through Beholding the Cosmic Form of God": "Kosmische vorm",
      "The Yoga of Devotion": "Toewijding",
      "Peace": "Vrede",
      "Yoga through Distinguishing the Field and the Knower of the Field": "Veld en kenner",
      "Yoga through Understanding the Three Modes of Material Nature": "Drie guna’s",
      "The Yoga of the Supreme Divine Personality": "Hoogste Persoon",
      "Yoga through Discerning the Divine and Demoniac Natures": "Goddelijk en demonisch",
      "Yoga through Discerning the Three Divisions of Faith": "Soorten geloof",
      "Yoga through the Perfection of Renunciation and Surrender": "Bevrijding en overgave",
      "Surrender": "Overgave"
    }
  },

  pl: {
    "chapters": {
      "1": {
        "title": "Arjuna Visada Yoga",
        "subtitle": "Dylemat Ardżuny"
      },
      "2": {
        "title": "Sankhya Yoga",
        "subtitle": "Wiedza transcendentalna"
      },
      "3": {
        "title": "Karma Yoga",
        "subtitle": "Ścieżka bezinteresownego działania"
      },
      "4": {
        "title": "Jnana Karma Sanyasa Yoga",
        "subtitle": "Wiedza i działanie"
      },
      "5": {
        "title": "Karma Sanyasa Yoga",
        "subtitle": "Ścieżka wyrzeczenia"
      },
      "6": {
        "title": "Dhyana Yoga",
        "subtitle": "Ścieżka medytacji"
      },
      "7": {
        "title": "Gyaan Vigyana Yoga",
        "subtitle": "Samopoznanie i oświecenie"
      },
      "8": {
        "title": "Akshara Brahma Yoga",
        "subtitle": "Ścieżka Wiecznego"
      },
      "9": {
        "title": "Raja Vidya Yoga",
        "subtitle": "Królewska wiedza"
      },
      "10": {
        "title": "Vibhooti Yoga",
        "subtitle": "Boskie przymioty"
      },
      "11": {
        "title": "Vishwaroopa Darshana Yoga",
        "subtitle": "Kosmiczna forma"
      },
      "12": {
        "title": "Bhakti Yoga",
        "subtitle": "Joga oddania"
      },
      "13": {
        "title": "Ksetra Ksetrajna Yoga",
        "subtitle": "Pole i znający pole"
      },
      "14": {
        "title": "Gunatraya Vibhaga Yoga",
        "subtitle": "Trzy guny natury"
      },
      "15": {
        "title": "Purushottama Yoga",
        "subtitle": "Najwyższa Osoba"
      },
      "16": {
        "title": "Daivasura Sampad Yoga",
        "subtitle": "Natura boska i demoniczna"
      },
      "17": {
        "title": "Sraddhatraya Vibhaga Yoga",
        "subtitle": "Trzy rodzaje wiary"
      },
      "18": {
        "title": "Moksha Sanyaas Yoga",
        "subtitle": "Wyrzeczenie i oddanie"
      }
    },
    "tags": {
      "Arjuna's Dilemma": "Dylemat Ardżuny",
      "Transcendental Knowledge": "Wiedza transcendentalna",
      "Impermanence": "Nietrwałość",
      "Stillness": "Cisza",
      "Detachment": "Nieprzywiązanie",
      "Balance": "Równowaga",
      "Mindfulness": "Uważność",
      "Path of Selfless Service": "Bezinteresowne działanie",
      "Authenticity": "Autentyczność",
      "Path of Knowledge and the Disciplines of Action": "Wiedza i działanie",
      "Purpose": "Cel",
      "Path of Renunciation": "Wyrzeczenie",
      "Path of Meditation": "Medytacja",
      "Self-Belief": "Wiara w siebie",
      "Focus": "Skupienie",
      "Self-Knowledge and Enlightenment": "Samopoznanie",
      "Path of the Eternal God": "Wieczna ścieżka",
      "Yoga through the King of Sciences": "Najwyższa wiedza",
      "Yoga through Appreciating the Infinite Opulences of God": "Boskie bogactwo",
      "Yoga through Beholding the Cosmic Form of God": "Kosmiczna forma",
      "The Yoga of Devotion": "Oddanie",
      "Peace": "Pokój",
      "Yoga through Distinguishing the Field and the Knower of the Field": "Pole i znający",
      "Yoga through Understanding the Three Modes of Material Nature": "Trzy guny",
      "The Yoga of the Supreme Divine Personality": "Najwyższa Osoba",
      "Yoga through Discerning the Divine and Demoniac Natures": "Boskie i demoniczne",
      "Yoga through Discerning the Three Divisions of Faith": "Rodzaje wiary",
      "Yoga through the Perfection of Renunciation and Surrender": "Wyzwolenie i oddanie",
      "Surrender": "Oddanie"
    }
  },

  tr: {
    "chapters": {
      "1": {
        "title": "Arjuna Visada Yoga",
        "subtitle": "Arjuna’nın İkilemi"
      },
      "2": {
        "title": "Sankhya Yoga",
        "subtitle": "Aşkın Bilgi"
      },
      "3": {
        "title": "Karma Yoga",
        "subtitle": "Çıkarsız Eylem Yolu"
      },
      "4": {
        "title": "Jnana Karma Sanyasa Yoga",
        "subtitle": "Bilgi ve Eylem"
      },
      "5": {
        "title": "Karma Sanyasa Yoga",
        "subtitle": "Feragat Yolu"
      },
      "6": {
        "title": "Dhyana Yoga",
        "subtitle": "Meditasyon Yolu"
      },
      "7": {
        "title": "Gyaan Vigyana Yoga",
        "subtitle": "Kendini Bilme ve Aydınlanma"
      },
      "8": {
        "title": "Akshara Brahma Yoga",
        "subtitle": "Ebedi Olanın Yolu"
      },
      "9": {
        "title": "Raja Vidya Yoga",
        "subtitle": "Bilimlerin Kralı"
      },
      "10": {
        "title": "Vibhooti Yoga",
        "subtitle": "İlahi Görkem"
      },
      "11": {
        "title": "Vishwaroopa Darshana Yoga",
        "subtitle": "Kozmik Biçim"
      },
      "12": {
        "title": "Bhakti Yoga",
        "subtitle": "Adanmışlık Yogası"
      },
      "13": {
        "title": "Ksetra Ksetrajna Yoga",
        "subtitle": "Alan ve Alanı Bilen"
      },
      "14": {
        "title": "Gunatraya Vibhaga Yoga",
        "subtitle": "Üç Doğa Niteliği"
      },
      "15": {
        "title": "Purushottama Yoga",
        "subtitle": "Yüce Varlık"
      },
      "16": {
        "title": "Daivasura Sampad Yoga",
        "subtitle": "İlahi ve Şeytani Doğa"
      },
      "17": {
        "title": "Sraddhatraya Vibhaga Yoga",
        "subtitle": "Üç İnanç Türü"
      },
      "18": {
        "title": "Moksha Sanyaas Yoga",
        "subtitle": "Feragat ve Teslimiyet"
      }
    },
    "tags": {
      "Arjuna's Dilemma": "Arjuna’nın İkilemi",
      "Transcendental Knowledge": "Aşkın Bilgi",
      "Impermanence": "Geçicilik",
      "Stillness": "Dinginlik",
      "Detachment": "Bağsızlık",
      "Balance": "Denge",
      "Mindfulness": "Farkındalık",
      "Path of Selfless Service": "Çıkarsız Hizmet",
      "Authenticity": "Özgünlük",
      "Path of Knowledge and the Disciplines of Action": "Bilgi ve Eylem",
      "Purpose": "Amaç",
      "Path of Renunciation": "Feragat",
      "Path of Meditation": "Meditasyon",
      "Self-Belief": "Özgüven",
      "Focus": "Odak",
      "Self-Knowledge and Enlightenment": "Kendini Bilme",
      "Path of the Eternal God": "Ebedi Yol",
      "Yoga through the King of Sciences": "Yüce Bilim",
      "Yoga through Appreciating the Infinite Opulences of God": "İlahi Görkem",
      "Yoga through Beholding the Cosmic Form of God": "Kozmik Biçim",
      "The Yoga of Devotion": "Adanmışlık",
      "Peace": "Huzur",
      "Yoga through Distinguishing the Field and the Knower of the Field": "Alan ve Bilen",
      "Yoga through Understanding the Three Modes of Material Nature": "Üç Guna",
      "The Yoga of the Supreme Divine Personality": "Yüce Varlık",
      "Yoga through Discerning the Divine and Demoniac Natures": "İlahi ve Şeytani",
      "Yoga through Discerning the Three Divisions of Faith": "İnanç Türleri",
      "Yoga through the Perfection of Renunciation and Surrender": "Kurtuluş ve Teslimiyet",
      "Surrender": "Teslimiyet"
    }
  },

};

export function localizeTag(tag, language = 'en') {
  if (!tag || language === 'en') return tag;
  return LOCALIZED_META[language]?.tags?.[tag] || tag;
}

export function localizeChapter(chapter, language = 'en') {
  if (!chapter || language === 'en') return chapter;
  const localized = LOCALIZED_META[language]?.chapters?.[chapter.number];
  if (!localized) return chapter;
  return {
    ...chapter,
    title: localized.title || chapter.title,
    subtitle: localized.subtitle || chapter.subtitle,
  };
}
