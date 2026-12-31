/**
 * Localized UI strings for GitaZ.
 * Currently translated for English (en), Hindi (hi), Sanskrit (sa), and Marathi (mr).
 * Missing keys gracefully fall back to English.
 */
export const UI_STRINGS = {
  en: {
    appName: 'GitaZ',
    chapterLabel: 'Chapter',
    verseLabel: 'Verse',
    versesLabel: 'verses',
    verseSingular: 'verse',
    chShort: 'Ch',
    topBar: {
      chapters: 'Chapters',
      browseChapters: 'Browse chapters',
      decreaseFont: 'Decrease text size',
      increaseFont: 'Increase text size',
      smallerText: 'Smaller text',
      largerText: 'Larger text',
      changeLanguage: 'Change language',
      showAllChapters: 'Show all chapters',
      showSavedVerses: 'Show saved verses',
      showingSaved: 'Showing saved',
      saved: 'Saved',
      lightMode: 'Light mode',
      darkMode: 'Dark mode',
      switchToLight: 'Switch to warm parchment light mode',
      switchToDark: 'Switch to warm dusk dark mode',
      about: 'About',
    },
    verse: {
      listen: 'Listen',
      stop: 'Stop',
      readAloud: 'Read aloud',
      stopReading: 'Stop reading',
      readVerseAloud: 'Read verse aloud',
      stopReadingVerse: 'Stop reading verse aloud',
      previous: 'Previous verse',
      next: 'Next verse',
      stageAria: 'Verse reader. Tap left or right to navigate, or use the previous and next buttons.',
    },
    dock: {
      unpack: 'Unpack',
      saveVerse: 'Save verse',
      removeSaved: 'Remove from saved',
      saved: 'Saved',
      share: 'Copy / Share',
      shareAria: 'Copy or share verse',
      copiedToast: 'Verse copied to clipboard',
      copyFailedToast: 'Could not copy verse',
    },
    emptySaved: {
      title: 'No saved verses yet',
      body: 'Tap the heart icon on any verse that hits home to keep it in your quiet corner.',
      backToChapter: 'Back to Chapter',
    },
    insight: {
      originalSanskrit: 'Original Sanskrit',
      deeperMeaning: 'Deeper Meaning',
      modernTake: 'Modern Take',
      close: 'Close insight',
      readInsightAloud: 'Read insight aloud',
      stopReadingInsight: 'Stop reading insight aloud',
    },
    chapters: {
      kicker: 'Bhagavad Gita',
      title: 'Chapters',
      close: 'Close chapters',
      searchPlaceholder: 'Jump to 2.47 or search verses…',
      clearSearch: 'Clear search',
      jumpTo: 'Jump to',
      resultsLabel: 'Matching Verses',
      noResults: 'No matching verses found.',
    },
    share: {
      title: 'Share Verse',
      close: 'Close share',
      formatLabel: 'Quote card aspect ratio',
      storyFormat: 'Story (9:16)',
      postFormat: 'Post (1:1)',
      rendering: 'Rendering card…',
      copyText: 'Copy Text',
      shareImage: 'Save / Share Image',
      saving: 'Preparing…',
      savedImageToast: 'Quote card saved',
      sharedToast: 'Quote card shared',
      imageFailedToast: 'Could not create image',
    },
    languages: {
      kicker: 'Display Language',
      title: 'Choose Language',
      close: 'Close languages',
      availableNow: 'Available Now',
      comingSoon: 'Coming Soon',
      indianLanguages: 'Indian Languages',
      internationalLanguages: 'International Languages',
      soon: 'Soon',
    },
    about: {
      kicker: 'Srimad Bhagavad Gita',
      title: 'About',
      close: 'Close about',
      backToAbout: 'Back to about',
      lead:
        'Spoken not in a quiet temple, but in the stillness between two armies at Kurukshetra, the Srimad Bhagavad Gita meets the mind exactly where it trembles — inside hesitation, grief, and the weight of choosing what is right.',
      sub:
        'Its timeless verses do not ask you to escape life. They offer a steadier way to stand within it: act with clarity, release the grip on outcomes, and let wisdom outlast the noise. Here, every shloka arrives unhurried — one breath, one verse at a time.',
      statChapters: 'Chapters',
      statVerses: 'Verses',
      statSaved: 'Saved',
      myWebsite: 'My Website',
      sendATip: 'Send a Tip',
      footerPrivacy: 'Privacy',
      footerCredits: 'Credits',
      footerGitHub: 'GitHub',
    },
    tip: {
      kicker: 'With Gratitude',
      title: 'Send a Tip',
      intro:
        'Thank you for even opening this page. GitaZ is completely free and ad-free. If these verses have brought you a moment of calm, any small tip helps keep it alive and growing.',
      payeeName: 'Payee Name',
      upiId: 'UPI ID',
      note: 'Note',
      copy: 'Copy',
      copied: 'Copied',
      copyUpiAria: 'Copy UPI ID',
      upiCopiedToast: 'UPI ID copied',
      upiCopyFailToast: 'Could not copy UPI ID',
      paymentHint: 'In India? Scan with any UPI app, or copy the UPI ID and paste it in Paytm / PhonePe / GPay / BHIM. Outside India or paying by card/PayPal? Use Buy Me a Coffee.',
      buyMeACoffee: 'Buy Me a Coffee',
      qrFallbackTop: 'Add your UPI QR image at',
      thanks: 'Thank you sincerely for your kindness and support.',
    },
    privacy: {
      kicker: 'Simple & Respectful',
      title: 'Privacy',
      intro:
        'GitaZ is built as a quiet reading space — not a product that tracks your attention.',
      items: [
        {
          heading: 'Free & Ad-Free',
          body: 'No ads, no popups, no subscriptions, and no paywalls.',
        },
        {
          heading: 'No Accounts Required',
          body: 'You can read, bookmark, and listen without signing in or sharing personal details.',
        },
        {
          heading: 'No Tracking or Analytics',
          body: 'No third-party analytics, cookies, or tracking scripts run inside the app. Nothing is ever sold.',
        },
        {
          heading: 'Local to Your Device',
          body: 'Your saved verses, reading progress, language, theme, and text size stay in your browser local storage.',
        },
      ],
    },
    credits: {
      kicker: 'Open Sources',
      title: 'Credits',
      intro:
        'GitaZ is deeply grateful to the scholars, translators, and open-source maintainers who made these timeless verses freely accessible.',
      items: [
        {
          role: 'Dataset',
          name: 'Vedic Scriptures Open Dataset',
          detail: 'vedicscriptures.github.io',
        },
        {
          role: 'English Translation',
          name: 'Swami Gambirananda',
          detail: 'Fallback: Swami Adidevananda, A.C. Bhaktivedanta Swami Prabhupada, Swami Sivananda',
        },
        {
          role: 'Hindi Translation',
          name: 'Swami Ramsukhdas',
          detail: 'Swami Tejomayananda for Chapter 13 alignment',
        },
        {
          role: 'English Commentary (Deeper Meaning)',
          name: 'A.C. Bhaktivedanta Swami Prabhupada',
          detail: 'Fallback: Swami Sivananda',
        },
        {
          role: 'Hindi Commentary (Deeper Meaning)',
          name: 'Swami Chinmayananda',
          detail: 'Used in the Deeper Meaning insight section',
        },
      ],
    },
  },

  hi: {
    appName: 'GitaZ',
    chapterLabel: 'अध्याय',
    verseLabel: 'श्लोक',
    versesLabel: 'श्लोक',
    verseSingular: 'श्लोक',
    chShort: 'अ.',
    topBar: {
      chapters: 'अध्याय',
      browseChapters: 'अध्याय देखें',
      decreaseFont: 'अक्षर छोटे करें',
      increaseFont: 'अक्षर बड़े करें',
      smallerText: 'छोटा टेक्स्ट',
      largerText: 'बड़ा टेक्स्ट',
      changeLanguage: 'भाषा बदलें',
      showAllChapters: 'सभी अध्याय दिखाएँ',
      showSavedVerses: 'सहेजे गए श्लोक देखें',
      showingSaved: 'सहेजे गए श्लोक',
      saved: 'सहेजे गए',
      lightMode: 'लाइट मोड',
      darkMode: 'डार्क मोड',
      switchToLight: 'हल्के पार्चमेंट लाइट मोड पर जाएँ',
      switchToDark: 'गहरे संध्या डार्क मोड पर जाएँ',
      about: 'परिचय',
    },
    verse: {
      listen: 'सुनें',
      stop: 'रोकें',
      readAloud: 'ज़ोर से पढ़ें',
      stopReading: 'पढ़ना रोकें',
      readVerseAloud: 'श्लोक सुनें',
      stopReadingVerse: 'श्लोक पढ़ना रोकें',
      previous: 'पिछला श्लोक',
      next: 'अगला श्लोक',
      stageAria: 'श्लोक पाठक। आगे-पीछे जाने के लिए बाएँ या दाएँ टैप करें।',
    },
    dock: {
      unpack: 'भावार्थ',
      saveVerse: 'श्लोक सहेजें',
      removeSaved: 'सहेजे गए से हटाएँ',
      saved: 'सहेजा गया',
      share: 'कॉपी / शेयर',
      shareAria: 'श्लोक कॉपी या शेयर करें',
      copiedToast: 'श्लोक क्लिपबोर्ड पर कॉपी हो गया',
      copyFailedToast: 'श्लोक कॉपी नहीं हो सका',
    },
    emptySaved: {
      title: 'अभी कोई सहेजा गया श्लोक नहीं',
      body: 'जो श्लोक मन को छू जाए, उसे अपने शांत कोने में रखने के लिए दिल के आइकन पर टैप करें।',
      backToChapter: 'अध्याय पर लौटें',
    },
    insight: {
      originalSanskrit: 'मूल संस्कृत',
      deeperMeaning: 'गहरा अर्थ',
      modernTake: 'आज के जीवन में',
      close: 'भावार्थ बंद करें',
      readInsightAloud: 'भावार्थ सुनें',
      stopReadingInsight: 'भावार्थ पढ़ना रोकें',
    },
    chapters: {
      kicker: 'श्रीमद्भगवद्गीता',
      title: 'अध्याय',
      close: 'अध्याय बंद करें',
      searchPlaceholder: '2.47 पर जाएँ या श्लोक खोजें…',
      clearSearch: 'खोज साफ़ करें',
      jumpTo: 'सीधे जाएँ',
      resultsLabel: 'मिलते श्लोक',
      noResults: 'कोई मिलता श्लोक नहीं मिला।',
    },
    share: {
      title: 'श्लोक शेयर करें',
      close: 'शेयर बंद करें',
      formatLabel: 'कार्ड अनुपात',
      storyFormat: 'स्टोरी (9:16)',
      postFormat: 'पोस्ट (1:1)',
      rendering: 'कार्ड बन रहा है…',
      copyText: 'टेक्स्ट कॉपी',
      shareImage: 'इमेज सहेजें / शेयर',
      saving: 'तैयार हो रहा है…',
      savedImageToast: 'कोट कार्ड सहेजा गया',
      sharedToast: 'कोट कार्ड शेयर किया गया',
      imageFailedToast: 'इमेज नहीं बन सकी',
    },
    languages: {
      kicker: 'प्रदर्शन भाषा',
      title: 'भाषा चुनें',
      close: 'भाषा सूची बंद करें',
      availableNow: 'अभी उपलब्ध',
      comingSoon: 'जल्द आ रही हैं',
      indianLanguages: 'भारतीय भाषाएँ',
      internationalLanguages: 'अंतर्राष्ट्रीय भाषाएँ',
      soon: 'जल्द',
    },
    about: {
      kicker: 'श्रीमद्भगवद्गीता',
      title: 'परिचय',
      close: 'परिचय बंद करें',
      backToAbout: 'परिचय पर लौटें',
      lead:
        'किसी शांत मंदिर में नहीं, बल्कि कुरुक्षेत्र में दो सेनाओं के बीच ठहरे क्षण में कही गई श्रीमद्भगवद्गीता मन को ठीक वहीं मिलती है जहाँ वह डगमगाता है — संकोच, शोक और सही निर्णय के भार के बीच।',
      sub:
        'इसके कालजयी श्लोक जीवन से भागने को नहीं कहते। वे उसके भीतर स्थिर होकर खड़े रहने का मार्ग दिखाते हैं — स्पष्टता से कर्म करें, परिणाम की पकड़ छोड़ें, और विवेक को शोर से ऊपर रहने दें। यहाँ हर श्लोक एक शांत साँस के साथ आता है।',
      statChapters: 'अध्याय',
      statVerses: 'श्लोक',
      statSaved: 'सहेजे गए',
      myWebsite: 'मेरी वेबसाइट',
      sendATip: 'सहयोग करें',
      footerPrivacy: 'गोपनीयता',
      footerCredits: 'आभार',
      footerGitHub: 'GitHub',
    },
    tip: {
      kicker: 'कृतज्ञता सहित',
      title: 'सहयोग करें',
      intro:
        'इस पृष्ठ को खोलने के लिए भी हृदय से धन्यवाद। GitaZ पूरी तरह निःशुल्क और विज्ञापन-रहित है। यदि इन श्लोकों ने आपको थोड़ी भी शांति दी हो, तो आपका छोटा-सा सहयोग इसे आगे बढ़ाने में मदद करता है।',
      payeeName: 'प्राप्तकर्ता',
      upiId: 'UPI ID',
      note: 'नोट',
      copy: 'कॉपी',
      copied: 'कॉपी हुआ',
      copyUpiAria: 'UPI ID कॉपी करें',
      upiCopiedToast: 'UPI ID कॉपी हो गई',
      upiCopyFailToast: 'UPI ID कॉपी नहीं हो सकी',
      paymentHint: 'भारत से हैं? किसी भी UPI ऐप से QR स्कैन करें, या UPI ID कॉपी करके Paytm / PhonePe / GPay / BHIM में पेस्ट करें। विदेश से या कार्ड/PayPal से भुगतान करने के लिए Buy Me a Coffee उपयोग करें।',
      buyMeACoffee: 'Buy Me a Coffee',
      qrFallbackTop: 'अपना UPI QR चित्र यहाँ जोड़ें',
      thanks: 'आपकी उदारता और सहयोग के लिए हार्दिक धन्यवाद।',
    },
    privacy: {
      kicker: 'सरल और सम्मानजनक',
      title: 'गोपनीयता',
      intro:
        'GitaZ एक शांत पठन स्थान है — यह आपका ध्यान या डेटा ट्रैक करने वाला ऐप नहीं है।',
      items: [
        {
          heading: 'निःशुल्क और विज्ञापन-रहित',
          body: 'कोई विज्ञापन नहीं, कोई पॉपअप नहीं, कोई सदस्यता या पेवॉल नहीं।',
        },
        {
          heading: 'कोई खाता आवश्यक नहीं',
          body: 'बिना लॉग-इन या व्यक्तिगत जानकारी दिए आप पढ़, सहेज और सुन सकते हैं।',
        },
        {
          heading: 'कोई ट्रैकिंग या एनालिटिक्स नहीं',
          body: 'इसमें कोई थर्ड-पार्टी एनालिटिक्स, कुकी या ट्रैकिंग स्क्रिप्ट नहीं चलती। कुछ भी बेचा नहीं जाता।',
        },
        {
          heading: 'केवल आपके डिवाइस पर',
          body: 'आपके सहेजे गए श्लोक, पढ़ने की प्रगति, भाषा, थीम और अक्षर आकार केवल आपके ब्राउज़र में रहते हैं।',
        },
      ],
    },
    credits: {
      kicker: 'मुक्त स्रोत',
      title: 'आभार',
      intro:
        'उन सभी आचार्यों, अनुवादकों और ओपन-सोर्स सहयोगियों का हृदय से आभार जिन्होंने ये कालजयी श्लोक सभी के लिए सहज उपलब्ध कराए।',
      items: [
        {
          role: 'डेटासेट',
          name: 'Vedic Scriptures Open Dataset',
          detail: 'vedicscriptures.github.io',
        },
        {
          role: 'अंग्रेज़ी अनुवाद',
          name: 'स्वामी गंभीरानंद',
          detail: 'वैकल्पिक: स्वामी आदिदेवानंद, ए.सी. भक्तिवेदांत स्वामी प्रभुपाद, स्वामी शिवानंद',
        },
        {
          role: 'हिन्दी अनुवाद',
          name: 'स्वामी रामसुखदास',
          detail: 'अध्याय 13 समन्वय के लिए स्वामी तेजोमयानंद',
        },
        {
          role: 'अंग्रेज़ी टीका (गहरा अर्थ)',
          name: 'ए.सी. भक्तिवेदांत स्वामी प्रभुपाद',
          detail: 'वैकल्पिक: स्वामी शिवानंद',
        },
        {
          role: 'हिन्दी टीका (गहरा अर्थ)',
          name: 'स्वामी चिन्मयानंद',
          detail: 'गहरा अर्थ भावार्थ अनुभाग में प्रयुक्त',
        },
      ],
    },
  },

  sa: {
    appName: 'GitaZ',
    chapterLabel: 'अध्यायः',
    verseLabel: 'श्लोकः',
    versesLabel: 'श्लोकाः',
    verseSingular: 'श्लोकः',
    chShort: 'अ.',
    topBar: {
      chapters: 'अध्यायाः',
      browseChapters: 'अध्यायान् पश्यतु',
      decreaseFont: 'अक्षराणि लघूनि करोतु',
      increaseFont: 'अक्षराणि बृहन्ति करोतु',
      smallerText: 'लघु अक्षरम्',
      largerText: 'बृहत् अक्षरम्',
      changeLanguage: 'भाषां परिवर्तयतु',
      showAllChapters: 'सर्वान् अध्यायान् दर्शयतु',
      showSavedVerses: 'संगृहीतान् श्लोकान् दर्शयतु',
      showingSaved: 'संगृहीताः श्लोकाः',
      saved: 'संगृहीताः',
      lightMode: 'प्रकाश-रूपम्',
      darkMode: 'निशा-रूपम्',
      switchToLight: 'प्रकाश-रूपे गच्छतु',
      switchToDark: 'निशा-रूपे गच्छतु',
      about: 'परिचयः',
    },
    verse: {
      listen: 'शृणोतु',
      stop: 'विरामः',
      readAloud: 'उच्चैः पठतु',
      stopReading: 'पठनं विरमतु',
      readVerseAloud: 'श्लोकं शृणोतु',
      stopReadingVerse: 'श्लोकपठनं विरमतु',
      previous: 'पूर्वश्लोकः',
      next: 'अग्रिमश्लोकः',
      stageAria: 'श्लोकपाठकः। अग्रिमं वा पूर्वं वा श्लोकं गन्तुं वामे दक्षिणे वा स्पृशतु।',
    },
    dock: {
      unpack: 'भावार्थः',
      saveVerse: 'श्लोकं संगृह्णातु',
      removeSaved: 'संग्रहात् अपनयतु',
      saved: 'संगृहीतः',
      share: 'प्रतिलिपिः / साझीकरोतु',
      shareAria: 'श्लोकं साझीकरोतु',
      copiedToast: 'श्लोकः प्रतिलिपिकृतः',
      copyFailedToast: 'प्रतिलिपिः न अभवत्',
    },
    emptySaved: {
      title: 'न कोऽपि संगृहीतः श्लोकः',
      body: 'यः श्लोकः मनः स्पृशति, तं संगृहीतुं हृदयचिह्ने स्पृशतु।',
      backToChapter: 'अध्यायं प्रति गच्छतु',
    },
    insight: {
      originalSanskrit: 'मूलसंस्कृतम्',
      deeperMeaning: 'गूढार्थः',
      modernTake: 'आधुनिकदृष्टिः',
      close: 'भावार्थं पिदधातु',
      readInsightAloud: 'भावार्थं शृणोतु',
      stopReadingInsight: 'भावार्थपठनं विरमतु',
    },
    chapters: {
      kicker: 'श्रीमद्भगवद्गीता',
      title: 'अध्यायाः',
      close: 'अध्यायान् पिदधातु',
      searchPlaceholder: '2.47 गच्छतु वा श्लोकम् अन्विष्यतु…',
      clearSearch: 'अन्वेषणं मार्जयतु',
      jumpTo: 'तत्र गच्छतु',
      resultsLabel: 'सदृशाः श्लोकाः',
      noResults: 'कोऽपि सदृशः श्लोकः न प्राप्तः।',
    },
    share: {
      title: 'श्लोकं साझीकरोतु',
      close: 'पिदधातु',
      formatLabel: 'चित्र-प्रमाणम्',
      storyFormat: 'स्टोरी (9:16)',
      postFormat: 'पोस्ट् (1:1)',
      rendering: 'चित्रं निर्मीयते…',
      copyText: 'पाठ-प्रतिलिपिः',
      shareImage: 'चित्रं रक्षतु / साझीकरोतु',
      saving: 'सज्जीक्रियते…',
      savedImageToast: 'चित्रं रक्षितम्',
      sharedToast: 'चित्रं साझीकृतम्',
      imageFailedToast: 'चित्रं न निर्मितम्',
    },
    languages: {
      kicker: 'प्रदर्शनभाषा',
      title: 'भाषां चिनोतु',
      close: 'भाषासूचीं पिदधातु',
      availableNow: 'अधुना उपलब्धाः',
      comingSoon: 'शीघ्रम् आगमिष्यन्ति',
      indianLanguages: 'भारतीयभाषाः',
      internationalLanguages: 'अन्ताराष्ट्रियभाषाः',
      soon: 'शीघ्रम्',
    },
    about: {
      kicker: 'श्रीमद्भगवद्गीता',
      title: 'परिचयः',
      close: 'परिचयं पिदधातु',
      backToAbout: 'परिचयं प्रति गच्छतु',
      lead:
        'न शान्ते मन्दिरे, अपि तु कुरुक्षेत्रे द्वयोः सेनयोः मध्ये स्थितायां निश्चलतायाम् उपदिष्टा श्रीमद्भगवद्गीता मनः तत्रैव स्पृशति यत्र तत् कम्पते।',
      sub:
        'एते शाश्वताः श्लोकाः जीवनात् पलायनं न उपदिशन्ति। ते स्पष्टतया कर्म कर्तुं, फलाकांक्षां त्यक्तुं, स्थिरप्रज्ञतया जीवितुं च मार्गं दर्शयन्ति। अत्र प्रत्येकं श्लोकः शान्तेन भावेन आगच्छति।',
      statChapters: 'अध्यायाः',
      statVerses: 'श्लोकाः',
      statSaved: 'संगृहीताः',
      myWebsite: 'मम जालपुटम्',
      sendATip: 'सहायताम् अर्पयतु',
      footerPrivacy: 'गोपनीयता',
      footerCredits: 'कृतज्ञता',
      footerGitHub: 'GitHub',
    },
    tip: {
      kicker: 'कृतज्ञतया सह',
      title: 'सहायताम् अर्पयतु',
      intro:
        'एतत् पृष्ठं दृष्टवते धन्यवादाः। GitaZ पूर्णतया निःशुल्कं विज्ञापनरहितं च अस्ति। यदि एते श्लोकाः शान्तिं दत्तवन्तः, तर्हि भवतः लघ्वी सहायता अस्य संवर्धने उपकरिष्यति।',
      payeeName: 'प्रापकः',
      upiId: 'UPI ID',
      note: 'टिप्पणी',
      copy: 'प्रतिलिपिः',
      copied: 'कृतम्',
      copyUpiAria: 'UPI ID प्रतिलिपिकरोतु',
      upiCopiedToast: 'UPI ID प्रतिलिपिकृता',
      upiCopyFailToast: 'प्रतिलिपिः न अभवत्',
      openUpiApp: 'UPI ऐप उद्घाटयतु',
      buyMeACoffee: 'Buy Me a Coffee',
      qrFallbackTop: 'UPI QR चित्रम् अत्र स्थापयतु',
      thanks: 'भवतः सहृदयतायै हार्दिकाः धन्यवादाः।',
    },
    privacy: {
      kicker: 'सरला सम्मानपूर्णा च',
      title: 'गोपनीयता',
      intro:
        'GitaZ एकं शान्तं पठनस्थानम् अस्ति — अत्र भवतः ध्यानस्य दत्तस्य वा अन्वेषणं न क्रियते।',
      items: [
        {
          heading: 'निःशुल्कं विज्ञापनरहितं च',
          body: 'न विज्ञापनानि, न शुल्कं, न च कोऽपि बाधकः।',
        },
        {
          heading: 'लेखायाः आवश्यकता नास्ति',
          body: 'परिचयं विना एव पठनं संग्रहणं श्रवणं च कर्तुं शक्यते।',
        },
        {
          heading: 'न किञ्चित् ट्रैकिंग्',
          body: 'अत्र न काऽपि ट्रैकिंग् वा एनालिटिक्स् व्यवस्था प्रचलति।',
        },
        {
          heading: 'केवलं भवतः यन्त्रे',
          body: 'संगृहीताः श्लोकाः, पठनप्रगतिः, भाषा, रूपं च केवलं भवतः ब्राउज़र्-मध्ये तिष्ठन्ति।',
        },
      ],
    },
    credits: {
      kicker: 'मुक्तस्रोतांसि',
      title: 'कृतज्ञता',
      intro:
        'एतेषां शाश्वतानां श्लोकानां संरक्षणाय अनुवादाय च सर्वेभ्यः आचार्येभ्यः मुक्तस्रोत-सहयोगिभ्यः च हार्दिकाः धन्यवादाः।',
      items: [
        {
          role: 'दत्तसंग्रहः',
          name: 'Vedic Scriptures Open Dataset',
          detail: 'vedicscriptures.github.io',
        },
        {
          role: 'आङ्ग्लानुवादः',
          name: 'स्वामी गंभीरानंदः',
          detail: 'विकल्पाः: स्वामी आदिदेवानंदः, ए.सी. भक्तिवेदांत स्वामी प्रभुपादः, स्वामी शिवानंदः',
        },
        {
          role: 'हिन्दी-अनुवादः',
          name: 'स्वामी रामसुखदासः',
          detail: 'त्रयोदशाध्याये स्वामी तेजोमयानंदः',
        },
        {
          role: 'आङ्ग्लभाष्यम् (गूढार्थः)',
          name: 'ए.सी. भक्तिवेदांत स्वामी प्रभुपादः',
          detail: 'विकल्पः: स्वामी शिवानंदः',
        },
        {
          role: 'हिन्दीभाष्यम् (गूढार्थः)',
          name: 'स्वामी चिन्मयानंदः',
          detail: 'गूढार्थ-विभागे प्रयुक्तम्',
        },
      ],
    },
  },

  mr: {
    appName: 'GitaZ',
    chapterLabel: 'अध्याय',
    verseLabel: 'श्लोक',
    versesLabel: 'श्लोक',
    verseSingular: 'श्लोक',
    chShort: 'अ.',
    topBar: {
      chapters: 'अध्याय',
      browseChapters: 'अध्याय पहा',
      decreaseFont: 'अक्षरे लहान करा',
      increaseFont: 'अक्षरे मोठी करा',
      smallerText: 'लहान मजकूर',
      largerText: 'मोठा मजकूर',
      changeLanguage: 'भाषा बदला',
      showAllChapters: 'सर्व अध्याय दाखवा',
      showSavedVerses: 'जतन केलेले श्लोक पहा',
      showingSaved: 'जतन केलेले श्लोक',
      saved: 'जतन',
      lightMode: 'लाइट मोड',
      darkMode: 'डार्क मोड',
      switchToLight: 'उबदार लाइट मोडवर जा',
      switchToDark: 'शांत संध्याकाळच्या डार्क मोडवर जा',
      about: 'परिचय',
    },
    verse: {
      listen: 'ऐका',
      stop: 'थांबवा',
      readAloud: 'मोठ्याने वाचा',
      stopReading: 'वाचणे थांबवा',
      readVerseAloud: 'श्लोक ऐका',
      stopReadingVerse: 'श्लोक वाचणे थांबवा',
      previous: 'मागील श्लोक',
      next: 'पुढील श्लोक',
      stageAria: 'श्लोक वाचक. पुढे-मागे जाण्यासाठी डावीकडे किंवा उजवीकडे टॅप करा.',
    },
    dock: {
      unpack: 'भावार्थ',
      saveVerse: 'श्लोक जतन करा',
      removeSaved: 'संग्रहातून काढा',
      saved: 'जतन केले',
      share: 'कॉपी / शेअर',
      shareAria: 'श्लोक कॉपी किंवा शेअर करा',
      copiedToast: 'श्लोक क्लिपबोर्डवर कॉपी झाला',
      copyFailedToast: 'श्लोक कॉपी होऊ शकला नाही',
    },
    emptySaved: {
      title: 'अजून कोणताही श्लोक जतन केलेला नाही',
      body: 'मनाला भिडणारा कोणताही श्लोक तुमच्या शांत कोपऱ्यात ठेवण्यासाठी हृदयाच्या चिन्हावर टॅप करा.',
      backToChapter: 'अध्यायाकडे परत जा',
    },
    insight: {
      originalSanskrit: 'मूळ संस्कृत',
      deeperMeaning: 'सखोल अर्थ',
      modernTake: 'आजच्या जीवनात',
      close: 'भावार्थ बंद करा',
      readInsightAloud: 'भावार्थ ऐका',
      stopReadingInsight: 'भावार्थ वाचणे थांबवा',
    },
    chapters: {
      kicker: 'श्रीमद्भगवद्गीता',
      title: 'अध्याय',
      close: 'अध्याय बंद करा',
      searchPlaceholder: '2.47 वर जा किंवा श्लोक शोधा…',
      clearSearch: 'शोध पुसा',
      jumpTo: 'थेट जा',
      resultsLabel: 'जुळणारे श्लोक',
      noResults: 'कोणताही जुळणारा श्लोक आढळला नाही.',
    },
    share: {
      title: 'श्लोक शेअर करा',
      close: 'शेअर बंद करा',
      formatLabel: 'कार्ड प्रमाण',
      storyFormat: 'स्टोरी (9:16)',
      postFormat: 'पोस्ट (1:1)',
      rendering: 'कार्ड तयार होत आहे…',
      copyText: 'मजकूर कॉपी',
      shareImage: 'इमेज जतन / शेअर',
      saving: 'तयार होत आहे…',
      savedImageToast: 'कोट कार्ड जतन झाले',
      sharedToast: 'कोट कार्ड शेअर केले',
      imageFailedToast: 'इमेज तयार होऊ शकली नाही',
    },
    languages: {
      kicker: 'वाचन भाषा',
      title: 'भाषा निवडा',
      close: 'भाषा यादी बंद करा',
      availableNow: 'सध्या उपलब्ध',
      comingSoon: 'लवकरच येत आहेत',
      indianLanguages: 'भारतीय भाषा',
      internationalLanguages: 'आंतरराष्ट्रीय भाषा',
      soon: 'लवकरच',
    },
    about: {
      kicker: 'श्रीमद्भगवद्गीता',
      title: 'परिचय',
      close: 'परिचय बंद करा',
      backToAbout: 'परिचयाकडे परत जा',
      lead:
        'एखाद्या शांत मंदिरात नाही, तर कुरुक्षेत्रावरील दोन सेनांच्या मध्यभागी थांबलेल्या क्षणी सांगितलेली श्रीमद्भगवद्गीता मनाला नेमकी तिथेच भेटते जिथे ते डगमगते — संभ्रम, शोक आणि योग्य निवडीच्या ओझ्यामध्ये.',
      sub:
        'तिचे कालातीत श्लोक जीवनातून पळ काढायला सांगत नाहीत. ते त्याच्यातच स्थिरपणे उभे राहण्याची वाट दाखवतात — स्पष्टतेने कर्म करा, फळाची आसक्ती सोडा आणि विवेकाला गोंगाटापेक्षा वर राहू द्या. इथे प्रत्येक श्लोक एका शांत श्वासासह येतो.',
      statChapters: 'अध्याय',
      statVerses: 'श्लोक',
      statSaved: 'जतन',
      myWebsite: 'माझी वेबसाइट',
      sendATip: 'मदत करा',
      footerPrivacy: 'गोपनीयता',
      footerCredits: 'ऋणनिर्देश',
      footerGitHub: 'GitHub',
    },
    tip: {
      kicker: 'कृतज्ञतेसह',
      title: 'मदत करा',
      intro:
        'हे पान उघडल्याबद्दलही मनापासून धन्यवाद. GitaZ पूर्णपणे मोफत आणि जाहिरातमुक्त आहे. या श्लोकांनी तुम्हाला थोडीही शांतता दिली असेल, तर तुमची छोटीशी मदत हे अ‍ॅप पुढे नेण्यासाठी मोलाची ठरते.',
      payeeName: 'प्राप्तकर्ता',
      upiId: 'UPI ID',
      note: 'टीप',
      copy: 'कॉपी',
      copied: 'कॉपी झाले',
      copyUpiAria: 'UPI ID कॉपी करा',
      upiCopiedToast: 'UPI ID कॉपी झाला',
      upiCopyFailToast: 'UPI ID कॉपी होऊ शकला नाही',
      openUpiApp: 'UPI अ‍ॅप उघडा',
      buyMeACoffee: 'Buy Me a Coffee',
      qrFallbackTop: 'तुमची UPI QR प्रतिमा इथे जोडा',
      thanks: 'तुमच्या स्नेहाबद्दल आणि पाठिंब्याबद्दल मनःपूर्वक धन्यवाद.',
    },
    privacy: {
      kicker: 'साधी आणि आदरयुक्त',
      title: 'गोपनीयता',
      intro:
        'GitaZ हे एक शांत वाचन स्थान म्हणून तयार केले आहे — तुमचे लक्ष किंवा डेटा ट्रॅक करणारे उत्पादन नाही.',
      items: [
        {
          heading: 'मोफत आणि जाहिरातमुक्त',
          body: 'कोणत्याही जाहिराती नाहीत, पॉपअप नाहीत, सदस्यता किंवा पेवॉल नाही.',
        },
        {
          heading: 'खाते आवश्यक नाही',
          body: 'लॉग-इन किंवा वैयक्तिक माहिती न देता तुम्ही वाचू, जतन करू आणि ऐकू शकता.',
        },
        {
          heading: 'ट्रॅकिंग किंवा अ‍ॅनालिटिक्स नाही',
          body: 'या अ‍ॅपमध्ये कोणतेही थर्ड-पार्टी अ‍ॅनालिटिक्स, कुकीज किंवा ट्रॅकिंग स्क्रिप्ट्स चालत नाहीत. काहीही विकले जात नाही.',
        },
        {
          heading: 'फक्त तुमच्या डिव्हाइसवर',
          body: 'तुमचे जतन केलेले श्लोक, वाचन प्रगती, भाषा, थीम आणि अक्षरांचा आकार फक्त तुमच्या ब्राउझरमध्येच सुरक्षित राहतात.',
        },
      ],
    },
    credits: {
      kicker: 'मुक्त स्रोत',
      title: 'ऋणनिर्देश',
      intro:
        'हे कालातीत श्लोक सर्वांसाठी मोफत उपलब्ध करून देणाऱ्या सर्व विद्वान, अनुवादक आणि ओपन-सोर्स योगदानकर्त्यांचे GitaZ मनःपूर्वक आभार मानते.',
      items: [
        {
          role: 'डेटासेट',
          name: 'Vedic Scriptures Open Dataset',
          detail: 'vedicscriptures.github.io',
        },
        {
          role: 'इंग्रजी अनुवाद',
          name: 'स्वामी गंभीरानंद',
          detail: 'पर्यायी: स्वामी आदिदेवानंद, ए.सी. भक्तिवेदांत स्वामी प्रभुपाद, स्वामी शिवानंद',
        },
        {
          role: 'हिंदी अनुवाद',
          name: 'स्वामी रामसुखदास',
          detail: 'अध्याय 13 समन्वयासाठी स्वामी तेजोमयानंद (मराठी: GitaZ सामुदायिक भाषांतर)',
        },
        {
          role: 'इंग्रजी भाष्य (सखोल अर्थ)',
          name: 'ए.सी. भक्तिवेदांत स्वामी प्रभुपाद',
          detail: 'पर्यायी: स्वामी शिवानंद',
        },
        {
          role: 'हिंदी भाष्य (सखोल अर्थ)',
          name: 'स्वामी चिन्मयानंद',
          detail: 'सखोल अर्थ भावार्थ विभागात वापरले आहे',
        },
      ],
    },
  },

  bn: {
    appName: 'GitaZ',
    chapterLabel: 'অধ্যায়',
    verseLabel: 'শ্লোক',
    versesLabel: 'শ্লোক',
    verseSingular: 'শ্লোক',
    chShort: 'অ.',
    topBar: {
      chapters: 'অধ্যায়সমূহ',
      browseChapters: 'অধ্যায় দেখুন',
      decreaseFont: 'অক্ষর ছোট করুন',
      increaseFont: 'অক্ষর বড় করুন',
      smallerText: 'ছোট লেখা',
      largerText: 'বড় লেখা',
      changeLanguage: 'ভাষা পরিবর্তন করুন',
      showAllChapters: 'সব অধ্যায় দেখুন',
      showSavedVerses: 'সংরক্ষিত শ্লোক দেখুন',
      showingSaved: 'সংরক্ষিত দেখানো হচ্ছে',
      saved: 'সংরক্ষিত',
      lightMode: 'লাইট মোড',
      darkMode: 'ডার্ক মোড',
      switchToLight: 'উষ্ণ পার্চমেন্ট লাইট মোডে যান',
      switchToDark: 'উষ্ণ সন্ধ্যা ডার্ক মোডে যান',
      about: 'পরিচিতি',
    },
    verse: {
      listen: 'শুনুন',
      stop: 'থামুন',
      readAloud: 'পড়ে শোনান',
      stopReading: 'পড়া থামান',
      readVerseAloud: 'শ্লোকটি পড়ে শোনান',
      stopReadingVerse: 'শ্লোক পড়া থামান',
      previous: 'আগের শ্লোক',
      next: 'পরের শ্লোক',
      stageAria: 'শ্লোক পাঠক। যেতে বাম বা ডানদিকে ট্যাপ করুন, অথবা আগের ও পরের বোতাম ব্যবহার করুন।',
    },
    dock: {
      unpack: 'ব্যাখ্যা দেখুন',
      saveVerse: 'শ্লোক সংরক্ষণ করুন',
      removeSaved: 'সংরক্ষণ থেকে সরান',
      saved: 'সংরক্ষিত',
      share: 'কপি / শেয়ার',
      shareAria: 'শ্লোক কপি বা শেয়ার করুন',
      copiedToast: 'শ্লোক ক্লিপবোর্ডে কপি হয়েছে',
      copyFailedToast: 'শ্লোক কপি করা যায়নি',
    },
    emptySaved: {
      title: 'এখনও কোনো সংরক্ষিত শ্লোক নেই',
      body: 'যে শ্লোকটি মনে ধরে, সেটির হৃদয় আইকনে ট্যাপ করে আপনার শান্ত কোণে রেখে দিন।',
      backToChapter: 'অধ্যায়ে ফিরে যান',
    },
    insight: {
      originalSanskrit: 'মূল সংস্কৃত',
      deeperMeaning: 'গভীর অর্থ',
      modernTake: 'আধুনিক দৃষ্টিভঙ্গি',
      close: 'ব্যাখ্যা বন্ধ করুন',
      readInsightAloud: 'ব্যাখ্যা পড়ে শোনান',
      stopReadingInsight: 'ব্যাখ্যা পড়া থামান',
    },
    chapters: {
      kicker: 'ভগবদ্গীতা',
      title: 'অধ্যায়সমূহ',
      close: 'অধ্যায় বন্ধ করুন',
      searchPlaceholder: '2.47-এ যান বা শ্লোক খুঁজুন…',
      clearSearch: 'অনুসন্ধান মুছুন',
      jumpTo: 'সরাসরি যান',
      resultsLabel: 'মিলে যাওয়া শ্লোক',
      noResults: 'কোনো মিলে যাওয়া শ্লোক পাওয়া যায়নি।',
    },
    share: {
      title: 'শ্লোক শেয়ার করুন',
      close: 'শেয়ার বন্ধ করুন',
      formatLabel: 'কোট কার্ডের অনুপাত',
      storyFormat: 'স্টোরি (9:16)',
      postFormat: 'পোস্ট (1:1)',
      rendering: 'কার্ড তৈরি হচ্ছে…',
      copyText: 'টেক্সট কপি করুন',
      shareImage: 'ছবি সেভ / শেয়ার করুন',
      saving: 'প্রস্তুত হচ্ছে…',
      savedImageToast: 'কোট কার্ড সেভ হয়েছে',
      sharedToast: 'কোট কার্ড শেয়ার হয়েছে',
      imageFailedToast: 'ছবি তৈরি করা যায়নি',
    },
    languages: {
      kicker: 'প্রদর্শনের ভাষা',
      title: 'ভাষা নির্বাচন করুন',
      close: 'ভাষা তালিকা বন্ধ করুন',
      availableNow: 'এখন উপলব্ধ',
      comingSoon: 'শীঘ্রই আসছে',
      indianLanguages: 'ভারতীয় ভাষা',
      internationalLanguages: 'আন্তর্জাতিক ভাষা',
      soon: 'শীঘ্রই',
    },
    about: {
      kicker: 'শ্রীমদ্ভগবদ্গীতা',
      title: 'পরিচিতি',
      close: 'পরিচিতি বন্ধ করুন',
      backToAbout: 'পরিচিতিতে ফিরে যান',
      lead:
        'কোনো নীরব মন্দিরে নয়, বরং কুরুক্ষেত্রে দুই সেনাবাহিনীর মাঝের নিস্তব্ধতায় উচ্চারিত শ্রীমদ্ভগবদ্গীতা মনকে ঠিক সেখানেই স্পর্শ করে যেখানে সে কাঁপে — দ্বিধা, শোক আর সঠিক সিদ্ধান্তের ভারের ভেতরে।',
      sub:
        'এর চিরন্তন শ্লোকগুলো জীবন থেকে পালিয়ে যেতে বলে না। বরং জীবনের ভেতরেই স্থির হয়ে দাঁড়ানোর পথ দেখায়: স্পষ্টতার সাথে কাজ করুন, ফলের প্রতি আসক্তি ছাড়ুন, আর কোলাহলের চেয়ে প্রজ্ঞাকে বড় হতে দিন। এখানে প্রতিটি শ্লোক আসে ধীরে — একটি শ্বাস, একটি শ্লোক করে।',
      statChapters: 'অধ্যায়',
      statVerses: 'শ্লোক',
      statSaved: 'সংরক্ষিত',
      myWebsite: 'আমার ওয়েবসাইট',
      sendATip: 'টিপ পাঠান',
      footerPrivacy: 'গোপনীয়তা',
      footerCredits: 'কৃতজ্ঞতা',
      footerGitHub: 'GitHub',
    },
    tip: {
      kicker: 'কৃতজ্ঞতার সাথে',
      title: 'টিপ পাঠান',
      intro:
        'এই পাতাটি খোলার জন্যই ধন্যবাদ। GitaZ সম্পূর্ণ বিনামূল্যে এবং বিজ্ঞাপনমুক্ত। এই শ্লোকগুলো যদি আপনাকে একটুও শান্তি দিয়ে থাকে, তবে যেকোনো ছোট সহায়তা এটিকে বাঁচিয়ে রাখতে ও বাড়াতে সাহায্য করবে।',
      payeeName: 'প্রাপকের নাম',
      upiId: 'UPI ID',
      note: 'নোট',
      copy: 'কপি',
      copied: 'কপি হয়েছে',
      copyUpiAria: 'UPI ID কপি করুন',
      upiCopiedToast: 'UPI ID কপি হয়েছে',
      upiCopyFailToast: 'UPI ID কপি করা যায়নি',
      openUpiApp: 'UPI অ্যাপ খুলুন',
      buyMeACoffee: 'Buy Me a Coffee',
      qrFallbackTop: 'আপনার UPI QR ছবি যোগ করুন এখানে',
      thanks: 'আপনার সহৃদয়তা ও সমর্থনের জন্য আন্তরিক ধন্যবাদ।',
    },
    privacy: {
      kicker: 'সহজ ও শ্রদ্ধাশীল',
      title: 'গোপনীয়তা',
      intro:
        'GitaZ তৈরি হয়েছে একটি শান্ত পাঠের স্থান হিসেবে — আপনার মনোযোগ ট্র্যাক করার পণ্য হিসেবে নয়।',
      items: [
        {
          heading: 'বিনামূল্যে ও বিজ্ঞাপনমুক্ত',
          body: 'কোনো বিজ্ঞাপন নেই, পপ-আপ নেই, সাবস্ক্রিপশন নেই, পে-ওয়ালও নেই।',
        },
        {
          heading: 'অ্যাকাউন্টের প্রয়োজন নেই',
          body: 'সাইন ইন না করে বা ব্যক্তিগত তথ্য না দিয়েই আপনি পড়তে, বুকমার্ক করতে এবং শুনতে পারেন।',
        },
        {
          heading: 'কোনো ট্র্যাকিং বা অ্যানালিটিক্স নেই',
          body: 'অ্যাপের ভেতরে কোনো তৃতীয় পক্ষের অ্যানালিটিক্স, কুকি বা ট্র্যাকিং স্ক্রিপ্ট চলে না। কোনো তথ্য বিক্রি করা হয় না।',
        },
        {
          heading: 'আপনার ডিভাইসেই সীমাবদ্ধ',
          body: 'আপনার সংরক্ষিত শ্লোক, পাঠের অগ্রগতি, ভাষা, থিম এবং লেখার আকার আপনার ব্রাউজারের লোকাল স্টোরেজেই থাকে।',
        },
      ],
    },
    credits: {
      kicker: 'মুক্ত উৎস',
      title: 'কৃতজ্ঞতা',
      intro:
        'এই চিরন্তন শ্লোকগুলো বিনামূল্যে সবার কাছে পৌঁছে দেওয়া পণ্ডিত, অনুবাদক ও ওপেন-সোর্স নির্মাতাদের প্রতি GitaZ গভীরভাবে কৃতজ্ঞ।',
      items: [
        {
          role: 'ডেটাসেট',
          name: 'Vedic Scriptures Open Dataset',
          detail: 'vedicscriptures.github.io',
        },
        {
          role: 'ইংরেজি অনুবাদ',
          name: 'স্বামী গম্ভীরানন্দ',
          detail: 'বিকল্প: স্বামী আদিদেবানন্দ, এ.সি. ভক্তিবেদান্ত স্বামী প্রভুপাদ, স্বামী শিবানন্দ',
        },
        {
          role: 'হিন্দি অনুবাদ',
          name: 'স্বামী রামসুখদাস',
          detail: 'অধ্যায় ১৩ সমন্বয়ের জন্য স্বামী তেজোময়ানন্দ (বাংলা: GitaZ অনুবাদ)',
        },
        {
          role: 'ইংরেজি ভাষ্য (গভীর অর্থ)',
          name: 'এ.সি. ভক্তিবেদান্ত স্বামী প্রভুপাদ',
          detail: 'বিকল্প: স্বামী শিবানন্দ',
        },
        {
          role: 'হিন্দি ভাষ্য (গভীর অর্থ)',
          name: 'স্বামী চিন্ময়ানন্দ',
          detail: 'গভীর অর্থ বিভাগে ব্যবহৃত',
        },
      ],
    },
  },

  pa: {
    "appName": "GitaZ",
    "chapterLabel": "ਅਧਿਆਇ",
    "verseLabel": "ਸ਼ਲੋਕ",
    "versesLabel": "ਸ਼ਲੋਕ",
    "verseSingular": "ਸ਼ਲੋਕ",
    "chShort": "ਅ.",
    "topBar": {
      "chapters": "ਅਧਿਆਇ",
      "browseChapters": "ਅਧਿਆਇ ਦੇਖੋ",
      "decreaseFont": "ਅੱਖਰ ਛੋਟੇ ਕਰੋ",
      "increaseFont": "ਅੱਖਰ ਵੱਡੇ ਕਰੋ",
      "smallerText": "ਛੋਟਾ ਟੈਕਸਟ",
      "largerText": "ਵੱਡਾ ਟੈਕਸਟ",
      "changeLanguage": "ਭਾਸ਼ਾ ਬਦਲੋ",
      "showAllChapters": "ਸਾਰੇ ਅਧਿਆਇ ਦਿਖਾਓ",
      "showSavedVerses": "ਸੰਭਾਲੇ ਸ਼ਲੋਕ ਦੇਖੋ",
      "showingSaved": "ਸੰਭਾਲੇ ਸ਼ਲੋਕ",
      "saved": "ਸੰਭਾਲੇ",
      "lightMode": "ਲਾਈਟ ਮੋਡ",
      "darkMode": "ਡਾਰਕ ਮੋਡ",
      "switchToLight": "ਲਾਈਟ ਮੋਡ ਤੇ ਜਾਓ",
      "switchToDark": "ਡਾਰਕ ਮੋਡ ਤੇ ਜਾਓ",
      "about": "ਬਾਰੇ"
    },
    "verse": {
      "listen": "ਸੁਣੋ",
      "stop": "ਰੋਕੋ",
      "readAloud": "ਉੱਚੀ ਪੜ੍ਹੋ",
      "stopReading": "ਪੜ੍ਹਨਾ ਰੋਕੋ",
      "readVerseAloud": "ਸ਼ਲੋਕ ਸੁਣੋ",
      "stopReadingVerse": "ਸ਼ਲੋਕ ਪੜ੍ਹਨਾ ਰੋਕੋ",
      "previous": "ਪਿਛਲਾ ਸ਼ਲੋਕ",
      "next": "ਅਗਲਾ ਸ਼ਲੋਕ",
      "stageAria": "ਸ਼ਲੋਕ ਪਾਠਕ। ਅੱਗੇ-ਪਿੱਛੇ ਜਾਣ ਲਈ ਖੱਬੇ ਜਾਂ ਸੱਜੇ ਟੈਪ ਕਰੋ।"
    },
    "dock": {
      "unpack": "ਵਿਸਥਾਰ",
      "saveVerse": "ਸ਼ਲੋਕ ਸੰਭਾਲੋ",
      "removeSaved": "ਸੰਭਾਲਿਆਂ ਵਿੱਚੋਂ ਹਟਾਓ",
      "saved": "ਸੰਭਾਲਿਆ",
      "share": "ਕਾਪੀ / ਸਾਂਝਾ",
      "shareAria": "ਸ਼ਲੋਕ ਕਾਪੀ ਜਾਂ ਸਾਂਝਾ ਕਰੋ",
      "copiedToast": "ਸ਼ਲੋਕ ਕਾਪੀ ਹੋ ਗਿਆ",
      "copyFailedToast": "ਸ਼ਲੋਕ ਕਾਪੀ ਨਹੀਂ ਹੋ ਸਕਿਆ"
    },
    "emptySaved": {
      "title": "ਅਜੇ ਕੋਈ ਸ਼ਲੋਕ ਸੰਭਾਲਿਆ ਨਹੀਂ",
      "body": "ਜੋ ਸ਼ਲੋਕ ਦਿਲ ਨੂੰ ਛੂਹ ਲਵੇ, ਉਸ ਨੂੰ ਦਿਲ ਆਈਕਨ ਨਾਲ ਇੱਥੇ ਸੰਭਾਲੋ।",
      "backToChapter": "ਅਧਿਆਇ ਤੇ ਵਾਪਸ ਜਾਓ"
    },
    "insight": {
      "originalSanskrit": "ਮੂਲ ਸੰਸਕ੍ਰਿਤ",
      "deeperMeaning": "ਡੂੰਘਾ ਅਰਥ",
      "modernTake": "ਆਧੁਨਿਕ ਦ੍ਰਿਸ਼ਟੀਕੋਣ",
      "close": "ਬੰਦ ਕਰੋ",
      "readInsightAloud": "ਵਿਆਖਿਆ ਸੁਣੋ",
      "stopReadingInsight": "ਵਿਆਖਿਆ ਰੋਕੋ"
    },
    "chapters": {
      "kicker": "ਭਗਵਦ ਗੀਤਾ",
      "title": "ਅਧਿਆਇ",
      "close": "ਅਧਿਆਇ ਬੰਦ ਕਰੋ",
      "searchPlaceholder": "2.47 ਤੇ ਜਾਓ ਜਾਂ ਸ਼ਲੋਕ ਖੋਜੋ…",
      "clearSearch": "ਖੋਜ ਸਾਫ਼ ਕਰੋ",
      "jumpTo": "ਇੱਥੇ ਜਾਓ",
      "resultsLabel": "ਮਿਲਦੇ ਸ਼ਲੋਕ",
      "noResults": "ਕੋਈ ਸ਼ਲੋਕ ਨਹੀਂ ਮਿਲਿਆ।"
    },
    "share": {
      "title": "ਸ਼ਲੋਕ ਸਾਂਝਾ ਕਰੋ",
      "close": "ਬੰਦ ਕਰੋ",
      "formatLabel": "ਕਾਰਡ ਅਨੁਪਾਤ",
      "storyFormat": "ਸਟੋਰੀ (9:16)",
      "postFormat": "ਪੋਸਟ (1:1)",
      "rendering": "ਕਾਰਡ ਬਣ ਰਿਹਾ ਹੈ…",
      "copyText": "ਟੈਕਸਟ ਕਾਪੀ ਕਰੋ",
      "shareImage": "ਚਿੱਤਰ ਸੰਭਾਲੋ / ਸਾਂਝਾ ਕਰੋ",
      "saving": "ਤਿਆਰ ਹੋ ਰਿਹਾ ਹੈ…",
      "savedImageToast": "ਕਾਰਡ ਸੰਭਾਲਿਆ ਗਿਆ",
      "sharedToast": "ਕਾਰਡ ਸਾਂਝਾ ਹੋ ਗਿਆ",
      "imageFailedToast": "ਚਿੱਤਰ ਨਹੀਂ ਬਣ ਸਕਿਆ"
    },
    "languages": {
      "kicker": "ਭਾਸ਼ਾ",
      "title": "ਭਾਸ਼ਾ ਚੁਣੋ",
      "close": "ਬੰਦ ਕਰੋ",
      "availableNow": "ਹੁਣ ਉਪਲਬਧ",
      "comingSoon": "ਜਲਦੀ ਆ ਰਿਹਾ ਹੈ",
      "indianLanguages": "ਭਾਰਤੀ ਭਾਸ਼ਾਵਾਂ",
      "internationalLanguages": "ਅੰਤਰਰਾਸ਼ਟਰੀ ਭਾਸ਼ਾਵਾਂ",
      "soon": "ਜਲਦੀ"
    },
    "about": {
      "kicker": "ਸ਼੍ਰੀਮਦ ਭਗਵਦ ਗੀਤਾ",
      "title": "ਬਾਰੇ",
      "close": "ਬੰਦ ਕਰੋ",
      "backToAbout": "ਵਾਪਸ ਜਾਓ",
      "lead": "ਕੁਰੂਕਸ਼ੇਤਰ ਦੇ ਮੈਦਾਨ ਵਿੱਚ ਦੋ ਫ਼ੌਜਾਂ ਦੇ ਵਿਚਕਾਰ ਸੁਣਾਈ ਗਈ ਸ਼੍ਰੀਮਦ ਭਗਵਦ ਗੀਤਾ, ਸੰਦੇਹ, ਦੁੱਖ ਅਤੇ ਸਹੀ ਚੋਣ ਦੇ ਵਕਤ ਮਨ ਨੂੰ ਸਥਿਰਤਾ ਦਿੰਦੀ ਹੈ।",
      "sub": "ਇਸ ਦੇ ਸਦੀਵੀ ਸ਼ਲੋਕ ਜੀਵਨ ਤੋਂ ਭੱਜਣ ਲਈ ਨਹੀਂ, ਸਗੋਂ ਸਪੱਸ਼ਟਤਾ ਨਾਲ ਜੀਣ ਅਤੇ ਨਤੀਜਿਆਂ ਦੀ ਚਿੰਤਾ ਛੱਡਣ ਦੀ ਰਾਹ ਦਿਖਾਉਂਦੇ ਹਨ।",
      "statChapters": "ਅਧਿਆਇ",
      "statVerses": "ਸ਼ਲੋਕ",
      "statSaved": "ਸੰਭਾਲੇ",
      "myWebsite": "ਮੇਰੀ ਵੈੱਬਸਾਈਟ",
      "sendATip": "ਸਹਿਯੋਗ ਦਿਓ",
      "footerPrivacy": "ਪਰਦੇਦਾਰੀ",
      "footerCredits": "ਸਿਹਰਾ",
      "footerGitHub": "GitHub"
    },
    "tip": {
      "kicker": "ਧੰਨਵਾਦ ਸਹਿਤ",
      "title": "ਸਹਿਯੋਗ ਦਿਓ",
      "intro": "GitaZ ਪੂਰੀ ਤਰ੍ਹਾਂ ਮੁਫ਼ਤ ਅਤੇ ਇਸ਼ਤਿਹਾਰ-ਰਹਿਤ ਹੈ। ਜੇ ਇਹ ਸ਼ਲੋਕ ਤੁਹਾਨੂੰ ਸ਼ਾਂਤੀ ਦਿੰਦੇ ਹਨ, ਤਾਂ ਤੁਹਾਡਾ ਛੋਟਾ ਸਹਿਯੋਗ ਇਸ ਨੂੰ ਜਾਰੀ ਰੱਖਣ ਵਿੱਚ ਮਦਦ ਕਰਦਾ ਹੈ।",
      "payeeName": "ਪ੍ਰਾਪਤਕਰਤਾ",
      "upiId": "UPI ਆਈਡੀ",
      "note": "ਨੋਟ",
      "copy": "ਕਾਪੀ",
      "copied": "ਕਾਪੀ ਹੋ ਗਿਆ",
      "copyUpiAria": "UPI ਆਈਡੀ ਕਾਪੀ ਕਰੋ",
      "upiCopiedToast": "UPI ਆਈਡੀ ਕਾਪੀ ਹੋ ਗਈ",
      "upiCopyFailToast": "UPI ਆਈਡੀ ਕਾਪੀ ਨਹੀਂ ਹੋ ਸਕੀ",
      "openUpiApp": "UPI ਐਪ ਖੋਲ੍ਹੋ",
      "buyMeACoffee": "Buy Me a Coffee",
      "qrFallbackTop": "ਆਪਣਾ UPI QR ਚਿੱਤਰ ਇੱਥੇ ਰੱਖੋ",
      "thanks": "ਤੁਹਾਡੇ ਪਿਆਰ ਅਤੇ ਸਹਿਯੋਗ ਲਈ ਦਿਲੋਂ ਧੰਨਵਾਦ।"
    },
    "privacy": {
      "kicker": "ਸਧਾਰਨ ਅਤੇ ਸੁਰੱਖਿਅਤ",
      "title": "ਪਰਦੇਦਾਰੀ",
      "intro": "GitaZ ਇੱਕ ਸ਼ਾਂਤ ਪੜ੍ਹਨ ਵਾਲੀ ਥਾਂ ਹੈ — ਇਹ ਤੁਹਾਡੇ ਧਿਆਨ ਨੂੰ ਟਰੈਕ ਨਹੀਂ ਕਰਦੀ।",
      "items": [
        {
          "heading": "ਮੁਫ਼ਤ ਅਤੇ ਇਸ਼ਤਿਹਾਰ-ਰਹਿਤ",
          "body": "ਕੋਈ ਇਸ਼ਤਿਹਾਰ, ਪੌਪਅੱਪ ਜਾਂ ਸਬਸਕ੍ਰਿਪਸ਼ਨ ਨਹੀਂ।"
        },
        {
          "heading": "ਖਾਤੇ ਦੀ ਲੋੜ ਨਹੀਂ",
          "body": "ਬਿਨਾਂ ਸਾਈਨ-ਇਨ ਕੀਤੇ ਪੜ੍ਹੋ, ਸੰਭਾਲੋ ਅਤੇ ਸੁਣੋ।"
        },
        {
          "heading": "ਕੋਈ ਟਰੈਕਿੰਗ ਨਹੀਂ",
          "body": "ਕੋਈ ਐਨਾਲਿਟਿਕਸ ਜਾਂ ਟਰੈਕਿੰਗ ਸਕ੍ਰਿਪਟ ਨਹੀਂ ਚੱਲਦੀ।"
        },
        {
          "heading": "ਤੁਹਾਡੇ ਡਿਵਾਈਸ ਤੇ ਸੁਰੱਖਿਅਤ",
          "body": "ਸੰਭਾਲੇ ਸ਼ਲੋਕ, ਤਰੱਕੀ, ਭਾਸ਼ਾ ਅਤੇ ਥੀਮ ਤੁਹਾਡੇ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਹੀ ਰਹਿੰਦੇ ਹਨ।"
        }
      ]
    },
    "credits": {
      "kicker": "ਖੁੱਲ੍ਹੇ ਸਰੋਤ",
      "title": "ਸਿਹਰਾ",
      "intro": "GitaZ ਉਨ੍ਹਾਂ ਵਿਦਵਾਨਾਂ ਅਤੇ ਅਨੁਵਾਦਕਾਂ ਦਾ ਧੰਨਵਾਦੀ ਹੈ ਜਿਨ੍ਹਾਂ ਨੇ ਇਹ ਗਿਆਨ ਸਭ ਲਈ ਉਪਲਬਧ ਕਰਵਾਇਆ।",
      "items": [
        {
          "role": "ਡੇਟਾਸੈੱਟ",
          "name": "Vedic Scriptures Open Dataset",
          "detail": "vedicscriptures.github.io"
        },
        {
          "role": "ਅੰਗਰੇਜ਼ੀ ਅਨੁਵਾਦ",
          "name": "Swami Gambirananda",
          "detail": "ਬਦਲ: Swami Adidevananda, Prabhupada, Swami Sivananda"
        },
        {
          "role": "ਹਿੰਦੀ ਅਨੁਵਾਦ",
          "name": "Swami Ramsukhdas",
          "detail": "ਅਧਿਆਇ 13 ਲਈ Swami Tejomayananda (ਪੰਜਾਬੀ: GitaZ)"
        },
        {
          "role": "ਅੰਗਰੇਜ਼ੀ ਵਿਆਖਿਆ",
          "name": "A.C. Bhaktivedanta Swami Prabhupada",
          "detail": "ਬਦਲ: Swami Sivananda"
        },
        {
          "role": "ਹਿੰਦੀ ਵਿਆਖਿਆ",
          "name": "Swami Chinmayananda",
          "detail": "ਡੂੰਘਾ ਅਰਥ ਭਾਗ ਵਿੱਚ ਵਰਤਿਆ"
        }
      ]
    }
  },

  gu: {
    "appName": "GitaZ",
    "chapterLabel": "અધ્યાય",
    "verseLabel": "શ્લોક",
    "versesLabel": "શ્લોક",
    "verseSingular": "શ્લોક",
    "chShort": "અ.",
    "topBar": {
      "chapters": "અધ્યાય",
      "browseChapters": "અધ્યાય જુઓ",
      "decreaseFont": "અક્ષર નાના કરો",
      "increaseFont": "અક્ષર મોટા કરો",
      "smallerText": "નાનો ટેક્સ્ટ",
      "largerText": "મોટો ટેક્સ્ટ",
      "changeLanguage": "ભાષા બદલો",
      "showAllChapters": "બધા અધ્યાય બતાવો",
      "showSavedVerses": "સાચવેલા શ્લોક જુઓ",
      "showingSaved": "સાચવેલા શ્લોક",
      "saved": "સાચવેલા",
      "lightMode": "લાઇટ મોડ",
      "darkMode": "ડાર્ક મોડ",
      "switchToLight": "લાઇટ મોડ પર જાઓ",
      "switchToDark": "ડાર્ક મોડ પર જાઓ",
      "about": "વિશે"
    },
    "verse": {
      "listen": "સાંભળો",
      "stop": "રોકો",
      "readAloud": "મોટેથી વાંચો",
      "stopReading": "વાંચવાનું રોકો",
      "readVerseAloud": "શ્લોક સાંભળો",
      "stopReadingVerse": "શ્લોક વાંચવાનું રોકો",
      "previous": "પાછલો શ્લોક",
      "next": "આગળનો શ્લોક",
      "stageAria": "શ્લોક વાચક. આગળ-પાછળ જવા ડાબે કે જમણે ટેપ કરો."
    },
    "dock": {
      "unpack": "વિસ્તાર",
      "saveVerse": "શ્લોક સાચવો",
      "removeSaved": "સાચવેલામાંથી કાઢો",
      "saved": "સાચવેલો",
      "share": "કોપી / શેર",
      "shareAria": "શ્લોક કોપી અથવા શેર કરો",
      "copiedToast": "શ્લોક કોપી થયો",
      "copyFailedToast": "શ્લોક કોપી થઈ શક્યો નહીં"
    },
    "emptySaved": {
      "title": "હજુ કોઈ શ્લોક સાચવેલો નથી",
      "body": "જે શ્લોક મનને સ્પર્શે તેને હૃદય આઇકનથી અહીં સાચવો.",
      "backToChapter": "અધ્યાય પર પાછા જાઓ"
    },
    "insight": {
      "originalSanskrit": "મૂળ સંસ્કૃત",
      "deeperMeaning": "ઊંડો અર્થ",
      "modernTake": "આધુનિક દૃષ્ટિકોણ",
      "close": "બંધ કરો",
      "readInsightAloud": "સમજૂતી સાંભળો",
      "stopReadingInsight": "સમજૂતી રોકો"
    },
    "chapters": {
      "kicker": "ભગવદ્ ગીતા",
      "title": "અધ્યાય",
      "close": "અધ્યાય બંધ કરો",
      "searchPlaceholder": "2.47 પર જાઓ અથવા શ્લોક શોધો…",
      "clearSearch": "શોધ સાફ કરો",
      "jumpTo": "અહીં જાઓ",
      "resultsLabel": "મળતા શ્લોક",
      "noResults": "કોઈ શ્લોક મળ્યો નહીં."
    },
    "share": {
      "title": "શ્લોક શેર કરો",
      "close": "બંધ કરો",
      "formatLabel": "કાર્ડ પ્રમાણ",
      "storyFormat": "સ્ટોરી (9:16)",
      "postFormat": "પોસ્ટ (1:1)",
      "rendering": "કાર્ડ બની રહ્યું છે…",
      "copyText": "ટેક્સ્ટ કોપી કરો",
      "shareImage": "છબી સાચવો / શેર કરો",
      "saving": "તૈયાર થઈ રહ્યું છે…",
      "savedImageToast": "કાર્ડ સાચવાયું",
      "sharedToast": "કાર્ડ શેર થયું",
      "imageFailedToast": "છબી બની શકી નહીં"
    },
    "languages": {
      "kicker": "ભાષા",
      "title": "ભાષા પસંદ કરો",
      "close": "બંધ કરો",
      "availableNow": "હવે ઉપલબ્ધ",
      "comingSoon": "ટૂંક સમયમાં",
      "indianLanguages": "ભારતીય ભાષાઓ",
      "internationalLanguages": "આંતરરાષ્ટ્રીય ભાષાઓ",
      "soon": "ટૂંક સમયમાં"
    },
    "about": {
      "kicker": "શ્રીમદ્ ભગવદ્ ગીતા",
      "title": "વિશે",
      "close": "બંધ કરો",
      "backToAbout": "પાછા જાઓ",
      "lead": "કુરુક્ષેત્રના મેદાનમાં બે સેનાઓ વચ્ચે ઉચ્ચારાયેલી શ્રીમદ્ ભગવદ્ ગીતા સંદેહ, શોક અને ધર્મસંકટના સમયે મનને સ્થિરતા આપે છે.",
      "sub": "તેના શાશ્વત શ્લોકો જીવનથી ભાગવાની નહીં, પણ સ્પષ્ટતા સાથે કર્મ કરવાની અને ફળની આસક્તિ છોડવાની રીત શીખવે છે.",
      "statChapters": "અધ્યાય",
      "statVerses": "શ્લોક",
      "statSaved": "સાચવેલા",
      "myWebsite": "મારી વેબસાઇટ",
      "sendATip": "સહયોગ આપો",
      "footerPrivacy": "ગોપનીયતા",
      "footerCredits": "આભાર",
      "footerGitHub": "GitHub"
    },
    "tip": {
      "kicker": "કૃતજ્ઞતા સાથે",
      "title": "સહયોગ આપો",
      "intro": "GitaZ સંપૂર્ણપણે મફત અને જાહેરાત-મુક્ત છે. જો આ શ્લોકોથી તમને શાંતિ મળે, તો તમારો નાનો સહયોગ તેને જીવંત રાખવામાં મદદ કરશે.",
      "payeeName": "મેળવનાર",
      "upiId": "UPI આઈડી",
      "note": "નોંધ",
      "copy": "કોપી",
      "copied": "કોપી થયું",
      "copyUpiAria": "UPI આઈડી કોપી કરો",
      "upiCopiedToast": "UPI આઈડી કોપી થયું",
      "upiCopyFailToast": "UPI આઈડી કોપી થઈ શક્યું નહીં",
      "openUpiApp": "UPI એપ ખોલો",
      "buyMeACoffee": "Buy Me a Coffee",
      "qrFallbackTop": "તમારી UPI QR છબી અહીં મૂકો",
      "thanks": "તમારા સહયોગ અને પ્રેમ બદલ હૃદયપૂર્વક આભાર."
    },
    "privacy": {
      "kicker": "સરળ અને આદરપૂર્ણ",
      "title": "ગોપનીયતા",
      "intro": "GitaZ એક શાંત વાંચન સ્થાન છે — તે તમારા ધ્યાનને ટ્રેક કરતું નથી.",
      "items": [
        {
          "heading": "મફત અને જાહેરાત-મુક્ત",
          "body": "કોઈ જાહેરાત, પોપઅપ કે સબ્સ્ક્રિપ્શન નથી."
        },
        {
          "heading": "ખાતાની જરૂર નથી",
          "body": "સાઇન ઇન કર્યા વગર વાંચો, સાચવો અને સાંભળો."
        },
        {
          "heading": "કોઈ ટ્રેકિંગ નથી",
          "body": "કોઈ એનાલિટિક્સ કે ટ્રેકિંગ સ્ક્રિપ્ટ ચાલતી નથી."
        },
        {
          "heading": "તમારા ઉપકરણમાં સ્થાનિક",
          "body": "સાચવેલા શ્લોકો, પ્રગતિ, ભાષા અને થીમ તમારા બ્રાઉઝરમાં જ રહે છે."
        }
      ]
    },
    "credits": {
      "kicker": "ખુલ્લા સ્ત્રોતો",
      "title": "આભાર",
      "intro": "આ અમર જ્ઞાન સૌને સુલભ કરનારા વિદ્વાનો અને અનુવાદકો પ્રત્યે GitaZ આભારી છે.",
      "items": [
        {
          "role": "ડેટાસેટ",
          "name": "Vedic Scriptures Open Dataset",
          "detail": "vedicscriptures.github.io"
        },
        {
          "role": "અંગ્રેજી અનુવાદ",
          "name": "Swami Gambirananda",
          "detail": "વિકલ્પ: Swami Adidevananda, Prabhupada, Swami Sivananda"
        },
        {
          "role": "હિન્દી અનુવાદ",
          "name": "Swami Ramsukhdas",
          "detail": "અધ્યાય 13 માટે Swami Tejomayananda (ગુજરાતી: GitaZ)"
        },
        {
          "role": "અંગ્રેજી ભાષ્ય",
          "name": "A.C. Bhaktivedanta Swami Prabhupada",
          "detail": "વિકલ્પ: Swami Sivananda"
        },
        {
          "role": "હિન્દી ભાષ્ય",
          "name": "Swami Chinmayananda",
          "detail": "ઊંડો અર્થ વિભાગમાં વપરાયેલ"
        }
      ]
    }
  },

  ta: {
    "appName": "GitaZ",
    "chapterLabel": "அத்தியாயம்",
    "verseLabel": "ஸ்லோகம்",
    "versesLabel": "ஸ்லோகங்கள்",
    "verseSingular": "ஸ்லோகம்",
    "chShort": "அ.",
    "topBar": {
      "chapters": "அத்தியாயங்கள்",
      "browseChapters": "அத்தியாயங்களைப் பார்",
      "decreaseFont": "எழுத்தைச் சிறிதாக்கு",
      "increaseFont": "எழுத்தைப் பெரிதாக்கு",
      "smallerText": "சிறிய எழுத்து",
      "largerText": "பெரிய எழுத்து",
      "changeLanguage": "மொழியை மாற்று",
      "showAllChapters": "அனைத்து அத்தியாயங்களும்",
      "showSavedVerses": "சேமித்த ஸ்லோகங்கள்",
      "showingSaved": "சேமித்தவை",
      "saved": "சேமித்தவை",
      "lightMode": "ஒளி பயன்முறை",
      "darkMode": "இருள் பயன்முறை",
      "switchToLight": "ஒளி பயன்முறைக்கு மாறு",
      "switchToDark": "இருள் பயன்முறைக்கு மாறு",
      "about": "பற்றி"
    },
    "verse": {
      "listen": "கேள்",
      "stop": "நிறுத்து",
      "readAloud": "சத்தமாகப் படி",
      "stopReading": "படிப்பதை நிறுத்து",
      "readVerseAloud": "ஸ்லோகத்தைக் கேள்",
      "stopReadingVerse": "ஸ்லோகம் வாசிப்பதை நிறுத்து",
      "previous": "முந்தைய ஸ்லோகம்",
      "next": "அடுத்த ஸ்லோகம்",
      "stageAria": "ஸ்லோக வாசிப்பி. நகர இடது அல்லது வலது புறம் தட்டவும்."
    },
    "dock": {
      "unpack": "விளக்கம்",
      "saveVerse": "ஸ்லோகத்தைச் சேமி",
      "removeSaved": "சேமித்தவற்றிலிருந்து நீக்கு",
      "saved": "சேமித்தது",
      "share": "நகல் / பகிர்",
      "shareAria": "ஸ்லோகத்தை நகலெடு அல்லது பகிர்",
      "copiedToast": "ஸ்லோகம் நகலெடுக்கப்பட்டது",
      "copyFailedToast": "நகலெடுக்க முடியவில்லை"
    },
    "emptySaved": {
      "title": "சேமித்த ஸ்லோகங்கள் இல்லை",
      "body": "மனதைத் தொடும் ஸ்லோகத்தை இதயக் குறியீட்டால் இங்கே சேமிக்கவும்.",
      "backToChapter": "அத்தியாயத்திற்குத் திரும்பு"
    },
    "insight": {
      "originalSanskrit": "மூல சமஸ்கிருதம்",
      "deeperMeaning": "ஆழமான பொருள்",
      "modernTake": "இன்றைய பார்வை",
      "close": "மூடு",
      "readInsightAloud": "விளக்கத்தைக் கேள்",
      "stopReadingInsight": "வாசிப்பதை நிறுத்து"
    },
    "chapters": {
      "kicker": "பகவத் கீதை",
      "title": "அத்தியாயங்கள்",
      "close": "மூடு",
      "searchPlaceholder": "2.47 செல்லவும் அல்லது தேடவும்…",
      "clearSearch": "தேடலை அழி",
      "jumpTo": "செல்",
      "resultsLabel": "பொருந்தும் ஸ்லோகங்கள்",
      "noResults": "ஸ்லோகங்கள் எதுவும் கிடைக்கவில்லை."
    },
    "share": {
      "title": "ஸ்லோகத்தைப் பகிர்",
      "close": "மூடு",
      "formatLabel": "பட விகிதம்",
      "storyFormat": "ஸ்டோரி (9:16)",
      "postFormat": "போஸ்ட் (1:1)",
      "rendering": "உருவாகிறது…",
      "copyText": "உரையை நகலெடு",
      "shareImage": "படத்தைச் சேமி / பகிர்",
      "saving": "தயாராகிறது…",
      "savedImageToast": "படம் சேமிக்கப்பட்டது",
      "sharedToast": "படம் பகிரப்பட்டது",
      "imageFailedToast": "படத்தை உருவாக்க முடியவில்லை"
    },
    "languages": {
      "kicker": "மொழி",
      "title": "மொழியைத் தேர்ந்தெடு",
      "close": "மூடு",
      "availableNow": "தற்போது உள்ளது",
      "comingSoon": "விரைவில்",
      "indianLanguages": "இந்திய மொழிகள்",
      "internationalLanguages": "பன்னாட்டு மொழிகள்",
      "soon": "விரைவில்"
    },
    "about": {
      "kicker": "ஸ்ரீமத் பகவத் கீதை",
      "title": "பற்றி",
      "close": "மூடு",
      "backToAbout": "பின்செல்",
      "lead": "குருக்ஷேத்திரப் போர்க்களத்தில் அருளப்பட்ட ஸ்ரீமத் பகவத் கீதை, தயக்கமும் துயரமும் நிறைந்த மனதிற்குத் தெளிவைத் தருகிறது.",
      "sub": "அதன் நித்திய வரிகள் வாழ்க்கையை விட்டு ஓடச் சொல்லவில்லை; தெளிவாகச் செயல்பட்டு பலன் மீதான பற்றை விடக் கற்றுக்கொடுக்கின்றன.",
      "statChapters": "அத்தியாயங்கள்",
      "statVerses": "ஸ்லோகங்கள்",
      "statSaved": "சேமித்தவை",
      "myWebsite": "என் இணையதளம்",
      "sendATip": "ஆதரவு அளி",
      "footerPrivacy": "தனியுரிமை",
      "footerCredits": "நன்றி",
      "footerGitHub": "GitHub"
    },
    "tip": {
      "kicker": "நன்றியுடன்",
      "title": "ஆதரவு அளி",
      "intro": "GitaZ முற்றிலும் இலவசம் மற்றும் விளம்பரமற்றது. இஸ்லோகங்கள் உங்களுக்கு அமைதி தந்தால், உங்கள் சிறிய ஆதரவு இதைத் தொடர்ந்து வளர்க்க உதவும்.",
      "payeeName": "பெறுநர்",
      "upiId": "UPI ஐடி",
      "note": "குறிப்பு",
      "copy": "நகல்",
      "copied": "நகலெடுக்கப்பட்டது",
      "copyUpiAria": "UPI ஐடியை நகலெடு",
      "upiCopiedToast": "UPI ஐடி நகலெடுக்கப்பட்டது",
      "upiCopyFailToast": "UPI ஐடியை நகலெடுக்க முடியவில்லை",
      "openUpiApp": "UPI செயலியைத் திற",
      "buyMeACoffee": "Buy Me a Coffee",
      "qrFallbackTop": "UPI QR படத்தை இங்கே சேர்க்கவும்",
      "thanks": "உங்கள் அன்பிற்கும் ஆதரவிற்கும் மனமார்ந்த நன்றி."
    },
    "privacy": {
      "kicker": "எளியது & பாதுகாப்பானது",
      "title": "தனியுரிமை",
      "intro": "GitaZ ஒரு அமைதியான வாசிப்பு இடம் — இது உங்கள் கவனத்தைக் கண்காணிக்காது.",
      "items": [
        {
          "heading": "இலவசம் & விளம்பரமற்றது",
          "body": "விளம்பரங்கள், பாப்அப்கள் அல்லது சந்தாக்கள் இல்லை."
        },
        {
          "heading": "கணக்கு தேவையில்லை",
          "body": "உள்நுழையாமல் படிக்கவும், சேமிக்கவும், கேட்கவும் முடியும்."
        },
        {
          "heading": "கண்காணிப்பு இல்லை",
          "body": "பகுப்பாய்வு அல்லது கண்காணிப்பு ஸ்கிரிப்ட்கள் எதுவும் இல்லை."
        },
        {
          "heading": "உங்கள் சாதனத்தில் மட்டும்",
          "body": "சேமித்த ஸ்லோகங்கள், முன்னேற்றம், மொழி மற்றும் தீம் உங்கள் உலாவியிலேயே இருக்கும்."
        }
      ]
    },
    "credits": {
      "kicker": "திறந்த மூலங்கள்",
      "title": "நன்றி",
      "intro": "இந்த அறிவை அனைவருக்கும் இலவசமாக வழங்கிய அறிஞர்களுக்கும் மொழிபெயர்ப்பாளர்களுக்கும் GitaZ நன்றியுள்ளதாக உள்ளது.",
      "items": [
        {
          "role": "தரவுத்தொகுப்பு",
          "name": "Vedic Scriptures Open Dataset",
          "detail": "vedicscriptures.github.io"
        },
        {
          "role": "ஆங்கில மொழிபெயர்ப்பு",
          "name": "Swami Gambirananda",
          "detail": "மாற்று: Swami Adidevananda, Prabhupada, Swami Sivananda"
        },
        {
          "role": "இந்தி மொழிபெயர்ப்பு",
          "name": "Swami Ramsukhdas",
          "detail": "அத்தியாயம் 13க்கு Swami Tejomayananda (தமிழ்: GitaZ)"
        },
        {
          "role": "ஆங்கில விளக்கம்",
          "name": "A.C. Bhaktivedanta Swami Prabhupada",
          "detail": "மாற்று: Swami Sivananda"
        },
        {
          "role": "இந்தி விளக்கம்",
          "name": "Swami Chinmayananda",
          "detail": "ஆழமான பொருள் பகுதியில் பயன்பட்டது"
        }
      ]
    }
  },

  te: {
    "appName": "GitaZ",
    "chapterLabel": "అధ్యాయం",
    "verseLabel": "శ్లోకం",
    "versesLabel": "శ్లోకాలు",
    "verseSingular": "శ్లోకం",
    "chShort": "అ.",
    "topBar": {
      "chapters": "అధ్యాయాలు",
      "browseChapters": "అధ్యాయాలు చూడండి",
      "decreaseFont": "అక్షరాలు చిన్నవి చేయి",
      "increaseFont": "అక్షరాలు పెద్దవి చేయి",
      "smallerText": "చిన్న టెక్స్ట్",
      "largerText": "పెద్ద టెక్స్ట్",
      "changeLanguage": "భాష మార్చు",
      "showAllChapters": "అన్ని అధ్యాయాలు చూపు",
      "showSavedVerses": "సేవ్ చేసిన శ్లోకాలు",
      "showingSaved": "సేవ్ చేసినవి",
      "saved": "సేవ్",
      "lightMode": "లైట్ మోడ్",
      "darkMode": "డార్క్ మోడ్",
      "switchToLight": "లైట్ మోడ్‌కు మారు",
      "switchToDark": "డార్క్ మోడ్‌కు మారు",
      "about": "గురించి"
    },
    "verse": {
      "listen": "వినండి",
      "stop": "ఆపండి",
      "readAloud": "గట్టిగా చదువు",
      "stopReading": "చదవడం ఆపు",
      "readVerseAloud": "శ్లోకం వినండి",
      "stopReadingVerse": "శ్లోకం ఆపు",
      "previous": "మునుపటి శ్లోకం",
      "next": "తదుపరి శ్లోకం",
      "stageAria": "శ్లోక రీడర్. వెనుకకు లేదా ముందుకు వెళ్లడానికి ఎడమ లేదా కుడి వైపు ట్యాప్ చేయండి."
    },
    "dock": {
      "unpack": "వివరణ",
      "saveVerse": "శ్లోకం సేవ్ చేయి",
      "removeSaved": "సేవ్ చేసిన వాటి నుండి తొలగించు",
      "saved": "సేవ్ అయింది",
      "share": "కాపీ / షేర్",
      "shareAria": "శ్లోకం కాపీ లేదా షేర్ చేయి",
      "copiedToast": "శ్లోకం కాపీ అయింది",
      "copyFailedToast": "కాపీ చేయలేకపోయాము"
    },
    "emptySaved": {
      "title": "సేవ్ చేసిన శ్లోకాలు లేవు",
      "body": "మనసుకు నచ్చిన శ్లోకాన్ని హార్ట్ ఐకాన్‌తో ఇక్కడ సేవ్ చేసుకోండి.",
      "backToChapter": "అధ్యాయానికి తిరిగి వెళ్లు"
    },
    "insight": {
      "originalSanskrit": "మూల సంస్కృతం",
      "deeperMeaning": "లోతైన అర్థం",
      "modernTake": "ఆధునిక దృక్కోణం",
      "close": "మూసివేయి",
      "readInsightAloud": "వివరణ వినండి",
      "stopReadingInsight": "ఆపండి"
    },
    "chapters": {
      "kicker": "భగవద్గీత",
      "title": "అధ్యాయాలు",
      "close": "మూసివేయి",
      "searchPlaceholder": "2.47 కి వెళ్లు లేదా శ్లోకాలు వెతుకు…",
      "clearSearch": "వెతుకులాట క్లియర్ చేయి",
      "jumpTo": "వెళ్లు",
      "resultsLabel": "సరిపోలిన శ్లోకాలు",
      "noResults": "శ్లోకాలు కనుగొనబడలేదు."
    },
    "share": {
      "title": "శ్లోకం షేర్ చేయి",
      "close": "మూసివేయి",
      "formatLabel": "కార్డ్ నిష్పత్తి",
      "storyFormat": "స్టోరీ (9:16)",
      "postFormat": "పోస్ట్ (1:1)",
      "rendering": "కార్డ్ తయారవుతోంది…",
      "copyText": "టెక్స్ట్ కాపీ చేయి",
      "shareImage": "చిత్రం సేవ్ / షేర్ చేయి",
      "saving": "సిద్ధమవుతోంది…",
      "savedImageToast": "కార్డ్ సేవ్ అయింది",
      "sharedToast": "కార్డ్ షేర్ అయింది",
      "imageFailedToast": "చిత్రం రూపొందించలేకపోయాము"
    },
    "languages": {
      "kicker": "భాష",
      "title": "భాష ఎంచుకోండి",
      "close": "మూసివేయి",
      "availableNow": "అందుబాటులో ఉంది",
      "comingSoon": "త్వరలో",
      "indianLanguages": "భారతీయ భాషలు",
      "internationalLanguages": "అంతర్జాతీయ భాషలు",
      "soon": "త్వరలో"
    },
    "about": {
      "kicker": "శ్రీమద్భగవద్గీత",
      "title": "గురించి",
      "close": "మూసివేయి",
      "backToAbout": "వెనుకకు",
      "lead": "కురుక్షేత్ర యుద్ధభూమిలో రెండు సైన్యాల మధ్య ఉపదేశించబడిన శ్రీమద్భగవద్గీత, సందేహం మరియు దుఃఖ సమయంలో మనసుకు స్థైర్యాన్ని ఇస్తుంది.",
      "sub": "దాని శాశ్వత శ్లోకాలు జీవితం నుండి పారిపోమని చెప్పవు; స్పష్టతతో కర్మ చేస్తూ ఫలాసక్తిని విడిచిపెట్టడం నేర్పుతాయి.",
      "statChapters": "అధ్యాయాలు",
      "statVerses": "శ్లోకాలు",
      "statSaved": "సేవ్",
      "myWebsite": "నా వెబ్‌సైట్",
      "sendATip": "మద్దతు ఇవ్వండి",
      "footerPrivacy": "గోప్యత",
      "footerCredits": "కృతజ్ఞతలు",
      "footerGitHub": "GitHub"
    },
    "tip": {
      "kicker": "కృతజ్ఞతతో",
      "title": "మద్దతు ఇవ్వండి",
      "intro": "GitaZ పూర్తిగా ఉచితం మరియు ప్రకటనలు లేనిది. ఈ శ్లోకాలు మీకు ప్రశాంతతనిస్తే, మీ చిన్న సహాయం దీనిని కొనసాగించడంలో తోడ్పడుతుంది.",
      "payeeName": "స్వీకర్త",
      "upiId": "UPI ఐడి",
      "note": "గమనిక",
      "copy": "కాపీ",
      "copied": "కాపీ అయింది",
      "copyUpiAria": "UPI ఐడి కాపీ చేయి",
      "upiCopiedToast": "UPI ఐడి కాపీ అయింది",
      "upiCopyFailToast": "UPI ఐడి కాపీ కాలేదు",
      "openUpiApp": "UPI యాప్ తెరువు",
      "buyMeACoffee": "Buy Me a Coffee",
      "qrFallbackTop": "మీ UPI QR చిత్రాన్ని ఇక్కడ ఉంచండి",
      "thanks": "మీ ఆదరణకు మరియు మద్దతుకు హృదయపూర్వక ధన్యవాదాలు."
    },
    "privacy": {
      "kicker": "సరళం & గౌరవప్రదం",
      "title": "గోప్యత",
      "intro": "GitaZ ఒక ప్రశాంతమైన పఠన స్థలం — ఇది మీ దృష్టిని ట్రాక్ చేయదు.",
      "items": [
        {
          "heading": "ఉచితం & ప్రకటనలు లేవు",
          "body": "ప్రకటనలు, పాప్-అప్‌లు లేదా సబ్‌స్క్రిప్షన్‌లు లేవు."
        },
        {
          "heading": "ఖాతా అవసరం లేదు",
          "body": "సైన్ ఇన్ లేకుండా చదవండి, సేవ్ చేయండి, వినండి."
        },
        {
          "heading": "ట్రాకింగ్ లేదు",
          "body": "ఎనలిటిక్స్ లేదా ట్రాకింగ్ స్క్రిప్ట్‌లు లేవు."
        },
        {
          "heading": "మీ పరికరంలోనే సురక్షితం",
          "body": "సేవ్ చేసిన శ్లోకాలు, పురోగతి, భాష మరియు థీమ్ మీ బ్రౌజర్‌లోనే ఉంటాయి."
        }
      ]
    },
    "credits": {
      "kicker": "ఓపెన్ సోర్సెస్",
      "title": "కృతజ్ఞతలు",
      "intro": "ఈ అమర జ్ఞానాన్ని అందరికీ అందించిన పండితులు మరియు అనువాదకులకు GitaZ కృతజ్ఞత తెలుపుతోంది.",
      "items": [
        {
          "role": "డేటాసెట్",
          "name": "Vedic Scriptures Open Dataset",
          "detail": "vedicscriptures.github.io"
        },
        {
          "role": "ఆంగ్ల అనువాదం",
          "name": "Swami Gambirananda",
          "detail": "ప్రత్యామ్నాయం: Swami Adidevananda, Prabhupada, Swami Sivananda"
        },
        {
          "role": "హిందీ అనువాదం",
          "name": "Swami Ramsukhdas",
          "detail": "అధ్యాయం 13 కోసం Swami Tejomayananda (తెలుగు: GitaZ)"
        },
        {
          "role": "ఆంగ్ల వ్యాఖ్యానం",
          "name": "A.C. Bhaktivedanta Swami Prabhupada",
          "detail": "ప్రత్యామ్నాయం: Swami Sivananda"
        },
        {
          "role": "హిందీ వ్యాఖ్యానం",
          "name": "Swami Chinmayananda",
          "detail": "లోతైన అర్థం విభాగంలో ఉపయోగించబడింది"
        }
      ]
    }
  },

  kn: {
    "appName": "GitaZ",
    "chapterLabel": "ಅಧ್ಯಾಯ",
    "verseLabel": "ಶ್ಲೋಕ",
    "versesLabel": "ಶ್ಲೋಕಗಳು",
    "verseSingular": "ಶ್ಲೋಕ",
    "chShort": "ಅ.",
    "topBar": {
      "chapters": "ಅಧ್ಯಾಯಗಳು",
      "browseChapters": "ಅಧ್ಯಾಯಗಳನ್ನು ನೋಡಿ",
      "decreaseFont": "ಅಕ್ಷರ ಚಿಕ್ಕದು ಮಾಡಿ",
      "increaseFont": "ಅಕ್ಷರ ದೊಡ್ಡದು ಮಾಡಿ",
      "smallerText": "ಚಿಕ್ಕ ಅಕ್ಷರ",
      "largerText": "ದೊಡ್ಡ ಅಕ್ಷರ",
      "changeLanguage": "ಭಾಷೆ ಬದಲಿಸಿ",
      "showAllChapters": "ಎಲ್ಲಾ ಅಧ್ಯಾಯಗಳು",
      "showSavedVerses": "ಉಳಿಸಿದ ಶ್ಲೋಕಗಳು",
      "showingSaved": "ಉಳಿಸಿದವು",
      "saved": "ಉಳಿಸಿದವು",
      "lightMode": "ಲೈಟ್ ಮೋಡ್",
      "darkMode": "ಡಾರ್ಕ್ ಮೋಡ್",
      "switchToLight": "ಲೈಟ್ ಮೋಡ್‌ಗೆ ಬದಲಿಸಿ",
      "switchToDark": "ಡಾರ್ಕ್ ಮೋಡ್‌ಗೆ ಬದಲಿಸಿ",
      "about": "ಬಗ್ಗೆ"
    },
    "verse": {
      "listen": "ಕೇಳಿ",
      "stop": "ನಿಲ್ಲಿಸಿ",
      "readAloud": "ಜೋರಾಗಿ ಓದಿ",
      "stopReading": "ಓದುವುದನ್ನು ನಿಲ್ಲಿಸಿ",
      "readVerseAloud": "ಶ್ಲೋಕ ಕೇಳಿ",
      "stopReadingVerse": "ಶ್ಲೋಕ ನಿಲ್ಲಿಸಿ",
      "previous": "ಹಿಂದಿನ ಶ್ಲೋಕ",
      "next": "ಮುಂದಿನ ಶ್ಲೋಕ",
      "stageAria": "ಶ್ಲೋಕ ಓದುಗ. ಸಾಗಲು ಎಡ ಅಥವಾ ಬಲಕ್ಕೆ ಟ್ಯಾಪ್ ಮಾಡಿ."
    },
    "dock": {
      "unpack": "ವಿವರ",
      "saveVerse": "ಶ್ಲೋಕ ಉಳಿಸಿ",
      "removeSaved": "ಉಳಿಸಿದವುಗಳಿಂದ ತೆಗೆಯಿರಿ",
      "saved": "ಉಳಿಸಲಾಗಿದೆ",
      "share": "ಕಾಪಿ / ಹಂಚಿಕೊಳ್ಳಿ",
      "shareAria": "ಶ್ಲೋಕ ಕಾಪಿ ಅಥವಾ ಹಂಚಿಕೊಳ್ಳಿ",
      "copiedToast": "ಶ್ಲೋಕ ಕಾಪಿ ಮಾಡಲಾಗಿದೆ",
      "copyFailedToast": "ಕಾಪಿ ಮಾಡಲು ಆಗಲಿಲ್ಲ"
    },
    "emptySaved": {
      "title": "ಯಾವುದೇ ಶ್ಲೋಕ ಉಳಿಸಿಲ್ಲ",
      "body": "ಮನಸ್ಸಿಗೆ ಹತ್ತಿರವಾದ ಶ್ಲೋಕವನ್ನು ಹೃದಯ ಚಿಹ್ನೆಯಿಂದ ಇಲ್ಲಿ ಉಳಿಸಿ.",
      "backToChapter": "ಅಧ್ಯಾಯಕ್ಕೆ ಹಿಂತಿರುಗಿ"
    },
    "insight": {
      "originalSanskrit": "ಮೂಲ ಸಂಸ್ಕೃತ",
      "deeperMeaning": "ಆಳವಾದ ಅರ್ಥ",
      "modernTake": "ಆಧುನಿಕ ನೋಟ",
      "close": "ಮುಚ್ಚಿ",
      "readInsightAloud": "ವಿವರ ಕೇಳಿ",
      "stopReadingInsight": "ನಿಲ್ಲಿಸಿ"
    },
    "chapters": {
      "kicker": "ಭಗವದ್ಗೀತೆ",
      "title": "ಅಧ್ಯಾಯಗಳು",
      "close": "ಮುಚ್ಚಿ",
      "searchPlaceholder": "2.47 ಗೆ ಹೋಗಿ ಅಥವಾ ಶ್ಲೋಕ ಹುಡುಕಿ…",
      "clearSearch": "ಹುಡುಕಾಟ ತೆರವುಗೊಳಿಸಿ",
      "jumpTo": "ಹೋಗಿ",
      "resultsLabel": "ಹೊಂದುವ ಶ್ಲೋಕಗಳು",
      "noResults": "ಯಾವುದೇ ಶ್ಲೋಕ ಸಿಗಲಿಲ್ಲ."
    },
    "share": {
      "title": "ಶ್ಲೋಕ ಹಂಚಿಕೊಳ್ಳಿ",
      "close": "ಮುಚ್ಚಿ",
      "formatLabel": "ಕಾರ್ಡ್ ಅನುಪಾತ",
      "storyFormat": "ಸ್ಟೋರಿ (9:16)",
      "postFormat": "ಪೋಸ್ಟ್ (1:1)",
      "rendering": "ಸಿದ್ಧವಾಗುತ್ತಿದೆ…",
      "copyText": "ಪಠ್ಯ ಕಾಪಿ ಮಾಡಿ",
      "shareImage": "ಚಿತ್ರ ಉಳಿಸಿ / ಹಂಚಿಕೊಳ್ಳಿ",
      "saving": "ತಯಾರಾಗುತ್ತಿದೆ…",
      "savedImageToast": "ಚಿತ್ರ ಉಳಿಸಲಾಗಿದೆ",
      "sharedToast": "ಚಿತ್ರ ಹಂಚಿಕೊಳ್ಳಲಾಗಿದೆ",
      "imageFailedToast": "ಚಿತ್ರ ರಚಿಸಲು ಆಗಲಿಲ್ಲ"
    },
    "languages": {
      "kicker": "ಭಾಷೆ",
      "title": "ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ",
      "close": "ಮುಚ್ಚಿ",
      "availableNow": "ಈಗ ಲಭ್ಯ",
      "comingSoon": "ಶೀಘ್ರದಲ್ಲಿ",
      "indianLanguages": "ಭಾರತೀಯ ಭಾಷೆಗಳು",
      "internationalLanguages": "ಅಂತರರಾಷ್ಟ್ರೀಯ ಭಾಷೆಗಳು",
      "soon": "ಶೀಘ್ರದಲ್ಲಿ"
    },
    "about": {
      "kicker": "ಶ್ರೀಮದ್ಭಗವದ್ಗೀತೆ",
      "title": "ಬಗ್ಗೆ",
      "close": "ಮುಚ್ಚಿ",
      "backToAbout": "ಹಿಂದೆ",
      "lead": "ಕುರುಕ್ಷೇತ್ರದಲ್ಲಿ ಬೋಧಿಸಲ್ಪಟ್ಟ ಶ್ರೀಮದ್ಭಗವದ್ಗೀತೆಯು ಸಂದೇಹ ಮತ್ತು ದುಃಖದ ಸಮಯದಲ್ಲಿ ಮನಸ್ಸಿಗೆ ಸ್ಥಿರತೆ ನೀಡುತ್ತದೆ.",
      "sub": "ಇದರ ಶಾಶ್ವತ ಶ್ಲೋಕಗಳು ಜೀವನದಿಂದ ಪಲಾಯನ ಮಾಡಲು ಹೇಳುವುದಿಲ್ಲ; ಸ್ಪಷ್ಟತೆಯಿಂದ ಕರ್ಮ ಮಾಡಿ ಫಲಾಪೇಕ್ಷೆ ಬಿಡಲು ಕಲಿಸುತ್ತವೆ.",
      "statChapters": "ಅಧ್ಯಾಯಗಳು",
      "statVerses": "ಶ್ಲೋಕಗಳು",
      "statSaved": "ಉಳಿಸಿದವು",
      "myWebsite": "ನನ್ನ ವೆಬ್‌ಸೈಟ್",
      "sendATip": "ಬೆಂಬಲ ನೀಡಿ",
      "footerPrivacy": "ಗೌಪ್ಯತೆ",
      "footerCredits": "ಕೃತಜ್ಞತೆಗಳು",
      "footerGitHub": "GitHub"
    },
    "tip": {
      "kicker": "ಕೃತಜ್ಞತೆಯಿಂದ",
      "title": "ಬೆಂಬಲ ನೀಡಿ",
      "intro": "GitaZ ಸಂಪೂರ್ಣ ಉಚಿತ ಮತ್ತು ಜಾಹೀರಾತು ರಹಿತವಾಗಿದೆ. ಈ ಶ್ಲೋಕಗಳು ನಿಮಗೆ ಶಾಂತಿ ನೀಡಿದರೆ, ನಿಮ್ಮ ಸಣ್ಣ ಬೆಂಬಲ ಇದನ್ನು ಬೆಳೆಸಲು ನೆರವಾಗುತ್ತದೆ.",
      "payeeName": "ಸ್ವೀಕರಿಸುವವರು",
      "upiId": "UPI ಐಡಿ",
      "note": "ಟಿಪ್ಪಣಿ",
      "copy": "ಕಾಪಿ",
      "copied": "ಕಾಪಿ ಆಯಿತು",
      "copyUpiAria": "UPI ಐಡಿ ಕಾಪಿ ಮಾಡಿ",
      "upiCopiedToast": "UPI ಐಡಿ ಕಾಪಿ ಮಾಡಲಾಗಿದೆ",
      "upiCopyFailToast": "UPI ಐಡಿ ಕಾಪಿ ಆಗಲಿಲ್ಲ",
      "openUpiApp": "UPI ಆಪ್ ತೆರೆಯಿರಿ",
      "buyMeACoffee": "Buy Me a Coffee",
      "qrFallbackTop": "ನಿಮ್ಮ UPI QR ಚಿತ್ರವನ್ನು ಇಲ್ಲಿ ಇರಿಸಿ",
      "thanks": "ನಿಮ್ಮ ಪ್ರೀತಿ ಮತ್ತು ಬೆಂಬಲಕ್ಕೆ ಹೃದಯಪೂರ್ವಕ ಧನ್ಯವಾದಗಳು."
    },
    "privacy": {
      "kicker": "ಸರಳ ಮತ್ತು ಸುರಕ್ಷಿತ",
      "title": "ಗೌಪ್ಯತೆ",
      "intro": "GitaZ ಒಂದು ಶಾಂತ ಓದುವ ಸ್ಥಳ — ಇದು ನಿಮ್ಮ ಗಮನವನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡುವುದಿಲ್ಲ.",
      "items": [
        {
          "heading": "ಉಚಿತ ಮತ್ತು ಜಾಹೀರಾತು ರಹಿತ",
          "body": "ಜಾಹೀರಾತುಗಳು, ಪಾಪ್-ಅಪ್‌ಗಳು ಅಥವಾ ಚಂದಾದಾರಿಕೆ ಇಲ್ಲ."
        },
        {
          "heading": "ಖಾತೆ ಅಗತ್ಯವಿಲ್ಲ",
          "body": "ಸೈನ್ ಇನ್ ಮಾಡದೆಯೇ ಓದಿ, ಉಳಿಸಿ ಮತ್ತು ಕೇಳಿ."
        },
        {
          "heading": "ಟ್ರ್ಯಾಕಿಂಗ್ ಇಲ್ಲ",
          "body": "ವಿಶ್ಲೇಷಣೆ ಅಥವಾ ಟ್ರ್ಯಾಕಿಂಗ್ ಸ್ಕ್ರಿಪ್ಟ್‌ಗಳು ಇಲ್ಲ."
        },
        {
          "heading": "ನಿಮ್ಮ ಸಾಧನದಲ್ಲೇ ಸುರಕ್ಷಿತ",
          "body": "ಉಳಿಸಿದ ಶ್ಲೋಕಗಳು, ಪ್ರಗತಿ, ಭಾಷೆ ಮತ್ತು ಥೀಮ್ ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲೇ ಉಳಿಯುತ್ತವೆ."
        }
      ]
    },
    "credits": {
      "kicker": "ಮುಕ್ತ ಮೂಲಗಳು",
      "title": "ಕೃತಜ್ಞತೆಗಳು",
      "intro": "ಈ ಅಮರ ಜ್ಞಾನವನ್ನು ಎಲ್ಲರಿಗೂ ತಲುಪಿಸಿದ ವಿದ್ವಾಂಸರು ಮತ್ತು ಅನುವಾದಕರಿಗೆ GitaZ ಕೃತಜ್ಞವಾಗಿದೆ.",
      "items": [
        {
          "role": "ಡೇಟಾಸೆಟ್",
          "name": "Vedic Scriptures Open Dataset",
          "detail": "vedicscriptures.github.io"
        },
        {
          "role": "ಇಂಗ್ಲಿಷ್ ಅನುವಾದ",
          "name": "Swami Gambirananda",
          "detail": "ಪರ್ಯಾಯ: Swami Adidevananda, Prabhupada, Swami Sivananda"
        },
        {
          "role": "ಹಿಂದಿ ಅನುವಾದ",
          "name": "Swami Ramsukhdas",
          "detail": "ಅಧ್ಯಾಯ 13ಕ್ಕೆ Swami Tejomayananda (ಕನ್ನಡ: GitaZ)"
        },
        {
          "role": "ಇಂಗ್ಲಿಷ್ ವ್ಯಾಖ್ಯಾನ",
          "name": "A.C. Bhaktivedanta Swami Prabhupada",
          "detail": "ಪರ್ಯಾಯ: Swami Sivananda"
        },
        {
          "role": "ಹಿಂದಿ ವ್ಯಾಖ್ಯಾನ",
          "name": "Swami Chinmayananda",
          "detail": "ಆಳವಾದ ಅರ್ಥ ವಿಭಾಗದಲ್ಲಿ ಬಳಸಲಾಗಿದೆ"
        }
      ]
    }
  },

  or: {
    "appName": "GitaZ",
    "chapterLabel": "ଅଧ୍ୟାୟ",
    "verseLabel": "ଶ୍ଳୋକ",
    "versesLabel": "ଶ୍ଳୋକ",
    "verseSingular": "ଶ୍ଳୋକ",
    "chShort": "ଅ.",
    "topBar": {
      "chapters": "ଅଧ୍ୟାୟ",
      "browseChapters": "ଅଧ୍ୟାୟ ଦେଖନ୍ତୁ",
      "decreaseFont": "ଅକ୍ଷର ଛୋଟ କରନ୍ତୁ",
      "increaseFont": "ଅକ୍ଷର ବଡ଼ କରନ୍ତୁ",
      "smallerText": "ଛୋଟ ଲେଖା",
      "largerText": "ବଡ଼ ଲେଖା",
      "changeLanguage": "ଭାଷା ବଦଳାନ୍ତୁ",
      "showAllChapters": "ସବୁ ଅଧ୍ୟାୟ ଦେଖାନ୍ତୁ",
      "showSavedVerses": "ସଞ୍ଚିତ ଶ୍ଳୋକ ଦେଖନ୍ତୁ",
      "showingSaved": "ସଞ୍ଚିତ ଶ୍ଳୋକ",
      "saved": "ସଞ୍ଚିତ",
      "lightMode": "ଲାଇଟ୍ ମୋଡ୍",
      "darkMode": "ଡାର୍କ ମୋଡ୍",
      "switchToLight": "ଲାଇଟ୍ ମୋଡ୍‌କୁ ଯାଆନ୍ତୁ",
      "switchToDark": "ଡାର୍କ ମୋଡ୍‌କୁ ଯାଆନ୍ତୁ",
      "about": "ବିଷୟରେ"
    },
    "verse": {
      "listen": "ଶୁଣନ୍ତୁ",
      "stop": "ରୋକନ୍ତୁ",
      "readAloud": "ଜୋର୍‌ରେ ପଢ଼ନ୍ତୁ",
      "stopReading": "ପଢ଼ା ରୋକନ୍ତୁ",
      "readVerseAloud": "ଶ୍ଳୋକ ଶୁଣନ୍ତୁ",
      "stopReadingVerse": "ଶ୍ଳୋକ ପଢ଼ା ରୋକନ୍ତୁ",
      "previous": "ପୂର୍ବ ଶ୍ଳୋକ",
      "next": "ପରବର୍ତ୍ତୀ ଶ୍ଳୋକ",
      "stageAria": "ଶ୍ଳୋକ ପାଠକ। ଆଗ-ପଛ ଯିବାକୁ ବାମ କିମ୍ବା ଡାହାଣ ଟ୍ୟାପ୍ କରନ୍ତୁ।"
    },
    "dock": {
      "unpack": "ବ୍ୟାଖ୍ୟା",
      "saveVerse": "ଶ୍ଳୋକ ସଞ୍ଚୟ କରନ୍ତୁ",
      "removeSaved": "ସଞ୍ଚିତରୁ ହଟାନ୍ତୁ",
      "saved": "ସଞ୍ଚିତ",
      "share": "କପି / ଶେୟାର",
      "shareAria": "ଶ୍ଳୋକ କପି ବା ଶେୟାର କରନ୍ତୁ",
      "copiedToast": "ଶ୍ଳୋକ କପି ହେଲା",
      "copyFailedToast": "କପି ହୋଇପାରିଲା ନାହିଁ"
    },
    "emptySaved": {
      "title": "ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ଶ୍ଳୋକ ସଞ୍ଚିତ ନାହିଁ",
      "body": "ମନକୁ ଛୁଉଁଥିବା ଶ୍ଳୋକକୁ ହୃଦୟ ଚିହ୍ନରେ ଏଠାରେ ସଞ୍ଚୟ କରନ୍ତୁ।",
      "backToChapter": "ଅଧ୍ୟାୟକୁ ଫେରନ୍ତୁ"
    },
    "insight": {
      "originalSanskrit": "ମୂଳ ସଂସ୍କୃତ",
      "deeperMeaning": "ଗଭୀର ଅର୍ଥ",
      "modernTake": "ଆଧୁନିକ ଦୃଷ୍ଟିକୋଣ",
      "close": "ବନ୍ଦ କରନ୍ତୁ",
      "readInsightAloud": "ବ୍ୟାଖ୍ୟା ଶୁଣନ୍ତୁ",
      "stopReadingInsight": "ରୋକନ୍ତୁ"
    },
    "chapters": {
      "kicker": "ଭଗବଦ୍ ଗୀତା",
      "title": "ଅଧ୍ୟାୟ",
      "close": "ବନ୍ଦ କରନ୍ତୁ",
      "searchPlaceholder": "2.47 କୁ ଯାଆନ୍ତୁ ବା ଶ୍ଳୋକ ଖୋଜନ୍ତୁ…",
      "clearSearch": "ଖୋଜ ସଫା କରନ୍ତୁ",
      "jumpTo": "ଯାଆନ୍ତୁ",
      "resultsLabel": "ମିଳୁଥିବା ଶ୍ଳୋକ",
      "noResults": "କୌଣସି ଶ୍ଳୋକ ମିଳିଲା ନାହିଁ।"
    },
    "share": {
      "title": "ଶ୍ଳୋକ ଶେୟାର କରନ୍ତୁ",
      "close": "ବନ୍ଦ କରନ୍ତୁ",
      "formatLabel": "କାର୍ଡ ଅନୁପାତ",
      "storyFormat": "ଷ୍ଟୋରୀ (9:16)",
      "postFormat": "ପୋଷ୍ଟ (1:1)",
      "rendering": "ତୟାର ହେଉଛି…",
      "copyText": "ଲେଖା କପି କରନ୍ତୁ",
      "shareImage": "ଛବି ସଞ୍ଚୟ / ଶେୟାର କରନ୍ତୁ",
      "saving": "ପ୍ରସ୍ତୁତ ହେଉଛି…",
      "savedImageToast": "କାର୍ଡ ସଞ୍ଚିତ ହେଲା",
      "sharedToast": "କାର୍ଡ ଶେୟାର ହେଲା",
      "imageFailedToast": "ଛବି ତୟାର ହୋଇପାରିଲା ନାହିଁ"
    },
    "languages": {
      "kicker": "ଭାଷା",
      "title": "ଭାଷା ବାଛନ୍ତୁ",
      "close": "ବନ୍ଦ କରନ୍ତୁ",
      "availableNow": "ଏବେ ଉପଲବ୍ଧ",
      "comingSoon": "ଶୀଘ୍ର ଆସୁଛି",
      "indianLanguages": "ଭାରତୀୟ ଭାଷା",
      "internationalLanguages": "ଆନ୍ତର୍ଜାତୀୟ ଭାଷା",
      "soon": "ଶୀଘ୍ର"
    },
    "about": {
      "kicker": "ଶ୍ରୀମଦ୍ ଭଗବଦ୍ ଗୀତା",
      "title": "ବିଷୟରେ",
      "close": "ବନ୍ଦ କରନ୍ତୁ",
      "backToAbout": "ପଛକୁ ଯାଆନ୍ତୁ",
      "lead": "କୁରୁକ୍ଷେତ୍ରରେ ଦୁଇ ସେନାଙ୍କ ମଧ୍ୟରେ କଥିତ ଶ୍ରୀମଦ୍ ଭଗବଦ୍ ଗୀତା ସନ୍ଦେହ ଓ ବିଷାଦ ସମୟରେ ମନକୁ ସ୍ଥିରତା ଦିଏ।",
      "sub": "ଏହାର ଶାଶ୍ୱତ ଶ୍ଳୋକ ଜୀବନରୁ ପଳାୟନ ନୁହେଁ, ବରଂ ସ୍ପଷ୍ଟତାର ସହ କର୍ମ କରିବାକୁ ଓ ଫଳ ଆସକ୍ତି ଛାଡ଼ିବାକୁ ଶିଖାଏ।",
      "statChapters": "ଅଧ୍ୟାୟ",
      "statVerses": "ଶ୍ଳୋକ",
      "statSaved": "ସଞ୍ଚିତ",
      "myWebsite": "ମୋ ୱେବସାଇଟ୍",
      "sendATip": "ସହଯୋଗ କରନ୍ତୁ",
      "footerPrivacy": "ଗୋପନୀୟତା",
      "footerCredits": "କୃତଜ୍ଞତା",
      "footerGitHub": "GitHub"
    },
    "tip": {
      "kicker": "କୃତଜ୍ଞତା ସହ",
      "title": "ସହଯୋଗ କରନ୍ତୁ",
      "intro": "GitaZ ସମ୍ପୂର୍ଣ୍ଣ ମାଗଣା ଓ ବିଜ୍ଞାପନ-ମୁକ୍ତ। ଯଦି ଏହି ଶ୍ଳୋକ ଆପଣଙ୍କୁ ଶାନ୍ତି ଦିଏ, ଆପଣଙ୍କ ଛୋଟ ସହଯୋଗ ଏହାକୁ ଆଗକୁ ବଢ଼ାଇବାରେ ସାହାଯ୍ୟ କରିବ।",
      "payeeName": "ପ୍ରାପ୍ତକର୍ତ୍ତା",
      "upiId": "UPI ଆଇଡି",
      "note": "ନୋଟ୍",
      "copy": "କପି",
      "copied": "କପି ହେଲା",
      "copyUpiAria": "UPI ଆଇଡି କପି କରନ୍ତୁ",
      "upiCopiedToast": "UPI ଆଇଡି କପି ହେଲା",
      "upiCopyFailToast": "UPI ଆଇଡି କପି ହୋଇପାରିଲା ନାହିଁ",
      "openUpiApp": "UPI ଆପ୍ ଖୋଲନ୍ତୁ",
      "buyMeACoffee": "Buy Me a Coffee",
      "qrFallbackTop": "ଆପଣଙ୍କ UPI QR ଛବି ଏଠାରେ ରଖନ୍ତୁ",
      "thanks": "ଆପଣଙ୍କ ସ୍ନେହ ଓ ସହଯୋଗ ପାଇଁ ଆନ୍ତରିକ ଧନ୍ୟବାଦ।"
    },
    "privacy": {
      "kicker": "ସରଳ ଓ ସୁରକ୍ଷିତ",
      "title": "ଗୋପନୀୟତା",
      "intro": "GitaZ ଏକ ଶାନ୍ତ ପାଠ ସ୍ଥାନ — ଏହା ଆପଣଙ୍କ ଧ୍ୟାନକୁ ଟ୍ରାକ୍ କରେ ନାହିଁ।",
      "items": [
        {
          "heading": "ମାଗଣା ଓ ବିଜ୍ଞାପନ-ମୁକ୍ତ",
          "body": "କୌଣସି ବିଜ୍ଞାପନ, ପପ୍-ଅପ୍ ବା ସବସ୍କ୍ରିପ୍ସନ୍ ନାହିଁ।"
        },
        {
          "heading": "ଆକାଉଣ୍ଟ ଆବଶ୍ୟକ ନାହିଁ",
          "body": "ସାଇନ୍-ଇନ୍ ନ କରି ପଢ଼ନ୍ତୁ, ସଞ୍ଚୟ କରନ୍ତୁ ଓ ଶୁଣନ୍ତୁ।"
        },
        {
          "heading": "ଟ୍ରାକିଂ ନାହିଁ",
          "body": "କୌଣସି ଏନାଲିଟିକ୍ସ ବା ଟ୍ରାକିଂ ସ୍କ୍ରିପ୍ଟ ଚାଲେ ନାହିଁ।"
        },
        {
          "heading": "ଆପଣଙ୍କ ଡିଭାଇସ୍‌ରେ ସୁରକ୍ଷିତ",
          "body": "ସଞ୍ଚିତ ଶ୍ଳୋକ, ଅଗ୍ରଗତି, ଭାଷା ଓ ଥିମ୍ ଆପଣଙ୍କ ବ୍ରାଉଜର୍‌ରେ ରହେ।"
        }
      ]
    },
    "credits": {
      "kicker": "ମୁକ୍ତ ସ୍ରୋତ",
      "title": "କୃତଜ୍ଞତା",
      "intro": "ଏହି ଶାଶ୍ୱତ ଜ୍ଞାନକୁ ସମସ୍ତଙ୍କ ପାଇଁ ସୁଲଭ କରିଥିବା ବିଦ୍ୱାନ ଓ ଅନୁବାଦକଙ୍କୁ GitaZ କୃତଜ୍ଞ।",
      "items": [
        {
          "role": "ଡେଟାସେଟ୍",
          "name": "Vedic Scriptures Open Dataset",
          "detail": "vedicscriptures.github.io"
        },
        {
          "role": "ଇଂରାଜୀ ଅନୁବାଦ",
          "name": "Swami Gambirananda",
          "detail": "ବିକଳ୍ପ: Swami Adidevananda, Prabhupada, Swami Sivananda"
        },
        {
          "role": "ହିନ୍ଦୀ ଅନୁବାଦ",
          "name": "Swami Ramsukhdas",
          "detail": "ଅଧ୍ୟାୟ 13 ପାଇଁ Swami Tejomayananda (ଓଡ଼ିଆ: GitaZ)"
        },
        {
          "role": "ଇଂରାଜୀ ଭାଷ୍ୟ",
          "name": "A.C. Bhaktivedanta Swami Prabhupada",
          "detail": "ବିକଳ୍ପ: Swami Sivananda"
        },
        {
          "role": "ହିନ୍ଦୀ ଭାଷ୍ୟ",
          "name": "Swami Chinmayananda",
          "detail": "ଗଭୀର ଅର୍ଥ ବିଭାଗରେ ବ୍ୟବହୃତ"
        }
      ]
    }
  },

  ml: {
    "appName": "GitaZ",
    "chapterLabel": "അദ്ധ്യായം",
    "verseLabel": "ശ്ലോകം",
    "versesLabel": "ശ്ലോകങ്ങൾ",
    "verseSingular": "ശ്ലോകം",
    "chShort": "അ.",
    "topBar": {
      "chapters": "അദ്ധ്യായങ്ങൾ",
      "browseChapters": "അദ്ധ്യായങ്ങൾ കാണുക",
      "decreaseFont": "അക്ഷരങ്ങൾ ചെറുതാക്കുക",
      "increaseFont": "അക്ഷരങ്ങൾ വലുതാക്കുക",
      "smallerText": "ചെറിയ എഴുത്ത്",
      "largerText": "വലിയ എഴുത്ത്",
      "changeLanguage": "ഭാഷ മാറ്റുക",
      "showAllChapters": "എല്ലാ അദ്ധ്യായങ്ങളും",
      "showSavedVerses": "സൂക്ഷിച്ച ശ്ലോകങ്ങൾ",
      "showingSaved": "സൂക്ഷിച്ചവ",
      "saved": "സൂക്ഷിച്ചവ",
      "lightMode": "ലൈറ്റ് മോഡ്",
      "darkMode": "ഡാർക്ക് മോഡ്",
      "switchToLight": "ലൈറ്റ് മോഡിലേക്ക് മാറുക",
      "switchToDark": "ഡാർക്ക് മോഡിലേക്ക് മാറുക",
      "about": "കുറിച്ച്"
    },
    "verse": {
      "listen": "കേൾക്കുക",
      "stop": "നിർത്തുക",
      "readAloud": "ഉറക്കെ വായിക്കുക",
      "stopReading": "വായന നിർത്തുക",
      "readVerseAloud": "ശ്ലോകം കേൾക്കുക",
      "stopReadingVerse": "ശ്ലോകം നിർത്തുക",
      "previous": "മുൻ ശ്ലോകം",
      "next": "അടുത്ത ശ്ലോകം",
      "stageAria": "ശ്ലോക വായനക്കാരൻ. നീങ്ങാൻ ഇടത്തോ വലത്തോ ടാപ്പ് ചെയ്യുക."
    },
    "dock": {
      "unpack": "വിശദാംശം",
      "saveVerse": "ശ്ലോകം സൂക്ഷിക്കുക",
      "removeSaved": "സൂക്ഷിച്ചവയിൽ നിന്ന് നീക്കുക",
      "saved": "സൂക്ഷിച്ചു",
      "share": "കോപ്പി / ഷെയർ",
      "shareAria": "ശ്ലോകം കോപ്പി അല്ലെങ്കിൽ ഷെയർ ചെയ്യുക",
      "copiedToast": "ശ്ലോകം കോപ്പി ചെയ്തു",
      "copyFailedToast": "കോപ്പി ചെയ്യാനായില്ല"
    },
    "emptySaved": {
      "title": "സൂക്ഷിച്ച ശ്ലോകങ്ങളൊന്നുമില്ല",
      "body": "മനസ്സിനെ തൊടുന്ന ശ്ലോകങ്ങൾ ഹൃദയ ചിഹ്നത്തിലൂടെ ഇവിടെ സൂക്ഷിക്കുക.",
      "backToChapter": "അദ്ധ്യായത്തിലേക്ക് മടങ്ങുക"
    },
    "insight": {
      "originalSanskrit": "മൂല സംസ്കൃതം",
      "deeperMeaning": "ആഴത്തിലുള്ള അർത്ഥം",
      "modernTake": "ആധുനിക കാഴ്ചപ്പാട്",
      "close": "അടയ്ക്കുക",
      "readInsightAloud": "വിശദീകരണം കേൾക്കുക",
      "stopReadingInsight": "നിർത്തുക"
    },
    "chapters": {
      "kicker": "ഭഗവദ്ഗീത",
      "title": "അദ്ധ്യായങ്ങൾ",
      "close": "അടയ്ക്കുക",
      "searchPlaceholder": "2.47 ലേക്ക് പോകുക അല്ലെങ്കിൽ തിരയുക…",
      "clearSearch": "തിരച്ചിൽ മായ്ക്കുക",
      "jumpTo": "പോകുക",
      "resultsLabel": "പൊരുത്തമുള്ള ശ്ലോകങ്ങൾ",
      "noResults": "ശ്ലോകങ്ങളൊന്നും കണ്ടെത്തിയില്ല."
    },
    "share": {
      "title": "ശ്ലോകം പങ്കിടുക",
      "close": "അടയ്ക്കുക",
      "formatLabel": "കാർഡ് അനുപാതം",
      "storyFormat": "സ്റ്റോറി (9:16)",
      "postFormat": "പോസ്റ്റ് (1:1)",
      "rendering": "തയ്യാറാകുന്നു…",
      "copyText": "ടെക്സ്റ്റ് കോപ്പി ചെയ്യുക",
      "shareImage": "ചിത്രം സൂക്ഷിക്കുക / പങ്കിടുക",
      "saving": "തയ്യാറാക്കുന്നു…",
      "savedImageToast": "കാർഡ് സൂക്ഷിച്ചു",
      "sharedToast": "കാർഡ് പങ്കിട്ടു",
      "imageFailedToast": "ചിത്രം സൃഷ്ടിക്കാനായില്ല"
    },
    "languages": {
      "kicker": "ഭാഷ",
      "title": "ഭാഷ തിരഞ്ഞെടുക്കുക",
      "close": "അടയ്ക്കുക",
      "availableNow": "ഇപ്പോൾ ലഭ്യം",
      "comingSoon": "ഉടൻ വരുന്നു",
      "indianLanguages": "ഇന്ത്യൻ ഭാഷകൾ",
      "internationalLanguages": "അന്താരാഷ്ട്ര ഭാഷകൾ",
      "soon": "ഉടൻ"
    },
    "about": {
      "kicker": "ശ്രീമദ് ഭഗവദ്ഗീത",
      "title": "കുറിച്ച്",
      "close": "അടയ്ക്കുക",
      "backToAbout": "തിരികെ",
      "lead": "കുരുക്ഷേത്രത്തിൽ രണ്ട് സൈന്യങ്ങൾക്കിടയിൽ അരുളപ്പെട്ട ശ്രീമദ് ഭഗവദ്ഗീത സംശയത്തിന്റെയും ദുഃഖത്തിന്റെയും സമയത്ത് മനസ്സിന് സ്ഥിരത നൽകുന്നു.",
      "sub": "ഇതിലെ ശാശ്വത ശ്ലോകങ്ങൾ ജീവിതത്തിൽ നിന്ന് ഒളിച്ചോടാനല്ല, വ്യക്തതയോടെ കർമ്മം ചെയ്യാനും ഫലാസക്തി ഉപേക്ഷിക്കാനും പഠിപ്പിക്കുന്നു.",
      "statChapters": "അദ്ധ്യായങ്ങൾ",
      "statVerses": "ശ്ലോകങ്ങൾ",
      "statSaved": "സൂക്ഷിച്ചവ",
      "myWebsite": "എന്റെ വെബ്സൈറ്റ്",
      "sendATip": "പിന്തുണ നൽകുക",
      "footerPrivacy": "സ്വകാര്യത",
      "footerCredits": "കടപ്പാട്",
      "footerGitHub": "GitHub"
    },
    "tip": {
      "kicker": "നന്ദിയോടെ",
      "title": "പിന്തുണ നൽകുക",
      "intro": "GitaZ പൂർണ്ണമായും സൗജന്യവും പരസ്യരഹിതവുമാണ്. ഈ ശ്ലോകങ്ങൾ നിങ്ങൾക്ക് സമാധാനം നൽകിയെങ്കിൽ, നിങ്ങളുടെ ചെറിയ പിന്തുണ ഇത് വളരാൻ സഹായിക്കും.",
      "payeeName": "സ്വീകർത്താവ്",
      "upiId": "UPI ഐഡി",
      "note": "കുറിപ്പ്",
      "copy": "കോപ്പി",
      "copied": "കോപ്പി ചെയ്തു",
      "copyUpiAria": "UPI ഐഡി കോപ്പി ചെയ്യുക",
      "upiCopiedToast": "UPI ഐഡി കോപ്പി ചെയ്തു",
      "upiCopyFailToast": "UPI ഐഡി കോപ്പി ചെയ്യാനായില്ല",
      "openUpiApp": "UPI ആപ്പ് തുറക്കുക",
      "buyMeACoffee": "Buy Me a Coffee",
      "qrFallbackTop": "നിങ്ങളുടെ UPI QR ചിത്രം ഇവിടെ ചേർക്കുക",
      "thanks": "നിങ്ങളുടെ സ്നേഹത്തിനും പിന്തുണയ്ക്കും ഹൃദയം നിറഞ്ഞ നന്ദി."
    },
    "privacy": {
      "kicker": "ലളിതവും സുരക്ഷിതവും",
      "title": "സ്വകാര്യത",
      "intro": "GitaZ ഒരു ശാന്തമായ വായനയിടമാണ് — ഇത് നിങ്ങളുടെ ശ്രദ്ധ ട്രാക്ക് ചെയ്യുന്നില്ല.",
      "items": [
        {
          "heading": "സൗജന്യവും പരസ്യരഹിതവും",
          "body": "പരസ്യങ്ങളോ പോപ്പ്-അപ്പുകളോ സബ്സ്ക്രിപ്ഷനോ ഇല്ല."
        },
        {
          "heading": "അക്കൗണ്ട് ആവശ്യമില്ല",
          "body": "സൈൻ ഇൻ ചെയ്യാതെ വായിക്കാം, സൂക്ഷിക്കാം, കേൾക്കാം."
        },
        {
          "heading": "ട്രാക്കിംഗ് ഇല്ല",
          "body": "അനലിറ്റിക്സോ ട്രാക്കിംഗ് സ്ക്രിപ്റ്റുകളോ പ്രവർത്തിക്കുന്നില്ല."
        },
        {
          "heading": "നിങ്ങളുടെ ഉപകരണത്തിൽ മാത്രം",
          "body": "സൂക്ഷിച്ച ശ്ലോകങ്ങൾ, പുരോഗതി, ഭാഷ, തീം എന്നിവ നിങ്ങളുടെ ബ്രൗസറിൽ തന്നെ സൂക്ഷിക്കുന്നു."
        }
      ]
    },
    "credits": {
      "kicker": "തുറന്ന ഉറവിടങ്ങൾ",
      "title": "കടപ്പാട്",
      "intro": "ഈ അമരമായ അറിവ് എല്ലാവർക്കും ലഭ്യമാക്കിയ പണ്ഡിതന്മാരോടും വിവർത്തകരോടും GitaZ നന്ദി അറിയിക്കുന്നു.",
      "items": [
        {
          "role": "ഡാറ്റാസെറ്റ്",
          "name": "Vedic Scriptures Open Dataset",
          "detail": "vedicscriptures.github.io"
        },
        {
          "role": "ഇംഗ്ലീഷ് വിവർത്തനം",
          "name": "Swami Gambirananda",
          "detail": "ബദൽ: Swami Adidevananda, Prabhupada, Swami Sivananda"
        },
        {
          "role": "ഹിന്ദി വിവർത്തനം",
          "name": "Swami Ramsukhdas",
          "detail": "അദ്ധ്യായം 13-ന് Swami Tejomayananda (മലയാളം: GitaZ)"
        },
        {
          "role": "ഇംഗ്ലീഷ് വ്യാഖ്യാനം",
          "name": "A.C. Bhaktivedanta Swami Prabhupada",
          "detail": "ബദൽ: Swami Sivananda"
        },
        {
          "role": "ഹിന്ദി വ്യാഖ്യാനം",
          "name": "Swami Chinmayananda",
          "detail": "ആഴത്തിലുള്ള അർത്ഥം വിഭാഗത്തിൽ ഉപയോഗിച്ചത്"
        }
      ]
    }
  },


  'zh-CN': {
    "appName": "GitaZ",
    "chapterLabel": "章",
    "verseLabel": "偈",
    "versesLabel": "偈颂",
    "verseSingular": "偈",
    "chShort": "第",
    "topBar": {
      "chapters": "章节",
      "browseChapters": "浏览章节",
      "decreaseFont": "缩小字号",
      "increaseFont": "放大字号",
      "smallerText": "小字",
      "largerText": "大字",
      "changeLanguage": "切换语言",
      "showAllChapters": "显示全部章节",
      "showSavedVerses": "查看收藏",
      "showingSaved": "已收藏",
      "saved": "收藏",
      "lightMode": "浅色模式",
      "darkMode": "深色模式",
      "switchToLight": "切换至浅色模式",
      "switchToDark": "切换至深色模式",
      "about": "关于"
    },
    "verse": {
      "listen": "朗读",
      "stop": "停止",
      "readAloud": "朗读",
      "stopReading": "停止朗读",
      "readVerseAloud": "朗读偈颂",
      "stopReadingVerse": "停止朗读偈颂",
      "previous": "上一偈",
      "next": "下一偈",
      "stageAria": "偈颂阅读器，点击左右两侧翻页。"
    },
    "dock": {
      "unpack": "解读",
      "saveVerse": "收藏偈颂",
      "removeSaved": "取消收藏",
      "saved": "收藏",
      "share": "复制 / 分享",
      "shareAria": "复制或分享偈颂",
      "copiedToast": "已复制偈颂",
      "copyFailedToast": "复制失败"
    },
    "emptySaved": {
      "title": "暂无收藏",
      "body": "点击心形图标收藏触动你的偈颂。",
      "backToChapter": "返回章节"
    },
    "insight": {
      "originalSanskrit": "梵文原文",
      "deeperMeaning": "深层含义",
      "modernTake": "现代视角",
      "close": "关闭",
      "readInsightAloud": "朗读解读",
      "stopReadingInsight": "停止朗读"
    },
    "chapters": {
      "kicker": "薄伽梵歌",
      "title": "章节",
      "close": "关闭",
      "searchPlaceholder": "跳转 2.47 或搜索偈颂…",
      "clearSearch": "清除搜索",
      "jumpTo": "跳转至",
      "resultsLabel": "匹配偈颂",
      "noResults": "未找到匹配的偈颂。"
    },
    "share": {
      "title": "分享偈颂",
      "close": "关闭",
      "formatLabel": "图片比例",
      "storyFormat": "快拍 (9:16)",
      "postFormat": "方图 (1:1)",
      "rendering": "生成中…",
      "copyText": "复制文本",
      "shareImage": "保存 / 分享图片",
      "saving": "准备中…",
      "savedImageToast": "卡片已保存",
      "sharedToast": "卡片已分享",
      "imageFailedToast": "无法生成图片"
    },
    "languages": {
      "kicker": "显示语言",
      "title": "选择语言",
      "close": "关闭",
      "availableNow": "当前可用",
      "comingSoon": "即将推出",
      "indianLanguages": "印度语言",
      "internationalLanguages": "国际语言",
      "soon": "即将"
    },
    "about": {
      "kicker": "薄伽梵歌",
      "title": "关于",
      "close": "关闭",
      "backToAbout": "返回",
      "lead": "《薄伽梵歌》讲述于俱卢之野两军之间，在犹豫、悲伤与抉择之际给予心灵安宁与力量。",
      "sub": "它不要求你逃离生活，而是教你以清明之心行动，放下对结果的执着。",
      "statChapters": "章节",
      "statVerses": "偈颂",
      "statSaved": "收藏",
      "myWebsite": "我的网站",
      "sendATip": "打赏支持",
      "footerPrivacy": "隐私",
      "footerCredits": "致谢",
      "footerGitHub": "GitHub"
    },
    "tip": {
      "kicker": "心怀感恩",
      "title": "打赏支持",
      "intro": "GitaZ 完全免费且无广告。如果这些智慧带给你平静，欢迎小额支持。",
      "payeeName": "收款人",
      "upiId": "UPI ID",
      "note": "备注",
      "copy": "复制",
      "copied": "已复制",
      "copyUpiAria": "复制 UPI ID",
      "upiCopiedToast": "已复制 UPI ID",
      "upiCopyFailToast": "复制失败",
      "openUpiApp": "打开 UPI 应用",
      "buyMeACoffee": "Buy Me a Coffee",
      "qrFallbackTop": "将 UPI 二维码放置于",
      "thanks": "衷心感谢你的支持。"
    },
    "privacy": {
      "kicker": "简洁且尊重",
      "title": "隐私",
      "intro": "GitaZ 是安静的阅读空间，不追踪你的注意力。",
      "items": [
        {
          "heading": "免费无广告",
          "body": "无广告、无弹窗、无订阅付费。"
        },
        {
          "heading": "无需登录",
          "body": "无需注册或提供个人信息即可阅读与收藏。"
        },
        {
          "heading": "无追踪分析",
          "body": "不运行任何第三方统计或追踪脚本。"
        },
        {
          "heading": "仅保存在本地",
          "body": "收藏、进度、语言与主题均保存在浏览器本地。"
        }
      ]
    },
    "credits": {
      "kicker": "开源致谢",
      "title": "致谢",
      "intro": "感谢所有让这些古老智慧免费共享的学者与译者。",
      "items": [
        {
          "role": "数据集",
          "name": "Vedic Scriptures Open Dataset",
          "detail": "vedicscriptures.github.io"
        },
        {
          "role": "英文翻译",
          "name": "Swami Gambirananda",
          "detail": "备选：Swami Adidevananda, Prabhupada, Swami Sivananda"
        },
        {
          "role": "印地语翻译",
          "name": "Swami Ramsukhdas",
          "detail": "第13章对齐：Swami Tejomayananda（中文：GitaZ）"
        },
        {
          "role": "英文注释",
          "name": "A.C. Bhaktivedanta Swami Prabhupada",
          "detail": "备选：Swami Sivananda"
        },
        {
          "role": "印地语注释",
          "name": "Swami Chinmayananda",
          "detail": "用于深层含义部分"
        }
      ]
    }
  },

  es: {
    "appName": "GitaZ",
    "chapterLabel": "Capítulo",
    "verseLabel": "verso",
    "versesLabel": "versos",
    "verseSingular": "verso",
    "chShort": "Cap.",
    "topBar": {
      "chapters": "Capítulos",
      "browseChapters": "Ver capítulos",
      "decreaseFont": "Reducir texto",
      "increaseFont": "Aumentar texto",
      "smallerText": "Texto menor",
      "largerText": "Texto mayor",
      "changeLanguage": "Cambiar idioma",
      "showAllChapters": "Ver capítulos",
      "showSavedVerses": "Ver guardados",
      "showingSaved": "Guardados",
      "saved": "Guardados",
      "lightMode": "Modo claro",
      "darkMode": "Modo oscuro",
      "switchToLight": "Cambiar a modo claro",
      "switchToDark": "Cambiar a modo oscuro",
      "about": "Acerca de"
    },
    "verse": {
      "listen": "Escuchar",
      "stop": "Detener",
      "readAloud": "Leer en voz alta",
      "stopReading": "Detener lectura",
      "readVerseAloud": "Escuchar verso",
      "stopReadingVerse": "Detener verso",
      "previous": "Verso anterior",
      "next": "Siguiente verso",
      "stageAria": "Lector de versos. Toca izquierda o derecha para navegar."
    },
    "dock": {
      "unpack": "Explorar",
      "saveVerse": "Guardar verso",
      "removeSaved": "Quitar de guardados",
      "saved": "Guardados",
      "share": "Copiar / Compartir",
      "shareAria": "Copiar o compartir verso",
      "copiedToast": "Verso copiado",
      "copyFailedToast": "No se pudo copiar"
    },
    "emptySaved": {
      "title": "Aún no hay versos guardados",
      "body": "Toca el corazón en cualquier verso para guardarlo aquí.",
      "backToChapter": "Volver al capítulo"
    },
    "insight": {
      "originalSanskrit": "Sánscrito original",
      "deeperMeaning": "Significado profundo",
      "modernTake": "Mirada actual",
      "close": "Cerrar",
      "readInsightAloud": "Escuchar reflexión",
      "stopReadingInsight": "Detener"
    },
    "chapters": {
      "kicker": "Bhagavad Gita",
      "title": "Capítulos",
      "close": "Cerrar",
      "searchPlaceholder": "Ir a 2.47 o buscar versos…",
      "clearSearch": "Limpiar búsqueda",
      "jumpTo": "Ir a",
      "resultsLabel": "Versos encontrados",
      "noResults": "No se encontraron versos."
    },
    "share": {
      "title": "Compartir verso",
      "close": "Cerrar",
      "formatLabel": "Formato de tarjeta",
      "storyFormat": "Historia (9:16)",
      "postFormat": "Post (1:1)",
      "rendering": "Creando tarjeta…",
      "copyText": "Copiar texto",
      "shareImage": "Guardar / Compartir imagen",
      "saving": "Preparando…",
      "savedImageToast": "Imagen guardada",
      "sharedToast": "Imagen compartida",
      "imageFailedToast": "No se pudo crear la imagen"
    },
    "languages": {
      "kicker": "Idioma",
      "title": "Elegir idioma",
      "close": "Cerrar",
      "availableNow": "Disponible ahora",
      "comingSoon": "Próximamente",
      "indianLanguages": "Idiomas de la India",
      "internationalLanguages": "Idiomas internacionales",
      "soon": "Pronto"
    },
    "about": {
      "kicker": "Srimad Bhagavad Gita",
      "title": "Acerca de",
      "close": "Cerrar",
      "backToAbout": "Volver",
      "lead": "Proclamada entre dos ejércitos en Kurukshetra, la Bhagavad Gita acompaña la mente en medio de la duda, el duelo y la elección.",
      "sub": "Sus versos eternos no piden huir de la vida, sino actuar con claridad y soltar el apego al resultado.",
      "statChapters": "Capítulos",
      "statVerses": "versos",
      "statSaved": "Guardados",
      "myWebsite": "Mi sitio web",
      "sendATip": "Dejar propina",
      "footerPrivacy": "Privacidad",
      "footerCredits": "Créditos",
      "footerGitHub": "GitHub"
    },
    "tip": {
      "kicker": "Con gratitud",
      "title": "Dejar propina",
      "intro": "GitaZ es totalmente gratis y sin anuncios. Tu apoyo ayuda a mantenerlo vivo.",
      "payeeName": "Beneficiario",
      "upiId": "UPI ID",
      "note": "Nota",
      "copy": "Copiar",
      "copied": "Copiado",
      "copyUpiAria": "Copiar UPI ID",
      "upiCopiedToast": "UPI ID copiado",
      "upiCopyFailToast": "No se pudo copiar",
      "openUpiApp": "Abrir app UPI",
      "buyMeACoffee": "Buy Me a Coffee",
      "qrFallbackTop": "Agrega tu imagen QR UPI en",
      "thanks": "Gracias de corazón por tu apoyo."
    },
    "privacy": {
      "kicker": "Simple y respetuoso",
      "title": "Privacidad",
      "intro": "GitaZ es un espacio tranquilo de lectura, sin rastrear tu atención.",
      "items": [
        {
          "heading": "Gratis y sin anuncios",
          "body": "Sin publicidad, ventanas emergentes ni suscripciones."
        },
        {
          "heading": "Sin cuentas",
          "body": "Lee, guarda y escucha sin registrarte."
        },
        {
          "heading": "Sin rastreo",
          "body": "No se ejecutan analíticas ni scripts de seguimiento."
        },
        {
          "heading": "Local en tu dispositivo",
          "body": "Tus versos guardados y preferencias permanecen en tu navegador."
        }
      ]
    },
    "credits": {
      "kicker": "Fuentes abiertas",
      "title": "Créditos",
      "intro": "Gratitud a los eruditos y traductores que hicieron accesibles estos versos.",
      "items": [
        {
          "role": "Dataset",
          "name": "Vedic Scriptures Open Dataset",
          "detail": "vedicscriptures.github.io"
        },
        {
          "role": "Traducción inglesa",
          "name": "Swami Gambirananda",
          "detail": "Alternativas: Adidevananda, Prabhupada, Sivananda"
        },
        {
          "role": "Traducción hindi",
          "name": "Swami Ramsukhdas",
          "detail": "Swami Tejomayananda para cap. 13 (Español: GitaZ)"
        },
        {
          "role": "Comentario inglés",
          "name": "A.C. Bhaktivedanta Swami Prabhupada",
          "detail": "Alternativa: Swami Sivananda"
        },
        {
          "role": "Comentario hindi",
          "name": "Swami Chinmayananda",
          "detail": "Usado en Significado profundo"
        }
      ]
    }
  },

  de: {
    "appName": "GitaZ",
    "chapterLabel": "Kapitel",
    "verseLabel": "Vers",
    "versesLabel": "Verse",
    "verseSingular": "Vers",
    "chShort": "Kap.",
    "topBar": {
      "chapters": "Kapitel",
      "browseChapters": "Kapitel ansehen",
      "decreaseFont": "Text verkleinern",
      "increaseFont": "Text vergrößern",
      "smallerText": "Kleiner",
      "largerText": "Größer",
      "changeLanguage": "Sprache ändern",
      "showAllChapters": "Alle Kapitel",
      "showSavedVerses": "Gespeicherte zeigen",
      "showingSaved": "Gespeichert",
      "saved": "Gespeichert",
      "lightMode": "Heller Modus",
      "darkMode": "Dunkler Modus",
      "switchToLight": "Zum hellen Modus wechseln",
      "switchToDark": "Zum dunklen Modus wechseln",
      "about": "Über"
    },
    "verse": {
      "listen": "Anhören",
      "stop": "Stopp",
      "readAloud": "Vorlesen",
      "stopReading": "Stoppen",
      "readVerseAloud": "Vers vorlesen",
      "stopReadingVerse": "Vorlesen stoppen",
      "previous": "Vorheriger Vers",
      "next": "Nächster Vers",
      "stageAria": "Versleser. Links oder rechts tippen zum Navigieren."
    },
    "dock": {
      "unpack": "Vertiefen",
      "saveVerse": "Vers speichern",
      "removeSaved": "Entfernen",
      "saved": "Gespeichert",
      "share": "Kopieren / Teilen",
      "shareAria": "Vers kopieren oder teilen",
      "copiedToast": "Vers kopiert",
      "copyFailedToast": "Kopieren fehlgeschlagen"
    },
    "emptySaved": {
      "title": "Noch keine Verse gespeichert",
      "body": "Tippe auf das Herz, um einen Vers hier zu behalten.",
      "backToChapter": "Zurück zum Kapitel"
    },
    "insight": {
      "originalSanskrit": "Original Sanskrit",
      "deeperMeaning": "Tiefere Bedeutung",
      "modernTake": "Moderne Sicht",
      "close": "Schließen",
      "readInsightAloud": "Erklärung anhören",
      "stopReadingInsight": "Stopp"
    },
    "chapters": {
      "kicker": "Bhagavad Gita",
      "title": "Kapitel",
      "close": "Schließen",
      "searchPlaceholder": "Zu 2.47 springen oder suchen…",
      "clearSearch": "Suche löschen",
      "jumpTo": "Springe zu",
      "resultsLabel": "Treffer",
      "noResults": "Keine passenden Verse gefunden."
    },
    "share": {
      "title": "Vers teilen",
      "close": "Schließen",
      "formatLabel": "Kartenformat",
      "storyFormat": "Story (9:16)",
      "postFormat": "Post (1:1)",
      "rendering": "Erstelle Karte…",
      "copyText": "Text kopieren",
      "shareImage": "Bild speichern / teilen",
      "saving": "Vorbereitung…",
      "savedImageToast": "Bild gespeichert",
      "sharedToast": "Bild geteilt",
      "imageFailedToast": "Bild konnte nicht erstellt werden"
    },
    "languages": {
      "kicker": "Sprache",
      "title": "Sprache wählen",
      "close": "Schließen",
      "availableNow": "Jetzt verfügbar",
      "comingSoon": "Bald verfügbar",
      "indianLanguages": "Indische Sprachen",
      "internationalLanguages": "Internationale Sprachen",
      "soon": "Bald"
    },
    "about": {
      "kicker": "Srimad Bhagavad Gita",
      "title": "Über",
      "close": "Schließen",
      "backToAbout": "Zurück",
      "lead": "Gesprochen zwischen zwei Heeren bei Kurukshetra, begegnet die Bhagavad Gita dem Geist inmitten von Zweifel und Entscheidung.",
      "sub": "Ihre zeitlosen Verse lehren, klar zu handeln und die Bindung an Ergebnisse loszulassen.",
      "statChapters": "Kapitel",
      "statVerses": "Verse",
      "statSaved": "Gespeichert",
      "myWebsite": "Meine Website",
      "sendATip": "Trinkgeld geben",
      "footerPrivacy": "Datenschutz",
      "footerCredits": "Quellen",
      "footerGitHub": "GitHub"
    },
    "tip": {
      "kicker": "Mit Dankbarkeit",
      "title": "Trinkgeld geben",
      "intro": "GitaZ ist völlig kostenlos und werbefrei. Jede kleine Unterstützung hilft, es lebendig zu halten.",
      "payeeName": "Empfänger",
      "upiId": "UPI ID",
      "note": "Hinweis",
      "copy": "Kopieren",
      "copied": "Kopiert",
      "copyUpiAria": "UPI-ID kopieren",
      "upiCopiedToast": "UPI-ID kopiert",
      "upiCopyFailToast": "Kopieren fehlgeschlagen",
      "openUpiApp": "UPI-App öffnen",
      "buyMeACoffee": "Buy Me a Coffee",
      "qrFallbackTop": "Lege dein UPI-QR-Bild ab unter",
      "thanks": "Herzlichen Dank für deine Unterstützung."
    },
    "privacy": {
      "kicker": "Einfach & respektvoll",
      "title": "Datenschutz",
      "intro": "GitaZ ist ein ruhiger Leseort — ohne deine Aufmerksamkeit zu tracken.",
      "items": [
        {
          "heading": "Kostenlos & werbefrei",
          "body": "Keine Werbung, Popups oder Abos."
        },
        {
          "heading": "Kein Konto nötig",
          "body": "Ohne Anmeldung lesen, speichern und hören."
        },
        {
          "heading": "Kein Tracking",
          "body": "Keine Analyse- oder Tracking-Skripte."
        },
        {
          "heading": "Lokal auf deinem Gerät",
          "body": "Gespeicherte Verse und Einstellungen bleiben in deinem Browser."
        }
      ]
    },
    "credits": {
      "kicker": "Offene Quellen",
      "title": "Quellen",
      "intro": "Dank an alle Gelehrten und Übersetzer, die diese Verse zugänglich machen.",
      "items": [
        {
          "role": "Datensatz",
          "name": "Vedic Scriptures Open Dataset",
          "detail": "vedicscriptures.github.io"
        },
        {
          "role": "Englische Übersetzung",
          "name": "Swami Gambirananda",
          "detail": "Alternativen: Adidevananda, Prabhupada, Sivananda"
        },
        {
          "role": "Hindi-Übersetzung",
          "name": "Swami Ramsukhdas",
          "detail": "Swami Tejomayananda für Kap. 13 (Deutsch: GitaZ)"
        },
        {
          "role": "Englischer Kommentar",
          "name": "A.C. Bhaktivedanta Swami Prabhupada",
          "detail": "Alternative: Swami Sivananda"
        },
        {
          "role": "Hindi-Kommentar",
          "name": "Swami Chinmayananda",
          "detail": "Im Bereich Tiefere Bedeutung genutzt"
        }
      ]
    }
  },

  ja: {
    "appName": "GitaZ",
    "chapterLabel": "章",
    "verseLabel": "節",
    "versesLabel": "節",
    "verseSingular": "節",
    "chShort": "第",
    "topBar": {
      "chapters": "章",
      "browseChapters": "章を見る",
      "decreaseFont": "文字を小さく",
      "increaseFont": "文字を大きく",
      "smallerText": "小",
      "largerText": "大",
      "changeLanguage": "言語を変更",
      "showAllChapters": "すべての章",
      "showSavedVerses": "保存済み",
      "showingSaved": "保存済み",
      "saved": "保存",
      "lightMode": "ライト",
      "darkMode": "ダーク",
      "switchToLight": "ライトモードに切替",
      "switchToDark": "ダークモードに切替",
      "about": "概要"
    },
    "verse": {
      "listen": "聴く",
      "stop": "停止",
      "readAloud": "読み上げ",
      "stopReading": "停止",
      "readVerseAloud": "節を聴く",
      "stopReadingVerse": "停止",
      "previous": "前へ",
      "next": "次へ",
      "stageAria": "リーダー画面。左右をタップして移動できます。"
    },
    "dock": {
      "unpack": "解説",
      "saveVerse": "保存",
      "removeSaved": "保存解除",
      "saved": "保存",
      "share": "コピー / 共有",
      "shareAria": "コピーまたは共有",
      "copiedToast": "コピーしました",
      "copyFailedToast": "コピーに失敗しました"
    },
    "emptySaved": {
      "title": "保存された節はありません",
      "body": "心に響いた節をハートでここに保存できます。",
      "backToChapter": "章へ戻る"
    },
    "insight": {
      "originalSanskrit": "サンスクリット原文",
      "deeperMeaning": "深い意味",
      "modernTake": "現代の視点",
      "close": "閉じる",
      "readInsightAloud": "解説を聴く",
      "stopReadingInsight": "停止"
    },
    "chapters": {
      "kicker": "バガヴァッド・ギーター",
      "title": "章",
      "close": "閉じる",
      "searchPlaceholder": "2.47 へ移動または検索…",
      "clearSearch": "クリア",
      "jumpTo": "移動",
      "resultsLabel": "一致する節",
      "noResults": "一致する節がありません。"
    },
    "share": {
      "title": "節を共有",
      "close": "閉じる",
      "formatLabel": "比率",
      "storyFormat": "ストーリー (9:16)",
      "postFormat": "投稿 (1:1)",
      "rendering": "作成中…",
      "copyText": "テキストをコピー",
      "shareImage": "画像を保存 / 共有",
      "saving": "準備中…",
      "savedImageToast": "画像を保存しました",
      "sharedToast": "画像を共有しました",
      "imageFailedToast": "画像を作成できませんでした"
    },
    "languages": {
      "kicker": "表示言語",
      "title": "言語を選択",
      "close": "閉じる",
      "availableNow": "利用可能",
      "comingSoon": "近日公開",
      "indianLanguages": "インドの言語",
      "internationalLanguages": "国際言語",
      "soon": "近日"
    },
    "about": {
      "kicker": "バガヴァッド・ギーター",
      "title": "概要",
      "close": "閉じる",
      "backToAbout": "戻る",
      "lead": "クルクシェートラの戦場で語られたバガヴァッド・ギーターは、迷いや悲しみの中にいる心に静けさをもたらします。",
      "sub": "人生から逃げるのではなく、明晰に行動し、結果への執着を手放す道を説きます。",
      "statChapters": "章",
      "statVerses": "節",
      "statSaved": "保存",
      "myWebsite": "ウェブサイト",
      "sendATip": "応援する",
      "footerPrivacy": "プライバシー",
      "footerCredits": "クレジット",
      "footerGitHub": "GitHub"
    },
    "tip": {
      "kicker": "感謝を込めて",
      "title": "応援する",
      "intro": "GitaZは完全無料・広告なしです。ご支援がこのアプリを続ける力になります。",
      "payeeName": "受取人",
      "upiId": "UPI ID",
      "note": "メモ",
      "copy": "コピー",
      "copied": "完了",
      "copyUpiAria": "UPI IDをコピー",
      "upiCopiedToast": "UPI IDをコピーしました",
      "upiCopyFailToast": "コピーに失敗しました",
      "openUpiApp": "UPIアプリを開く",
      "buyMeACoffee": "Buy Me a Coffee",
      "qrFallbackTop": "UPI QR画像を配置:",
      "thanks": "温かいご支援ありがとうございます。"
    },
    "privacy": {
      "kicker": "シンプル＆安心",
      "title": "プライバシー",
      "intro": "GitaZは静かな読書空間であり、追跡は行いません。",
      "items": [
        {
          "heading": "無料・広告なし",
          "body": "広告、ポップアップ、課金はありません。"
        },
        {
          "heading": "アカウント不要",
          "body": "ログインなしで閲覧・保存・音声再生できます。"
        },
        {
          "heading": "トラッキングなし",
          "body": "解析や追跡スクリプトは一切使用していません。"
        },
        {
          "heading": "端末内に保存",
          "body": "保存データや設定はブラウザ内にのみ保存されます。"
        }
      ]
    },
    "credits": {
      "kicker": "オープンソース",
      "title": "クレジット",
      "intro": "これらの教えを公開してくださった学者と翻訳者に感謝します。",
      "items": [
        {
          "role": "データセット",
          "name": "Vedic Scriptures Open Dataset",
          "detail": "vedicscriptures.github.io"
        },
        {
          "role": "英語翻訳",
          "name": "Swami Gambirananda",
          "detail": "予備: Adidevananda, Prabhupada, Sivananda"
        },
        {
          "role": "ヒンディー語翻訳",
          "name": "Swami Ramsukhdas",
          "detail": "第13章: Swami Tejomayananda（日本語: GitaZ）"
        },
        {
          "role": "英語解説",
          "name": "A.C. Bhaktivedanta Swami Prabhupada",
          "detail": "予備: Swami Sivananda"
        },
        {
          "role": "ヒンディー語解説",
          "name": "Swami Chinmayananda",
          "detail": "深い意味セクションで使用"
        }
      ]
    }
  },

  fr: {
    "appName": "GitaZ",
    "chapterLabel": "Chapitre",
    "verseLabel": "verset",
    "versesLabel": "versets",
    "verseSingular": "verset",
    "chShort": "Ch.",
    "topBar": {
      "chapters": "Chapitres",
      "browseChapters": "Parcourir",
      "decreaseFont": "Réduire le texte",
      "increaseFont": "Agrandir le texte",
      "smallerText": "Plus petit",
      "largerText": "Plus grand",
      "changeLanguage": "Changer de langue",
      "showAllChapters": "Tous les chapitres",
      "showSavedVerses": "Favoris",
      "showingSaved": "Favoris",
      "saved": "Favoris",
      "lightMode": "Mode clair",
      "darkMode": "Mode sombre",
      "switchToLight": "Passer au mode clair",
      "switchToDark": "Passer au mode sombre",
      "about": "À propos"
    },
    "verse": {
      "listen": "Écouter",
      "stop": "Stop",
      "readAloud": "Lire à voix haute",
      "stopReading": "Arrêter",
      "readVerseAloud": "Écouter le verset",
      "stopReadingVerse": "Arrêter la lecture",
      "previous": "Verset précédent",
      "next": "Verset suivant",
      "stageAria": "Lecteur de versets. Touchez à gauche ou à droite pour naviguer."
    },
    "dock": {
      "unpack": "Approfondir",
      "saveVerse": "Enregistrer",
      "removeSaved": "Retirer",
      "saved": "Favoris",
      "share": "Copier / Partager",
      "shareAria": "Copier ou partager",
      "copiedToast": "Verset copié",
      "copyFailedToast": "Échec de copie"
    },
    "emptySaved": {
      "title": "Aucun verset enregistré",
      "body": "Touchez le cœur sur un verset pour le garder ici.",
      "backToChapter": "Retour au chapitre"
    },
    "insight": {
      "originalSanskrit": "Sanskrit original",
      "deeperMeaning": "Sens profond",
      "modernTake": "Regard moderne",
      "close": "Fermer",
      "readInsightAloud": "Écouter",
      "stopReadingInsight": "Arrêter"
    },
    "chapters": {
      "kicker": "Bhagavad Gita",
      "title": "Chapitres",
      "close": "Fermer",
      "searchPlaceholder": "Aller à 2.47 ou rechercher…",
      "clearSearch": "Effacer",
      "jumpTo": "Aller à",
      "resultsLabel": "Résultats",
      "noResults": "Aucun verset trouvé."
    },
    "share": {
      "title": "Partager le verset",
      "close": "Fermer",
      "formatLabel": "Format de la carte",
      "storyFormat": "Story (9:16)",
      "postFormat": "Post (1:1)",
      "rendering": "Création…",
      "copyText": "Copier le texte",
      "shareImage": "Enregistrer / Partager l’image",
      "saving": "Préparation…",
      "savedImageToast": "Image enregistrée",
      "sharedToast": "Image partagée",
      "imageFailedToast": "Échec de création"
    },
    "languages": {
      "kicker": "Langue",
      "title": "Choisir une langue",
      "close": "Fermer",
      "availableNow": "Disponible",
      "comingSoon": "Bientôt disponible",
      "indianLanguages": "Langues indiennes",
      "internationalLanguages": "Langues internationales",
      "soon": "Bientôt"
    },
    "about": {
      "kicker": "Srimad Bhagavad Gita",
      "title": "À propos",
      "close": "Fermer",
      "backToAbout": "Retour",
      "lead": "Révélée entre deux armées à Kurukshetra, la Bhagavad Gita éclaire l’esprit face au doute et aux choix difficiles.",
      "sub": "Ses versets intemporels invitent à agir avec clarté et à lâcher prise sur le fruit des actes.",
      "statChapters": "Chapitres",
      "statVerses": "versets",
      "statSaved": "Favoris",
      "myWebsite": "Mon site",
      "sendATip": "Soutenir",
      "footerPrivacy": "Confidentialité",
      "footerCredits": "Crédits",
      "footerGitHub": "GitHub"
    },
    "tip": {
      "kicker": "Avec gratitude",
      "title": "Soutenir",
      "intro": "GitaZ est entièrement gratuit et sans pub. Votre soutien aide à le faire vivre.",
      "payeeName": "Bénéficiaire",
      "upiId": "UPI ID",
      "note": "Note",
      "copy": "Copier",
      "copied": "Copié",
      "copyUpiAria": "Copier l’ID UPI",
      "upiCopiedToast": "ID UPI copié",
      "upiCopyFailToast": "Échec de copie",
      "openUpiApp": "Ouvrir l’app UPI",
      "buyMeACoffee": "Buy Me a Coffee",
      "qrFallbackTop": "Placez votre image QR UPI dans",
      "thanks": "Merci sincèrement pour votre soutien."
    },
    "privacy": {
      "kicker": "Simple & respectueux",
      "title": "Confidentialité",
      "intro": "GitaZ est un espace calme de lecture — sans aucun pistage.",
      "items": [
        {
          "heading": "Gratuit & sans pub",
          "body": "Sans publicité, pop-up ni abonnement."
        },
        {
          "heading": "Sans compte",
          "body": "Lisez, enregistrez et écoutez sans inscription."
        },
        {
          "heading": "Sans pistage",
          "body": "Aucun script d’analyse ni de suivi."
        },
        {
          "heading": "Local sur votre appareil",
          "body": "Vos favoris et réglages restent dans votre navigateur."
        }
      ]
    },
    "credits": {
      "kicker": "Sources ouvertes",
      "title": "Crédits",
      "intro": "Merci aux érudits et traducteurs qui ont rendu ces versets accessibles.",
      "items": [
        {
          "role": "Jeu de données",
          "name": "Vedic Scriptures Open Dataset",
          "detail": "vedicscriptures.github.io"
        },
        {
          "role": "Traduction anglaise",
          "name": "Swami Gambirananda",
          "detail": "Secours : Adidevananda, Prabhupada, Sivananda"
        },
        {
          "role": "Traduction hindi",
          "name": "Swami Ramsukhdas",
          "detail": "Swami Tejomayananda ch. 13 (Français : GitaZ)"
        },
        {
          "role": "Commentaire anglais",
          "name": "A.C. Bhaktivedanta Swami Prabhupada",
          "detail": "Secours : Swami Sivananda"
        },
        {
          "role": "Commentaire hindi",
          "name": "Swami Chinmayananda",
          "detail": "Utilisé pour Sens profond"
        }
      ]
    }
  },

  'pt-BR': {
    "appName": "GitaZ",
    "chapterLabel": "Capítulo",
    "verseLabel": "verso",
    "versesLabel": "versos",
    "verseSingular": "verso",
    "chShort": "Cap.",
    "topBar": {
      "chapters": "Capítulos",
      "browseChapters": "Ver capítulos",
      "decreaseFont": "Diminuir texto",
      "increaseFont": "Aumentar texto",
      "smallerText": "Menor",
      "largerText": "Maior",
      "changeLanguage": "Mudar idioma",
      "showAllChapters": "Todos os capítulos",
      "showSavedVerses": "Ver salvos",
      "showingSaved": "Salvos",
      "saved": "Salvos",
      "lightMode": "Modo claro",
      "darkMode": "Modo escuro",
      "switchToLight": "Mudar para modo claro",
      "switchToDark": "Mudar para modo escuro",
      "about": "Sobre"
    },
    "verse": {
      "listen": "Ouvir",
      "stop": "Parar",
      "readAloud": "Ler em voz alta",
      "stopReading": "Parar leitura",
      "readVerseAloud": "Ouvir verso",
      "stopReadingVerse": "Parar verso",
      "previous": "Verso anterior",
      "next": "Próximo verso",
      "stageAria": "Leitor de versos. Toque à esquerda ou à direita para navegar."
    },
    "dock": {
      "unpack": "Entender",
      "saveVerse": "Salvar verso",
      "removeSaved": "Remover",
      "saved": "Salvos",
      "share": "Copiar / Compartilhar",
      "shareAria": "Copiar ou compartilhar verso",
      "copiedToast": "Verso copiado",
      "copyFailedToast": "Erro ao copiar"
    },
    "emptySaved": {
      "title": "Nenhum verso salvo ainda",
      "body": "Toque no coração em qualquer verso para guardá-lo aqui.",
      "backToChapter": "Voltar ao capítulo"
    },
    "insight": {
      "originalSanskrit": "Sânscrito original",
      "deeperMeaning": "Sentido profundo",
      "modernTake": "Visão moderna",
      "close": "Fechar",
      "readInsightAloud": "Ouvir",
      "stopReadingInsight": "Parar"
    },
    "chapters": {
      "kicker": "Bhagavad Gita",
      "title": "Capítulos",
      "close": "Fechar",
      "searchPlaceholder": "Ir para 2.47 ou buscar versos…",
      "clearSearch": "Limpar",
      "jumpTo": "Ir para",
      "resultsLabel": "Versos encontrados",
      "noResults": "Nenhum verso encontrado."
    },
    "share": {
      "title": "Compartilhar verso",
      "close": "Fechar",
      "formatLabel": "Proporção",
      "storyFormat": "Story (9:16)",
      "postFormat": "Post (1:1)",
      "rendering": "Criando cartão…",
      "copyText": "Copiar texto",
      "shareImage": "Salvar / Compartilhar imagem",
      "saving": "Preparando…",
      "savedImageToast": "Imagem salva",
      "sharedToast": "Imagem compartilhada",
      "imageFailedToast": "Erro ao criar imagem"
    },
    "languages": {
      "kicker": "Idioma",
      "title": "Escolher idioma",
      "close": "Fechar",
      "availableNow": "Disponível",
      "comingSoon": "Em breve",
      "indianLanguages": "Idiomas indianos",
      "internationalLanguages": "Idiomas internacionais",
      "soon": "Em breve"
    },
    "about": {
      "kicker": "Srimad Bhagavad Gita",
      "title": "Sobre",
      "close": "Fechar",
      "backToAbout": "Voltar",
      "lead": "Proclamada entre dois exércitos em Kurukshetra, a Bhagavad Gita acolhe a mente na dúvida, na dor e na escolha.",
      "sub": "Seus versos eternos ensinam a agir com clareza e soltar o apego aos resultados.",
      "statChapters": "Capítulos",
      "statVerses": "versos",
      "statSaved": "Salvos",
      "myWebsite": "Meu site",
      "sendATip": "Apoiar",
      "footerPrivacy": "Privacidade",
      "footerCredits": "Créditos",
      "footerGitHub": "GitHub"
    },
    "tip": {
      "kicker": "Com gratidão",
      "title": "Apoiar",
      "intro": "O GitaZ é totalmente gratuito e sem anúncios. Seu apoio ajuda a mantê-lo vivo.",
      "payeeName": "Beneficiário",
      "upiId": "UPI ID",
      "note": "Nota",
      "copy": "Copiar",
      "copied": "Copiado",
      "copyUpiAria": "Copiar UPI ID",
      "upiCopiedToast": "UPI ID copiado",
      "upiCopyFailToast": "Erro ao copiar",
      "openUpiApp": "Abrir app UPI",
      "buyMeACoffee": "Buy Me a Coffee",
      "qrFallbackTop": "Adicione seu QR UPI em",
      "thanks": "Muito obrigado pelo seu apoio."
    },
    "privacy": {
      "kicker": "Simples e respeitoso",
      "title": "Privacidade",
      "intro": "O GitaZ é um espaço tranquilo de leitura — sem rastrear você.",
      "items": [
        {
          "heading": "Gratuito e sem anúncios",
          "body": "Sem propagandas, pop-ups ou assinaturas."
        },
        {
          "heading": "Sem conta",
          "body": "Leia, salve e ouça sem fazer login."
        },
        {
          "heading": "Sem rastreamento",
          "body": "Nenhum script de análise ou rastreamento."
        },
        {
          "heading": "Local no seu dispositivo",
          "body": "Seus dados ficam apenas no seu navegador."
        }
      ]
    },
    "credits": {
      "kicker": "Fontes abertas",
      "title": "Créditos",
      "intro": "Gratidão aos estudiosos e tradutores que tornaram estes versos acessíveis.",
      "items": [
        {
          "role": "Dataset",
          "name": "Vedic Scriptures Open Dataset",
          "detail": "vedicscriptures.github.io"
        },
        {
          "role": "Tradução inglesa",
          "name": "Swami Gambirananda",
          "detail": "Alternativas: Adidevananda, Prabhupada, Sivananda"
        },
        {
          "role": "Tradução hindi",
          "name": "Swami Ramsukhdas",
          "detail": "Swami Tejomayananda cap. 13 (Português: GitaZ)"
        },
        {
          "role": "Comentário inglês",
          "name": "A.C. Bhaktivedanta Swami Prabhupada",
          "detail": "Alternativa: Swami Sivananda"
        },
        {
          "role": "Comentário hindi",
          "name": "Swami Chinmayananda",
          "detail": "Usado em Sentido profundo"
        }
      ]
    }
  },


  ko: {
    "appName": "GitaZ",
    "chapterLabel": "장",
    "verseLabel": "절",
    "versesLabel": "구절",
    "verseSingular": "절",
    "chShort": "제",
    "topBar": {
      "chapters": "장",
      "browseChapters": "장 보기",
      "decreaseFont": "글자 작게",
      "increaseFont": "글자 크게",
      "smallerText": "작게",
      "largerText": "크게",
      "changeLanguage": "언어 변경",
      "showAllChapters": "전체 장",
      "showSavedVerses": "저장됨 보기",
      "showingSaved": "저장됨",
      "saved": "저장됨",
      "lightMode": "라이트",
      "darkMode": "다크",
      "switchToLight": "라이트 모드로 전환",
      "switchToDark": "다크 모드로 전환",
      "about": "정보"
    },
    "verse": {
      "listen": "듣기",
      "stop": "정지",
      "readAloud": "읽어주기",
      "stopReading": "정지",
      "readVerseAloud": "구절 듣기",
      "stopReadingVerse": "정지",
      "previous": "이전 구절",
      "next": "다음 구절",
      "stageAria": "구절 리더. 좌우를 탭하여 이동하세요."
    },
    "dock": {
      "unpack": "해설",
      "saveVerse": "구절 저장",
      "removeSaved": "저장 해제",
      "saved": "저장됨",
      "share": "복사 / 공유",
      "shareAria": "복사 또는 공유",
      "copiedToast": "복사되었습니다",
      "copyFailedToast": "복사 실패"
    },
    "emptySaved": {
      "title": "저장된 구절이 없습니다",
      "body": "마음에 닿는 구절을 하트로 저장해 보세요.",
      "backToChapter": "장으로 돌아가기"
    },
    "insight": {
      "originalSanskrit": "산스크리트 원문",
      "deeperMeaning": "깊은 의미",
      "modernTake": "현대적 해석",
      "close": "닫기",
      "readInsightAloud": "해설 듣기",
      "stopReadingInsight": "정지"
    },
    "chapters": {
      "kicker": "바가바드 기타",
      "title": "장",
      "close": "닫기",
      "searchPlaceholder": "2.47 이동 또는 검색…",
      "clearSearch": "지우기",
      "jumpTo": "이동",
      "resultsLabel": "일치하는 구절",
      "noResults": "일치하는 구절이 없습니다."
    },
    "share": {
      "title": "구절 공유",
      "close": "닫기",
      "formatLabel": "이미지 비율",
      "storyFormat": "스토리 (9:16)",
      "postFormat": "포스트 (1:1)",
      "rendering": "생성 중…",
      "copyText": "텍스트 복사",
      "shareImage": "이미지 저장 / 공유",
      "saving": "준비 중…",
      "savedImageToast": "저장되었습니다",
      "sharedToast": "공유되었습니다",
      "imageFailedToast": "이미지 생성 실패"
    },
    "languages": {
      "kicker": "표시 언어",
      "title": "언어 선택",
      "close": "닫기",
      "availableNow": "사용 가능",
      "comingSoon": "출시 예정",
      "indianLanguages": "인도 언어",
      "internationalLanguages": "국제 언어",
      "soon": "예정"
    },
    "about": {
      "kicker": "바가바드 기타",
      "title": "정보",
      "close": "닫기",
      "backToAbout": "뒤로",
      "lead": "쿠룩셰트라 전쟁터에서 전해진 바가바드 기타는 의심과 슬픔 속에서도 마음의 평정을 찾게 해줍니다.",
      "sub": "삶을 피하지 않고 명료하게 행동하며 결과에 대한 집착을 내려놓는 지혜를 담고 있습니다.",
      "statChapters": "장",
      "statVerses": "구절",
      "statSaved": "저장됨",
      "myWebsite": "웹사이트",
      "sendATip": "후원하기",
      "footerPrivacy": "개인정보",
      "footerCredits": "크레딧",
      "footerGitHub": "GitHub"
    },
    "tip": {
      "kicker": "감사를 담아",
      "title": "후원하기",
      "intro": "GitaZ는 완전 무료이며 광고가 없습니다. 작은 후원이 지속에 힘이 됩니다.",
      "payeeName": "수취인",
      "upiId": "UPI ID",
      "note": "메모",
      "copy": "복사",
      "copied": "복사됨",
      "copyUpiAria": "UPI ID 복사",
      "upiCopiedToast": "UPI ID 복사됨",
      "upiCopyFailToast": "복사 실패",
      "openUpiApp": "UPI 앱 열기",
      "buyMeACoffee": "Buy Me a Coffee",
      "qrFallbackTop": "UPI QR 이미지 위치:",
      "thanks": "따뜻한 후원에 진심으로 감사드립니다."
    },
    "privacy": {
      "kicker": "간단하고 안전함",
      "title": "개인정보",
      "intro": "GitaZ는 조용한 읽기 공간이며 추적하지 않습니다.",
      "items": [
        {
          "heading": "무료 및 광고 없음",
          "body": "광고, 팝업, 구독 결제가 없습니다."
        },
        {
          "heading": "계정 불필요",
          "body": "로그인 없이 읽고 저장하고 들을 수 있습니다."
        },
        {
          "heading": "추적 없음",
          "body": "분석 도구나 추적 스크립트를 사용하지 않습니다."
        },
        {
          "heading": "기기 내 저장",
          "body": "저장된 구절과 설정은 브라우저에만 보관됩니다."
        }
      ]
    },
    "credits": {
      "kicker": "오픈 소스",
      "title": "크레딧",
      "intro": "이 지혜를 공개해 주신 학자와 번역가분들께 감사드립니다.",
      "items": [
        {
          "role": "데이터셋",
          "name": "Vedic Scriptures Open Dataset",
          "detail": "vedicscriptures.github.io"
        },
        {
          "role": "영어 번역",
          "name": "Swami Gambirananda",
          "detail": "보조: Adidevananda, Prabhupada, Sivananda"
        },
        {
          "role": "힌디어 번역",
          "name": "Swami Ramsukhdas",
          "detail": "13장: Swami Tejomayananda (한국어: GitaZ)"
        },
        {
          "role": "영어 해설",
          "name": "A.C. Bhaktivedanta Swami Prabhupada",
          "detail": "보조: Swami Sivananda"
        },
        {
          "role": "힌디어 해설",
          "name": "Swami Chinmayananda",
          "detail": "깊은 의미 섹션에 사용"
        }
      ]
    }
  },

  ru: {
    "appName": "GitaZ",
    "chapterLabel": "Глава",
    "verseLabel": "стих",
    "versesLabel": "стихов",
    "verseSingular": "стих",
    "chShort": "Гл.",
    "topBar": {
      "chapters": "Главы",
      "browseChapters": "Обзор глав",
      "decreaseFont": "Уменьшить текст",
      "increaseFont": "Увеличить текст",
      "smallerText": "Меньше",
      "largerText": "Больше",
      "changeLanguage": "Сменить язык",
      "showAllChapters": "Все главы",
      "showSavedVerses": "Сохранённые",
      "showingSaved": "Сохранённые",
      "saved": "Сохранённые",
      "lightMode": "Светлая",
      "darkMode": "Тёмная",
      "switchToLight": "Включить светлую тему",
      "switchToDark": "Включить тёмную тему",
      "about": "О приложении"
    },
    "verse": {
      "listen": "Слушать",
      "stop": "Стоп",
      "readAloud": "Читать вслух",
      "stopReading": "Остановить",
      "readVerseAloud": "Слушать стих",
      "stopReadingVerse": "Остановить чтение",
      "previous": "Предыдущий стих",
      "next": "Следующий стих",
      "stageAria": "Читалка стихов. Нажмите слева или справа для перехода."
    },
    "dock": {
      "unpack": "Смысл",
      "saveVerse": "Сохранить",
      "removeSaved": "Убрать",
      "saved": "Сохранённые",
      "share": "Копировать / Поделиться",
      "shareAria": "Копировать или поделиться",
      "copiedToast": "Стих скопирован",
      "copyFailedToast": "Не удалось скопировать"
    },
    "emptySaved": {
      "title": "Нет сохранённых стихов",
      "body": "Нажмите на сердце, чтобы сохранить понравившийся стих.",
      "backToChapter": "К главе"
    },
    "insight": {
      "originalSanskrit": "Оригинал (санскрит)",
      "deeperMeaning": "Глубокий смысл",
      "modernTake": "Современный взгляд",
      "close": "Закрыть",
      "readInsightAloud": "Слушать",
      "stopReadingInsight": "Стоп"
    },
    "chapters": {
      "kicker": "Бхагавад-гита",
      "title": "Главы",
      "close": "Закрыть",
      "searchPlaceholder": "Перейти к 2.47 или поиск…",
      "clearSearch": "Очистить",
      "jumpTo": "Перейти к",
      "resultsLabel": "Найденные стихи",
      "noResults": "Ничего не найдено."
    },
    "share": {
      "title": "Поделиться стихом",
      "close": "Закрыть",
      "formatLabel": "Формат карточки",
      "storyFormat": "Сторис (9:16)",
      "postFormat": "Пост (1:1)",
      "rendering": "Создание…",
      "copyText": "Копировать текст",
      "shareImage": "Сохранить / Поделиться",
      "saving": "Подготовка…",
      "savedImageToast": "Изображение сохранено",
      "sharedToast": "Отправлено",
      "imageFailedToast": "Не удалось создать изображение"
    },
    "languages": {
      "kicker": "Язык",
      "title": "Выберите язык",
      "close": "Закрыть",
      "availableNow": "Доступно",
      "comingSoon": "Скоро",
      "indianLanguages": "Языки Индии",
      "internationalLanguages": "Международные языки",
      "soon": "Скоро"
    },
    "about": {
      "kicker": "Шримад Бхагавад-гита",
      "title": "О приложении",
      "close": "Закрыть",
      "backToAbout": "Назад",
      "lead": "Произнесённая между двумя армиями на Курукшетре, Бхагавад-гита поддерживает ум среди сомнений и скорби.",
      "sub": "Её вечные стихи учат действовать ясно и отпускать привязанность к плодам труда.",
      "statChapters": "Главы",
      "statVerses": "стихов",
      "statSaved": "Сохранённые",
      "myWebsite": "Мой сайт",
      "sendATip": "Поддержать",
      "footerPrivacy": "Конфиденциальность",
      "footerCredits": "Благодарности",
      "footerGitHub": "GitHub"
    },
    "tip": {
      "kicker": "С благодарностью",
      "title": "Поддержать",
      "intro": "GitaZ полностью бесплатен и без рекламы. Любая поддержка помогает проекту жить.",
      "payeeName": "Получатель",
      "upiId": "UPI ID",
      "note": "Примечание",
      "copy": "Копировать",
      "copied": "Скопировано",
      "copyUpiAria": "Копировать UPI ID",
      "upiCopiedToast": "UPI ID скопирован",
      "upiCopyFailToast": "Ошибка копирования",
      "openUpiApp": "Открыть UPI",
      "buyMeACoffee": "Buy Me a Coffee",
      "qrFallbackTop": "Добавьте QR-код UPI в",
      "thanks": "Искренне благодарим за вашу поддержку."
    },
    "privacy": {
      "kicker": "Просто и честно",
      "title": "Конфиденциальность",
      "intro": "GitaZ — тихое место для чтения без отслеживания.",
      "items": [
        {
          "heading": "Бесплатно и без рекламы",
          "body": "Никакой рекламы, всплывающих окон и подписок."
        },
        {
          "heading": "Без аккаунта",
          "body": "Читайте, сохраняйте и слушайте без входа."
        },
        {
          "heading": "Без слежки",
          "body": "Нет аналитики и скриптов отслеживания."
        },
        {
          "heading": "Локально на устройстве",
          "body": "Закладки и настройки хранятся только в вашем браузере."
        }
      ]
    },
    "credits": {
      "kicker": "Открытые источники",
      "title": "Благодарности",
      "intro": "Благодарим учёных и переводчиков за доступность этих текстов.",
      "items": [
        {
          "role": "Датасет",
          "name": "Vedic Scriptures Open Dataset",
          "detail": "vedicscriptures.github.io"
        },
        {
          "role": "Английский перевод",
          "name": "Swami Gambirananda",
          "detail": "Также: Adidevananda, Prabhupada, Sivananda"
        },
        {
          "role": "Перевод на хинди",
          "name": "Swami Ramsukhdas",
          "detail": "Swami Tejomayananda гл. 13 (Русский: GitaZ)"
        },
        {
          "role": "Английский комментарий",
          "name": "A.C. Bhaktivedanta Swami Prabhupada",
          "detail": "Также: Swami Sivananda"
        },
        {
          "role": "Комментарий на хинди",
          "name": "Swami Chinmayananda",
          "detail": "Использован в разделе Глубокий смысл"
        }
      ]
    }
  },

  it: {
    "appName": "GitaZ",
    "chapterLabel": "Capitolo",
    "verseLabel": "verso",
    "versesLabel": "versi",
    "verseSingular": "verso",
    "chShort": "Cap.",
    "topBar": {
      "chapters": "Capitoli",
      "browseChapters": "Sfoglia capitoli",
      "decreaseFont": "Riduci testo",
      "increaseFont": "Ingrandisci testo",
      "smallerText": "Più piccolo",
      "largerText": "Più grande",
      "changeLanguage": "Cambia lingua",
      "showAllChapters": "Tutti i capitoli",
      "showSavedVerses": "Salvati",
      "showingSaved": "Salvati",
      "saved": "Salvati",
      "lightMode": "Chiaro",
      "darkMode": "Scuro",
      "switchToLight": "Passa al tema chiaro",
      "switchToDark": "Passa al tema scuro",
      "about": "Info"
    },
    "verse": {
      "listen": "Ascolta",
      "stop": "Stop",
      "readAloud": "Leggi ad alta voce",
      "stopReading": "Ferma",
      "readVerseAloud": "Ascolta verso",
      "stopReadingVerse": "Ferma lettura",
      "previous": "Verso precedente",
      "next": "Verso successivo",
      "stageAria": "Lettore. Tocca a sinistra o a destra per navigare."
    },
    "dock": {
      "unpack": "Esplora",
      "saveVerse": "Salva verso",
      "removeSaved": "Rimuovi",
      "saved": "Salvati",
      "share": "Copia / Condividi",
      "shareAria": "Copia o condividi",
      "copiedToast": "Verso copiato",
      "copyFailedToast": "Errore nella copia"
    },
    "emptySaved": {
      "title": "Nessun verso salvato",
      "body": "Tocca il cuore su un verso per conservarlo qui.",
      "backToChapter": "Torna al capitolo"
    },
    "insight": {
      "originalSanskrit": "Sanscrito originale",
      "deeperMeaning": "Significato profondo",
      "modernTake": "Sguardo moderno",
      "close": "Chiudi",
      "readInsightAloud": "Ascolta",
      "stopReadingInsight": "Stop"
    },
    "chapters": {
      "kicker": "Bhagavad Gita",
      "title": "Capitoli",
      "close": "Chiudi",
      "searchPlaceholder": "Vai a 2.47 o cerca…",
      "clearSearch": "Cancella",
      "jumpTo": "Vai a",
      "resultsLabel": "Versi trovati",
      "noResults": "Nessun verso trovato."
    },
    "share": {
      "title": "Condividi verso",
      "close": "Chiudi",
      "formatLabel": "Formato scheda",
      "storyFormat": "Story (9:16)",
      "postFormat": "Post (1:1)",
      "rendering": "Creazione…",
      "copyText": "Copia testo",
      "shareImage": "Salva / Condividi immagine",
      "saving": "Preparazione…",
      "savedImageToast": "Immagine salvata",
      "sharedToast": "Immagine condivisa",
      "imageFailedToast": "Errore creazione immagine"
    },
    "languages": {
      "kicker": "Lingua",
      "title": "Scegli lingua",
      "close": "Chiudi",
      "availableNow": "Disponibile",
      "comingSoon": "In arrivo",
      "indianLanguages": "Lingue indiane",
      "internationalLanguages": "Lingue internazionali",
      "soon": "Presto"
    },
    "about": {
      "kicker": "Srimad Bhagavad Gita",
      "title": "Info",
      "close": "Chiudi",
      "backToAbout": "Indietro",
      "lead": "Rivelata tra due eserciti a Kurukshetra, la Bhagavad Gita sostiene la mente nel dubbio e nelle scelte.",
      "sub": "I suoi versi eterni insegnano ad agire con chiarezza lasciando andare l’attaccamento ai risultati.",
      "statChapters": "Capitoli",
      "statVerses": "versi",
      "statSaved": "Salvati",
      "myWebsite": "Sito web",
      "sendATip": "Lascia una mancia",
      "footerPrivacy": "Privacy",
      "footerCredits": "Crediti",
      "footerGitHub": "GitHub"
    },
    "tip": {
      "kicker": "Con gratitudine",
      "title": "Lascia una mancia",
      "intro": "GitaZ è gratuito e senza pubblicità. Ogni piccolo supporto aiuta a mantenerlo vivo.",
      "payeeName": "Beneficiario",
      "upiId": "UPI ID",
      "note": "Nota",
      "copy": "Copia",
      "copied": "Copiato",
      "copyUpiAria": "Copia UPI ID",
      "upiCopiedToast": "UPI ID copiato",
      "upiCopyFailToast": "Copia fallita",
      "openUpiApp": "Apri app UPI",
      "buyMeACoffee": "Buy Me a Coffee",
      "qrFallbackTop": "Inserisci il tuo QR UPI in",
      "thanks": "Grazie di cuore per il tuo sostegno."
    },
    "privacy": {
      "kicker": "Semplice e rispettoso",
      "title": "Privacy",
      "intro": "GitaZ è uno spazio calmo di lettura, senza tracciamento.",
      "items": [
        {
          "heading": "Gratuito & senza pub",
          "body": "Nessuna pubblicità, popup o abbonamento."
        },
        {
          "heading": "Nessun account",
          "body": "Leggi, salva e ascolta senza registrazione."
        },
        {
          "heading": "Nessun tracciamento",
          "body": "Nessuno script di analisi o tracking."
        },
        {
          "heading": "Locale sul dispositivo",
          "body": "Preferenze e salvataggi restano nel tuo browser."
        }
      ]
    },
    "credits": {
      "kicker": "Fonti aperte",
      "title": "Crediti",
      "intro": "Gratitudine agli studiosi e traduttori che hanno reso accessibili questi versi.",
      "items": [
        {
          "role": "Dataset",
          "name": "Vedic Scriptures Open Dataset",
          "detail": "vedicscriptures.github.io"
        },
        {
          "role": "Traduzione inglese",
          "name": "Swami Gambirananda",
          "detail": "Alternative: Adidevananda, Prabhupada, Sivananda"
        },
        {
          "role": "Traduzione hindi",
          "name": "Swami Ramsukhdas",
          "detail": "Swami Tejomayananda cap. 13 (Italiano: GitaZ)"
        },
        {
          "role": "Commento inglese",
          "name": "A.C. Bhaktivedanta Swami Prabhupada",
          "detail": "Alternativa: Swami Sivananda"
        },
        {
          "role": "Commento hindi",
          "name": "Swami Chinmayananda",
          "detail": "Usato in Significato profondo"
        }
      ]
    }
  },

  nl: {
    "appName": "GitaZ",
    "chapterLabel": "Hoofdstuk",
    "verseLabel": "vers",
    "versesLabel": "verzen",
    "verseSingular": "vers",
    "chShort": "H.",
    "topBar": {
      "chapters": "Hoofdstukken",
      "browseChapters": "Bladeren",
      "decreaseFont": "Tekst verkleinen",
      "increaseFont": "Tekst vergroten",
      "smallerText": "Kleiner",
      "largerText": "Groter",
      "changeLanguage": "Taal wijzigen",
      "showAllChapters": "Alle hoofdstukken",
      "showSavedVerses": "Opgeslagen",
      "showingSaved": "Opgeslagen",
      "saved": "Opgeslagen",
      "lightMode": "Licht",
      "darkMode": "Donker",
      "switchToLight": "Schakel naar licht",
      "switchToDark": "Schakel naar donker",
      "about": "Over"
    },
    "verse": {
      "listen": "Luisteren",
      "stop": "Stop",
      "readAloud": "Voorlezen",
      "stopReading": "Stoppen",
      "readVerseAloud": "Vers voorlezen",
      "stopReadingVerse": "Stop voorlezen",
      "previous": "Vorig vers",
      "next": "Volgend vers",
      "stageAria": "Verslezer. Tik links of rechts om te navigeren."
    },
    "dock": {
      "unpack": "Verdiep",
      "saveVerse": "Bewaar vers",
      "removeSaved": "Verwijder",
      "saved": "Opgeslagen",
      "share": "Kopieer / Deel",
      "shareAria": "Kopieer of deel",
      "copiedToast": "Vers gekopieerd",
      "copyFailedToast": "Kopiëren mislukt"
    },
    "emptySaved": {
      "title": "Nog geen opgeslagen verzen",
      "body": "Tik op het hart om een vers hier te bewaren.",
      "backToChapter": "Terug naar hoofdstuk"
    },
    "insight": {
      "originalSanskrit": "Origineel Sanskriet",
      "deeperMeaning": "Diepere betekenis",
      "modernTake": "Moderne blik",
      "close": "Sluiten",
      "readInsightAloud": "Luisteren",
      "stopReadingInsight": "Stop"
    },
    "chapters": {
      "kicker": "Bhagavad Gita",
      "title": "Hoofdstukken",
      "close": "Sluiten",
      "searchPlaceholder": "Ga naar 2.47 of zoek…",
      "clearSearch": "Wis",
      "jumpTo": "Ga naar",
      "resultsLabel": "Resultaten",
      "noResults": "Geen verzen gevonden."
    },
    "share": {
      "title": "Vers delen",
      "close": "Sluiten",
      "formatLabel": "Kaartformaat",
      "storyFormat": "Story (9:16)",
      "postFormat": "Post (1:1)",
      "rendering": "Maken…",
      "copyText": "Kopieer tekst",
      "shareImage": "Afbeelding opslaan / delen",
      "saving": "Voorbereiden…",
      "savedImageToast": "Afbeelding opgeslagen",
      "sharedToast": "Gedeeld",
      "imageFailedToast": "Maken mislukt"
    },
    "languages": {
      "kicker": "Taal",
      "title": "Kies taal",
      "close": "Sluiten",
      "availableNow": "Beschikbaar",
      "comingSoon": "Binnenkort",
      "indianLanguages": "Indiase talen",
      "internationalLanguages": "Internationale talen",
      "soon": "Binnenkort"
    },
    "about": {
      "kicker": "Srimad Bhagavad Gita",
      "title": "Over",
      "close": "Sluiten",
      "backToAbout": "Terug",
      "lead": "Uitgesproken tussen twee legers op Kurukshetra biedt de Bhagavad Gita houvast in twijfel en verdriet.",
      "sub": "De tijdloze verzen leren helder te handelen en gehechtheid aan uitkomsten los te laten.",
      "statChapters": "Hoofdstukken",
      "statVerses": "verzen",
      "statSaved": "Opgeslagen",
      "myWebsite": "Mijn website",
      "sendATip": "Geef een fooi",
      "footerPrivacy": "Privacy",
      "footerCredits": "Credits",
      "footerGitHub": "GitHub"
    },
    "tip": {
      "kicker": "Met dankbaarheid",
      "title": "Geef een fooi",
      "intro": "GitaZ is gratis en advertentievrij. Elke steun helpt om het levend te houden.",
      "payeeName": "Ontvanger",
      "upiId": "UPI ID",
      "note": "Notitie",
      "copy": "Kopieer",
      "copied": "Gekopieerd",
      "copyUpiAria": "Kopieer UPI ID",
      "upiCopiedToast": "UPI ID gekopieerd",
      "upiCopyFailToast": "Kopiëren mislukt",
      "openUpiApp": "Open UPI-app",
      "buyMeACoffee": "Buy Me a Coffee",
      "qrFallbackTop": "Plaats je UPI QR-afbeelding in",
      "thanks": "Hartelijk dank voor je steun."
    },
    "privacy": {
      "kicker": "Simpel & respectvol",
      "title": "Privacy",
      "intro": "GitaZ is een rustige leesplek zonder tracking.",
      "items": [
        {
          "heading": "Gratis & advertentievrij",
          "body": "Geen advertenties, pop-ups of abonnementen."
        },
        {
          "heading": "Geen account nodig",
          "body": "Lees, bewaar en luister zonder inloggen."
        },
        {
          "heading": "Geen tracking",
          "body": "Geen analytics- of trackingscripts."
        },
        {
          "heading": "Lokaal op je apparaat",
          "body": "Opgeslagen verzen en voorkeuren blijven in je browser."
        }
      ]
    },
    "credits": {
      "kicker": "Open bronnen",
      "title": "Credits",
      "intro": "Dank aan alle geleerden en vertalers die deze verzen toegankelijk maakten.",
      "items": [
        {
          "role": "Dataset",
          "name": "Vedic Scriptures Open Dataset",
          "detail": "vedicscriptures.github.io"
        },
        {
          "role": "Engelse vertaling",
          "name": "Swami Gambirananda",
          "detail": "Ook: Adidevananda, Prabhupada, Sivananda"
        },
        {
          "role": "Hindi vertaling",
          "name": "Swami Ramsukhdas",
          "detail": "Swami Tejomayananda h. 13 (Nederlands: GitaZ)"
        },
        {
          "role": "Engels commentaar",
          "name": "A.C. Bhaktivedanta Swami Prabhupada",
          "detail": "Ook: Swami Sivananda"
        },
        {
          "role": "Hindi commentaar",
          "name": "Swami Chinmayananda",
          "detail": "Gebruikt in Diepere betekenis"
        }
      ]
    }
  },

  pl: {
    "appName": "GitaZ",
    "chapterLabel": "Rozdział",
    "verseLabel": "werset",
    "versesLabel": "wersetów",
    "verseSingular": "werset",
    "chShort": "Rozdz.",
    "topBar": {
      "chapters": "Rozdziały",
      "browseChapters": "Przeglądaj",
      "decreaseFont": "Zmniejsz tekst",
      "increaseFont": "Powiększ tekst",
      "smallerText": "Mniejszy",
      "largerText": "Większy",
      "changeLanguage": "Zmień język",
      "showAllChapters": "Wszystkie rozdziały",
      "showSavedVerses": "Zapisane",
      "showingSaved": "Zapisane",
      "saved": "Zapisane",
      "lightMode": "Jasny",
      "darkMode": "Ciemny",
      "switchToLight": "Przełącz na jasny",
      "switchToDark": "Przełącz na ciemny",
      "about": "O aplikacji"
    },
    "verse": {
      "listen": "Słuchaj",
      "stop": "Stop",
      "readAloud": "Czytaj na głos",
      "stopReading": "Zatrzymaj",
      "readVerseAloud": "Słuchaj wersetu",
      "stopReadingVerse": "Zatrzymaj",
      "previous": "Poprzedni werset",
      "next": "Następny werset",
      "stageAria": "Czytnik wersetów. Dotknij lewej lub prawej strony, aby przejść."
    },
    "dock": {
      "unpack": "Wyjaśnij",
      "saveVerse": "Zapisz werset",
      "removeSaved": "Usuń",
      "saved": "Zapisane",
      "share": "Kopiuj / Udostępnij",
      "shareAria": "Kopiuj lub udostępnij",
      "copiedToast": "Skopiowano werset",
      "copyFailedToast": "Nie udało się skopiować"
    },
    "emptySaved": {
      "title": "Brak zapisanych wersetów",
      "body": "Dotknij serca, aby zachować werset tutaj.",
      "backToChapter": "Wróć do rozdziału"
    },
    "insight": {
      "originalSanskrit": "Oryginał sanskryt",
      "deeperMeaning": "Głębsze znaczenie",
      "modernTake": "Współczesne ujęcie",
      "close": "Zamknij",
      "readInsightAloud": "Słuchaj",
      "stopReadingInsight": "Stop"
    },
    "chapters": {
      "kicker": "Bhagawadgita",
      "title": "Rozdziały",
      "close": "Zamknij",
      "searchPlaceholder": "Skocz do 2.47 lub szukaj…",
      "clearSearch": "Wyczyść",
      "jumpTo": "Skocz do",
      "resultsLabel": "Wyniki",
      "noResults": "Nie znaleziono wersetów."
    },
    "share": {
      "title": "Udostępnij werset",
      "close": "Zamknij",
      "formatLabel": "Proporcje",
      "storyFormat": "Story (9:16)",
      "postFormat": "Post (1:1)",
      "rendering": "Tworzenie…",
      "copyText": "Kopiuj tekst",
      "shareImage": "Zapisz / Udostępnij obraz",
      "saving": "Przygotowanie…",
      "savedImageToast": "Zapisano obraz",
      "sharedToast": "Udostępniono",
      "imageFailedToast": "Nie udało się utworzyć obrazu"
    },
    "languages": {
      "kicker": "Język",
      "title": "Wybierz język",
      "close": "Zamknij",
      "availableNow": "Dostępne",
      "comingSoon": "Wkrótce",
      "indianLanguages": "Języki indyjskie",
      "internationalLanguages": "Języki międzynarodowe",
      "soon": "Wkrótce"
    },
    "about": {
      "kicker": "Srimad Bhagawadgita",
      "title": "O aplikacji",
      "close": "Zamknij",
      "backToAbout": "Wstecz",
      "lead": "Wygłoszona między dwiema armiami na Kurukszetrze, Bhagawadgita daje oparcie umysłowi w chwili zwątpienia.",
      "sub": "Jej ponadczasowe wersety uczą działać jasno i odpuszczać przywiązanie do rezultatów.",
      "statChapters": "Rozdziały",
      "statVerses": "wersetów",
      "statSaved": "Zapisane",
      "myWebsite": "Moja strona",
      "sendATip": "Wesprzyj",
      "footerPrivacy": "Prywatność",
      "footerCredits": "Źródła",
      "footerGitHub": "GitHub"
    },
    "tip": {
      "kicker": "Z wdzięcznością",
      "title": "Wesprzyj",
      "intro": "GitaZ jest darmowe i bez reklam. Każde wsparcie pomaga rozwijać projekt.",
      "payeeName": "Odbiorca",
      "upiId": "UPI ID",
      "note": "Uwaga",
      "copy": "Kopiuj",
      "copied": "Skopiowano",
      "copyUpiAria": "Kopiuj UPI ID",
      "upiCopiedToast": "Skopiowano UPI ID",
      "upiCopyFailToast": "Błąd kopiowania",
      "openUpiApp": "Otwórz UPI",
      "buyMeACoffee": "Buy Me a Coffee",
      "qrFallbackTop": "Umieść kod QR UPI w",
      "thanks": "Serdecznie dziękujemy za wsparcie."
    },
    "privacy": {
      "kicker": "Prosto i z szacunkiem",
      "title": "Prywatność",
      "intro": "GitaZ to spokojna przestrzeń do czytania bez śledzenia.",
      "items": [
        {
          "heading": "Darmowe i bez reklam",
          "body": "Brak reklam, wyskakujących okien i subskrypcji."
        },
        {
          "heading": "Bez konta",
          "body": "Czytaj, zapisuj i słuchaj bez logowania."
        },
        {
          "heading": "Bez śledzenia",
          "body": "Brak analityki i skryptów śledzących."
        },
        {
          "heading": "Lokalnie na urządzeniu",
          "body": "Zapisane wersety i ustawienia zostają w przeglądarce."
        }
      ]
    },
    "credits": {
      "kicker": "Otwarte źródła",
      "title": "Źródła",
      "intro": "Podziękowania dla uczonych i tłumaczy za udostępnienie tych wersetów.",
      "items": [
        {
          "role": "Zbiór danych",
          "name": "Vedic Scriptures Open Dataset",
          "detail": "vedicscriptures.github.io"
        },
        {
          "role": "Tłumaczenie angielskie",
          "name": "Swami Gambirananda",
          "detail": "Alternatywy: Adidevananda, Prabhupada, Sivananda"
        },
        {
          "role": "Tłumaczenie hindi",
          "name": "Swami Ramsukhdas",
          "detail": "Swami Tejomayananda rozdz. 13 (Polski: GitaZ)"
        },
        {
          "role": "Komentarz angielski",
          "name": "A.C. Bhaktivedanta Swami Prabhupada",
          "detail": "Alternatywa: Swami Sivananda"
        },
        {
          "role": "Komentarz hindi",
          "name": "Swami Chinmayananda",
          "detail": "Użyty w sekcji Głębsze znaczenie"
        }
      ]
    }
  },

  tr: {
    "appName": "GitaZ",
    "chapterLabel": "Bölüm",
    "verseLabel": "dize",
    "versesLabel": "dize",
    "verseSingular": "dize",
    "chShort": "Böl.",
    "topBar": {
      "chapters": "Bölümler",
      "browseChapters": "Bölümlere göz at",
      "decreaseFont": "Metni küçült",
      "increaseFont": "Metni büyüt",
      "smallerText": "Küçük",
      "largerText": "Büyük",
      "changeLanguage": "Dili değiştir",
      "showAllChapters": "Tüm bölümler",
      "showSavedVerses": "Kaydedilenler",
      "showingSaved": "Kaydedilenler",
      "saved": "Kaydedilen",
      "lightMode": "Açık mod",
      "darkMode": "Koyu mod",
      "switchToLight": "Açık moda geç",
      "switchToDark": "Koyu moda geç",
      "about": "Hakkında"
    },
    "verse": {
      "listen": "Dinle",
      "stop": "Dur",
      "readAloud": "Sesli oku",
      "stopReading": "Durdur",
      "readVerseAloud": "Dizeyi dinle",
      "stopReadingVerse": "Okumayı durdur",
      "previous": "Önceki dize",
      "next": "Sonraki dize",
      "stageAria": "Okuyucu. Gezinmek için sola veya sağa dokunun."
    },
    "dock": {
      "unpack": "Açıkla",
      "saveVerse": "Dizeyi kaydet",
      "removeSaved": "Kaldır",
      "saved": "Kaydedilen",
      "share": "Kopyala / Paylaş",
      "shareAria": "Kopyala veya paylaş",
      "copiedToast": "Dize kopyalandı",
      "copyFailedToast": "Kopyalanamadı"
    },
    "emptySaved": {
      "title": "Henüz kaydedilen dize yok",
      "body": "Beğendiğiniz bir dizeyi kalp simgesiyle buraya kaydedin.",
      "backToChapter": "Bölüme dön"
    },
    "insight": {
      "originalSanskrit": "Orijinal Sanskritçe",
      "deeperMeaning": "Derin Anlam",
      "modernTake": "Modern Bakış",
      "close": "Kapat",
      "readInsightAloud": "Dinle",
      "stopReadingInsight": "Dur"
    },
    "chapters": {
      "kicker": "Bhagavad Gita",
      "title": "Bölümler",
      "close": "Kapat",
      "searchPlaceholder": "2.47’ye git veya ara…",
      "clearSearch": "Temizle",
      "jumpTo": "Git",
      "resultsLabel": "Eşleşen dizeler",
      "noResults": "Eşleşen dize bulunamadı."
    },
    "share": {
      "title": "Dizeyi paylaş",
      "close": "Kapat",
      "formatLabel": "Kart oranı",
      "storyFormat": "Hikaye (9:16)",
      "postFormat": "Gönderi (1:1)",
      "rendering": "Hazırlanıyor…",
      "copyText": "Metni kopyala",
      "shareImage": "Görseli kaydet / paylaş",
      "saving": "Hazırlanıyor…",
      "savedImageToast": "Görsel kaydedildi",
      "sharedToast": "Paylaşıldı",
      "imageFailedToast": "Görsel oluşturulamadı"
    },
    "languages": {
      "kicker": "Dil",
      "title": "Dil seçin",
      "close": "Kapat",
      "availableNow": "Kullanılabilir",
      "comingSoon": "Yakında",
      "indianLanguages": "Hint dilleri",
      "internationalLanguages": "Uluslararası diller",
      "soon": "Yakında"
    },
    "about": {
      "kicker": "Srimad Bhagavad Gita",
      "title": "Hakkında",
      "close": "Kapat",
      "backToAbout": "Geri",
      "lead": "Kurukshetra’da iki ordu arasında aktarılan Bhagavad Gita, tereddüt ve keder anlarında zihne denge verir.",
      "sub": "Ebedi dizeleri hayattan kaçmayı değil, berraklıkla eyleme geçip sonuca bağlılığı bırakmayı öğretir.",
      "statChapters": "Bölümler",
      "statVerses": "dize",
      "statSaved": "Kaydedilen",
      "myWebsite": "Web sitem",
      "sendATip": "Destek ol",
      "footerPrivacy": "Gizlilik",
      "footerCredits": "Kaynaklar",
      "footerGitHub": "GitHub"
    },
    "tip": {
      "kicker": "Teşekkürle",
      "title": "Destek ol",
      "intro": "GitaZ tamamen ücretsiz ve reklamsızdır. Küçük desteğiniz projeyi yaşatmaya yardımcı olur.",
      "payeeName": "Alıcı",
      "upiId": "UPI ID",
      "note": "Not",
      "copy": "Kopyala",
      "copied": "Kopyalandı",
      "copyUpiAria": "UPI ID kopyala",
      "upiCopiedToast": "UPI ID kopyalandı",
      "upiCopyFailToast": "Kopyalanamadı",
      "openUpiApp": "UPI uygulamasını aç",
      "buyMeACoffee": "Buy Me a Coffee",
      "qrFallbackTop": "UPI QR görselinizi ekleyin:",
      "thanks": "Desteğiniz için içtenlikle teşekkürler."
    },
    "privacy": {
      "kicker": "Sade ve saygılı",
      "title": "Gizlilik",
      "intro": "GitaZ sizi takip etmeyen sakin bir okuma alanıdır.",
      "items": [
        {
          "heading": "Ücretsiz & reklamsız",
          "body": "Reklam, açılır pencere veya abonelik yoktur."
        },
        {
          "heading": "Hesap gerekmez",
          "body": "Giriş yapmadan okuyun, kaydedin ve dinleyin."
        },
        {
          "heading": "Takip yok",
          "body": "Analiz veya izleme betiği çalışmaz."
        },
        {
          "heading": "Cihazınızda yerel",
          "body": "Kaydedilen dizeler ve ayarlar tarayıcınızda kalır."
        }
      ]
    },
    "credits": {
      "kicker": "Açık kaynaklar",
      "title": "Kaynaklar",
      "intro": "Bu dizeleri erişilebilir kılan bilginlere ve çevirmenlere teşekkür ederiz.",
      "items": [
        {
          "role": "Veri seti",
          "name": "Vedic Scriptures Open Dataset",
          "detail": "vedicscriptures.github.io"
        },
        {
          "role": "İngilizce çeviri",
          "name": "Swami Gambirananda",
          "detail": "Alternatif: Adidevananda, Prabhupada, Sivananda"
        },
        {
          "role": "Hintçe çeviri",
          "name": "Swami Ramsukhdas",
          "detail": "Bölüm 13: Swami Tejomayananda (Türkçe: GitaZ)"
        },
        {
          "role": "İngilizce yorum",
          "name": "A.C. Bhaktivedanta Swami Prabhupada",
          "detail": "Alternatif: Swami Sivananda"
        },
        {
          "role": "Hintçe yorum",
          "name": "Swami Chinmayananda",
          "detail": "Derin Anlam bölümünde kullanıldı"
        }
      ]
    }
  },

};

export function getStrings(language) {
  return UI_STRINGS[language] || UI_STRINGS.en;
}
