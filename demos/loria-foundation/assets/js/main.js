/* Loria Pragatisheel Foundation — Complete Bilingual Interactive Logic (v6) */
(function () {
  'use strict';

  /* ========================================================================
     SINGLE PLACE TO ADD VERIFIED NGO DETAILS (leave blank '' until verified)
     Any non-empty value automatically renders on the page — no HTML edits.
     ======================================================================== */
  const SITE_CONFIG = {
    paytmNumber: '9811742701',
    primaryWa: '919811742701',
    secondaryWa: '919918396398',
    canonicalUrl: '', // e.g. 'https://loriafoundation.org/'
    email: 'loriafoundation21@gmail.com',
    fullAddressEn: 'Mandir Vaishno Mata, Badkhal Rd, Ankheer, Faridabad, Haryana 121012',
    fullAddressHi: 'मंदिर वैष्णो माता, बड़खल रोड, अनखीर, फ़रीदाबाद, हरियाणा 121012',
    timingsEn: 'Mon–Sat · 3:00 PM – 6:00 PM · Sunday Closed',
    timingsHi: 'सोम–शनि · दोपहर 3:00 – शाम 6:00 · रविवार बंद',
    regNumber: '',    // Trust / Society Registration No.
    panNumber: '',    // NGO PAN
    darpanId: '',     // NGO Darpan ID
    tax80G: '',       // e.g. 'Available (12A & 80G registered)'
    upiId: '',        // Verified UPI ID from Paytm app (e.g. 'name@ptsbi')
    upiName: 'Loria Pragatisheel Foundation',
    qrImage: '',      // Verified QR image path (e.g. 'assets/images/upi-qr.png') or PNG/JPEG/WebP data URI
    bankName: 'Union Bank of India (Faridabad Branch)',
    bankAccountName: 'LORIA PRAGATISHEEL FOUNDATION',
    bankAccountNumber: '047922010000726',
    bankIfsc: 'UBIN0904791',
    social: Object.freeze({
      facebook: 'https://www.facebook.com/share/1FadMtWS8X/',
      instagram: 'https://www.instagram.com/loria_pragatisheel/',
      youtube: 'https://youtube.com/@loriafoundation-z4j',
      linkedin: 'https://in.linkedin.com/company/loria-pragatisheel-research-and-development-foundation'
    })
  };
  Object.freeze(SITE_CONFIG);

  const PAYTM_NUMBER = SITE_CONFIG.paytmNumber;
  const PRIMARY_WA = SITE_CONFIG.primaryWa;
  const SECONDARY_WA = SITE_CONFIG.secondaryWa;
  const ALLOWED_WA = new Set([PRIMARY_WA, SECONDARY_WA]);

  /* Complete EN <-> HI Dictionary */
  const I18N = {
    en: {
      pageTitle: 'Loria Pragatisheel Foundation | Ankheer, Faridabad',
      metaDesc: 'Loria Pragatisheel Foundation, Badkhal Rd, Ankheer, Faridabad (121012): monthly ration (48 families), free Nursery–12th schooling (300+ kids), emergency blood seva, water tankers & Haridwar seva.',
      skipLink: 'Skip to main content',
      topBarAddr: 'Ankheer, Badkhal Rd, Faridabad',
      topBarHelpline: 'Helpline:',
      brandSub: 'Faridabad · Since 2014',

      navStory: 'Our Story',
      navInitiatives: 'Initiatives',
      navPress: 'Press & Awards',
      navGallery: 'Gallery',
      navFaq: 'FAQ',
      navContact: 'Contact',
      navDonate: 'Donate',

      heroMeta: 'Badkhal Rd, Ankheer, Faridabad · Since 26 June 2014',
      heroTitle: 'In memory of 10-year-old Loria, feeding 48 families and educating 300+ children',
      heroTag: 'पोती की याद में — फ़रीदाबाद में 48 परिवारों को राशन, 300+ बच्चों को मुफ़्त शिक्षा',
      heroLead: 'When 10-year-old Loria passed away for lack of timely blood in 2014, her grandfather Krishan Adlakkha turned grief into action. Today our Ankheer, Badkhal Rd centre runs eight community programs across Faridabad.',
      heroCtaPrimary: 'Donate Now',
      heroCtaSecondary: 'See Our Work',

      stat1Label: 'Children receiving free schooling',
      stat1Sub: 'Nursery–12th · auto transport & stationery',
      stat2Num: '48 Families',
      stat2Label: 'Monthly Amavasya Ration',
      stat2Sub: 'Widowed mothers & bedridden homes',
      stat3Num: '4,000+ Lives',
      stat3Label: 'Blood Donation Support',
      stat3Sub: '17,000+ volunteers across 40+ groups',
      stat4Num: '5,000+ Souls',
      stat4Label: 'Haridwar Ashes Immersion',
      stat4Sub: 'Unclaimed ashes since 2019',

      storyKicker: 'Our Story',
      storyTitle: 'From one family’s loss to a daily lifeline in Faridabad',
      storyP1: 'In June 2014, Faridabad businessman Krishan Adlakkha lost his 10-year-old granddaughter, Loria, to blood cancer because timely blood could not be arranged. He began coordinating emergency donors — a network that now links 17,000+ volunteers and has helped over 4,000 patients, as covered by Navbharat Times Faridabad (28 July 2025).',
      storyP2: 'That blood helpline gradually grew into Loria Pragatisheel Foundation at Ankheer, Badkhal Rd, Faridabad, carrying out eight regular community programs.',
      quoteSource: '— Navbharat Times, Faridabad Times (28 July 2025)',
      memorialTitle: 'In Loving Memory of Loria',
      memorialSub: '26 June 2014 — our founding inspiration',
      teamLine: 'Led by Krishan Adlakkha (Founder), Pran Sharma (Coordinator), Kavita Adlakkha & 25–30 local Faridabad volunteers.',
      aboutUsKicker: 'About Us',
      aboutUsTitle: 'Meaning of Loria & Our Mission',
      aboutUsText: 'In the name Loria, “Lo” represents a flame and “Riya” means Laxmi, a tree found in South India, symbolizing light, growth, and prosperity. Loria Pragatisheel Research and Development Foundation, running in the memory of Loria, works towards creating positive change in underprivileged communities by providing free education and transportation support to 300+ children. Beyond academics, the Foundation supports 48 families of single-earning women with free monthly ration supplies. With a commitment to empowering economically weaker sections and slum communities, it strives to improve lives, create opportunities, and build a brighter future.',
      objKicker: 'Our Objectives',
      objTitle: 'Compassion, Equality & Dignity for All',
      objText: 'Our foundation is dedicated to uplifting underprivileged communities through free education, transportation, books, library access, healthcare assistance, clean drinking water, ration support, clothing distribution, and support for widows and single-earning women. We also provide 24-hour emergency blood donation services and ensure dignified last rites for unclaimed individuals, promoting compassion, equality, and human dignity for all.',

      initKicker: 'Initiatives',
      initTitle: 'Two flagship commitments and six year-round services',
      initSub: 'Every program runs on a clear schedule from our Ankheer, Badkhal Rd centre.',

      i1Tag: 'Flagship · Amavasya',
      i1Title: 'Ration Distribution',
      i1Desc: 'Dry-ration kits distributed to 48 vulnerable households on every Amavasya.',
      i1B1: 'Single widowed mothers or homes with a bedridden earner and school-going children.',
      i1B2: 'Flour, grains, pulses, cooking essentials, and monthly dry staples.',
      i1B3: 'Packed and handed over in person once a month on Amavasya.',
      i1Unit: '/ kit / month',
      i1Goal: '48 monthly donors needed',
      i1Btn: 'Donate ₹1,100',

      i2Tag: 'Flagship · Nursery–12th',
      i2Title: 'Free Education (Nursery to 12th Grade)',
      i2Desc: 'Zero-fee schooling support for 300+ children at our Ankheer, Badkhal Rd learning centre.',
      i2B1: 'Daily auto-rickshaw pickup and drop from nearby settlements.',
      i2B2: 'Free notebooks, pens, and exam stationery throughout the year.',
      i2B3: 'Basic computer literacy classes inside the centre lab.',
      i2Unit: '/ student / month',
      i2Goal: '300 monthly donors needed',
      i2Btn: 'Donate ₹500',

      ibBadge: 'Founding Seva · Since 2014',
      ibStat: '4,000+ Lives',
      ibBannerText: 'Emergency donor coordination across 40+ blood groups with 17,000+ volunteers in Faridabad & NCR.',
      ibTag: 'Emergency · Blood Helpline',
      ibTitle: 'Blood Donation Seva',
      ibDesc: 'Our founding mission: connecting patients facing urgent blood shortages with verified volunteer donors.',
      ibMeta: 'Need blood urgently or want to register as a donor? Reach out directly.',
      ibCallBtn: 'Call Helpline',
      ibWaBtn: 'WhatsApp',

      i3Tag: 'All Year',
      i3Title: 'Drinking Water Tankers',
      i3Desc: 'Safe drinking water delivered to Faridabad slum settlements without piped supply.',
      i3Meta: 'Scaled up in peak summer · bookable for any date',
      i3Price: '₹900 / tanker',
      i3Btn: 'Donate ₹900',

      i4Tag: 'Haridwar · Since 2019',
      i4Title: 'Unclaimed Ashes Immersion',
      i4Desc: 'Monthly traditional immersion of unclaimed ashes from Faridabad cremation grounds in the Ganga.',
      i4Meta: '5,000+ unclaimed ashes immersed to date',
      i4Price: 'Any Amount',
      i4Btn: 'Donate',

      i5Tag: 'Open Library',
      i5Title: 'Books Collection & Distribution',
      i5Desc: 'Free textbooks (Nursery–12th), exam guides, and general-interest books for students and readers.',
      i5Meta: 'Drop off: Badkhal Rd, Ankheer (121012)',
      i5Price: 'Books or Funds',
      i5Btn: 'Donate Books',

      i6Tag: 'Children & Families',
      i6Title: 'Clothes & Toys Donation',
      i6Desc: 'Clean, usable clothes, dresses, school bags, and toys distributed to children from supported families.',
      i6Meta: 'Separate drive · drop off at Ankheer centre (121012)',
      i6Price: 'Clothes / Toys',
      i6Btn: 'Donate Items',

      i7Tag: 'Patient Aid',
      i7Title: 'Medical Equipment & Accessories',
      i7Desc: 'Hospital beds, wheelchairs, walking sticks, and essential medical accessories for needy patients.',
      i7Meta: 'Call or WhatsApp to request or donate equipment.',
      i7Price: 'Donate / Request',
      i7Btn: 'Enquire on WhatsApp',

      i8Tag: 'Skill Training · Lab',
      i8Title: 'Free Computer Classes',
      i8Desc: 'Hands-on desktop and smart-screen computer literacy classes for students at our Ankheer centre.',
      i8Meta: 'Basic IT, MS Office, Excel & typing',
      i8Btn: 'Enquire on WhatsApp',

      donateKicker: 'Direct Donation',
      donateTitle: 'Send your donation in two simple steps',
      donateLead: 'Transfer directly via Paytm to Krishan Adlakkha and send your screenshot on WhatsApp for confirmation and distribution photos.',
      step1Title: 'Pick an amount & transfer via Paytm',
      step1Desc: '₹500 per student, ₹900 per water tanker, ₹1,100 per ration kit, or any custom amount from ₹51+.',
      step2Title: 'Send screenshot on WhatsApp',
      step2Desc: 'Tap the green button to confirm directly with founder Krishan Adlakkha.',
      trustHeading: 'Where Your ₹ Goes & Registration',
      trust1: '₹1,100 → 1 family’s monthly Amavasya ration kit',
      trust2: '₹500 / mo → 1 student’s Nursery–12th coaching, auto & stationery',
      trust3: '₹900 → 1 full drinking water tanker in a slum area',
      trust4: 'Distribution photos shared directly on WhatsApp',
      trustReg: 'Registration, PAN & tax-receipt status — confirm directly with founder Krishan Adlakkha before transferring.',

      widgetTitle: 'Quick Donate',
      widgetLead: 'Choose an amount, copy the Paytm number, then send confirmation on WhatsApp.',
      labelAmount: '1. Choose Amount (INR)',
      chip500: '1 Student / mo',
      chip900: '1 Water Tanker',
      chip1100: '1 Ration Kit / mo',
      quickAlso: 'Quick picks:',
      amtHint: 'Enter any amount (₹51 or more, including ₹101, ₹501, ₹1,100, ₹2,100).',
      amtErrMsg: 'Please enter a whole rupee amount of ₹51 or more.',
      payLabel: 'Paytm Number',
      paySub: 'Krishan Adlakkha · Loria Pragatisheel Foundation',
      copyBtn: 'Copy',
      copiedBtn: 'Copied',
      copyOkPrefix: 'Copied Paytm: ',
      copyFailPrefix: 'Please copy manually: ',
      upiLabel: 'UPI ID',
      upiPayBtn: 'Pay via UPI App',
      qrLabel: 'Scan QR Code with any UPI / Paytm app',
      bankLabel: 'Bank Transfer Details',
      bankNote: 'Prefer bank transfer or QR code? Message on WhatsApp before sending.',
      waSendBtn: 'Send Screenshot on WhatsApp',
      widgetNote: 'This website does not collect card details or process payments directly.',

      causeRation: 'Monthly Ration Kit (Amavasya)',
      causeEdu: 'Free Education (Nursery–12th Student)',
      causeWater: 'Drinking Water Tanker',
      causeHaridwar: 'Haridwar Unclaimed Ashes Immersion',
      causeGeneral: 'General Seva Donation',

      pressKicker: 'Press & Awards',
      pressTitle: 'Featured in Faridabad press and honoured by institutions',
      pressSub: 'Click any clipping or certificate to view the full-size original photograph.',
      p1Pub: 'City News, Faridabad · 18 Sep 2026',
      p1Title: '35,000 kg of Grains Under ‘Ek Mutthi Daan’',
      p1Desc: 'Swami Gyananand Ji Maharaj handed over grain bags to Krishan Adlakkha, founder of Loria Foundation.',
      p2Pub: 'Navbharat Times · 28 Jul 2025',
      p2Title: 'Lost Granddaughter, Became Support for 4,000+',
      p2Desc: 'Reported 250 students in July 2025 (now 300+ enrolled), blood seva, library, and Haridwar immersion.',
      p3Pub: 'NBT Faridabad',
      p3Title: 'Digital Education for Children',
      p3Desc: 'Press report highlighting smart-screen classes and computer literacy sessions for local students.',
      awardsTitle: 'Key Honours & Certificates',
      awardsCount: 'Top 4 of 12 documented recognitions',
      awardsMoreShow: 'View all 12 honours',
      awardsMoreHide: 'Show fewer honours',

      aw1T: 'District Administration Faridabad', aw1S: 'Commendation · 15 Aug 2025',
      aw2T: 'Brahmkumaris (UN NGO)', aw2S: 'Humanitarian Service · 2026',
      aw3T: 'Red Cross Society Faridabad', aw3S: 'Blood Donation Camp · Jun 2026',
      aw4T: 'Padam Seva Puraskar 2025', aw4S: 'Yatharth Hospital & GCN',
      aw5T: 'Bharat Impact Excellence', aw5S: 'Metro Hospital · 2024',
      aw6T: 'Amrita Hospital, Faridabad', aw6S: 'Participation · Mar 2025',
      aw7T: 'Dr. O.P. Bhalla Foundation', aw7S: 'Appreciation · Manav Rachna',
      aw8T: 'Bharat Gaurav Ratna Samman', aw8S: 'Arunabha Welfare · Dec 2025',
      aw9T: 'Nanhi Udaan Honour', aw9S: 'Serve Humanity, Serve Nation',
      aw10T: 'World NGO Day 2025 Trophy', aw10S: 'Padam Seva Puraskar',
      aw11T: 'Global Confederation of NGOs', aw11S: 'Certificate of Appreciation',
      aw12T: 'Water Conservation Honour', aw12S: 'Faridabad Campaign · 2025',

      galKicker: 'Gallery',
      galTitle: 'More moments from classrooms & outreach',
      galSub: 'Every photo below is unique to the gallery — not repeated from the sections above.',
      fAll: 'All Photos',
      fEdu: 'Classrooms',
      fEvents: 'Events & Hospital',

      g2T: 'Stationery & Daily Lessons', g2S: 'Provided free to students',
      g4T: 'Dr. O.P. Bhalla Foundation Event', g4S: 'Community partnership',
      g5T: 'Public Felicitation', g5S: 'Community recognition',
      g6T: 'Volunteer Team Gathering', g6S: 'Faridabad recognition event',
      g7T: 'Hospital Patient Outreach', g7S: 'Meals & bedside care',
      g8T: 'Pediatric Ward Visit', g8S: 'Care for hospitalised children',

      faqKicker: 'FAQ',
      faqTitle: 'Common questions from donors & visitors',
      q1: 'How do I donate for a Ration Kit or Student?',
      a1: 'Send ₹1,100/month per ration kit (Amavasya distribution to 48 families) or ₹500/month per student (Nursery–12th coaching, auto transport, and stationery) via Paytm to Krishan Adlakkha, then share the screenshot on WhatsApp.',
      q2: 'How can I request emergency blood or become a donor?',
      a2: 'Call or WhatsApp our founder helpline at 98117 42701 directly with the patient’s blood group, hospital name, and units needed. Our volunteer network spans 17,000+ donors across 40+ groups.',
      q3: 'Can I confirm registration details before donating?',
      a3: 'Yes. Message founder Krishan Adlakkha on WhatsApp or visit our Ankheer, Badkhal Rd centre to review registration documents and confirm receipt details before transferring.',
      q4: 'What books are accepted at the Book Bank?',
      a4: 'School textbooks (Nursery–12th), competitive exam guides, notebooks, self-development books, and general reading material in usable condition. Drop them off at Mandir Vaishno Mata, Badkhal Rd, Ankheer, Faridabad 121012.',
      q5: 'Can I visit the centre in person?',
      a5: 'Yes, visitors are welcome at Mandir Vaishno Mata, Badkhal Rd, Ankheer, Faridabad 121012 (Mon–Sat, 3–6 PM). Please call beforehand so someone is available to walk you through the classes and Book Bank.',

      contactKicker: 'Contact',
      contactTitle: 'Visit or call our Ankheer, Faridabad centre',
      contactLead: 'Reach out for monthly donations, emergency blood support, book drop-offs, or to visit our classes.',
      cFounderRole: 'Founder · Paytm · Blood Helpline',
      cCoordRole: 'Coordinator',
      cAddrRole: 'Address',
      cAddrText: 'Mandir Vaishno Mata, Badkhal Rd, Ankheer, Faridabad, Haryana 121012',
      cTimingNote: 'Mon–Sat · 3:00 PM – 6:00 PM · Sunday Closed',
      cCall: 'Call',
      cWa: 'WhatsApp',
      mapLoadBtn: 'Load Interactive Map',
      mapOpenBtn: 'Open in Google Maps',

      formTitle: 'Send a Message on WhatsApp',
      formDesc: 'Fill this out to open a ready-to-send message directly on WhatsApp. Nothing is stored on any external server.',
      lblName: 'Full Name *',
      lblPhone: 'Mobile Number *',
      lblPurpose: 'Purpose',
      lblSendTo: 'Send To',
      lblMsg: 'Message (optional)',
      phName: 'Enter your name',
      phPhone: '10-digit number',
      phMsg: 'Preferred visit date, blood group, book count, or occasion details...',
      optRation: 'Donate Ration Kit (₹1,100/mo)',
      optEdu: 'Donate Student (₹500/mo)',
      optWater: 'Donate Water Tanker (₹900)',
      optBlood: 'Emergency Blood / Become Donor',
      optHaridwar: 'Haridwar Immersion',
      optBooks: 'Donate Books',
      optClothes: 'Donate Clothes & Toys',
      optMedical: 'Medical Equipment / Accessories',
      optVisit: 'Visit / Volunteer',
      optToKrishan: 'Krishan Adlakkha (Founder)',
      optToPran: 'Pran Sharma (Coordinator)',
      formBtn: 'Open Message in WhatsApp',
      formPrivacy: 'Used only inside WhatsApp to reply to your enquiry.',

      footerDesc: 'Serving 48 families, 300+ students, and unclaimed souls across Faridabad since 2014 in loving memory of Loria.',
      footerNavHead: 'Quick Links',
      footerContactHead: 'Centre & Contact',
      footerCopy: '© 2026 Loria Pragatisheel Foundation, Faridabad',
      privacyLink: 'Privacy Policy',
      donationLink: 'Donation Policy',

      privacyTitle: 'Privacy Policy',
      priv1: 'This website does not run advertising networks or sell visitor information.',
      priv2: 'Form inputs open directly in WhatsApp and are not saved on any external server.',
      priv3: 'Third-party embeds (Google Fonts, and Google Maps only when you click Load Map) load from Google servers under Google’s privacy policy.',
      priv4: 'Card details and payment credentials are never collected on this site.',

      donationPolicyTitle: 'Donation Policy',
      don1: 'Contributions support monthly ration kits, Nursery–12th schooling, blood seva, drinking water tankers, Haridwar ashes immersion, and the open book bank.',
      don2: 'Before transferring, you may contact founder Krishan Adlakkha to confirm registration documents, PAN, and receipt status.',
      don3: 'Share your payment screenshot on WhatsApp for confirmation and distribution photo updates.',
      don4: 'For accidental or duplicate transfers, contact the foundation promptly with your transaction reference number so the team can verify and resolve it.',

      mobileCall: 'Call',
      mobileWa: 'WhatsApp',
      mobileDonate: 'Donate'
    },
    hi: {
      pageTitle: 'लोरिया प्रगतिशील फ़ाउंडेशन | अनखीर, फ़रीदाबाद',
      metaDesc: 'लोरिया प्रगतिशील फ़ाउंडेशन, बड़खल रोड, अनखीर, फ़रीदाबाद (121012): 48 परिवारों को मासिक राशन, 300+ बच्चों को मुफ़्त शिक्षा (नर्सरी–12वीं), रक्तदान सेवा, पानी टैंकर और हरिद्वार सेवा।',
      skipLink: 'मुख्य सामग्री पर जाएँ',
      topBarAddr: 'अनखीर, बड़खल रोड, फ़रीदाबाद',
      topBarHelpline: 'हेल्पलाइन:',
      brandSub: 'फ़रीदाबाद · 2014 से',

      navStory: 'हमारी कहानी',
      navInitiatives: 'हमारे काम',
      navPress: 'प्रेस व सम्मान',
      navGallery: 'गैलरी',
      navFaq: 'सवाल',
      navContact: 'संपर्क',
      navDonate: 'दान करें',

      heroMeta: 'बड़खल रोड, अनखीर, फ़रीदाबाद · 26 जून 2014 से',
      heroTitle: '10 वर्षीय लोरिया की याद में — 48 परिवारों को राशन और 300+ बच्चों को मुफ़्त शिक्षा',
      heroTag: '“खून की कमी से पोती को गंवाया, 4 हज़ार का बने सहारा” — नवभारत टाइम्स',
      heroLead: '2014 में समय पर खून न मिलने से 10 साल की लोरिया के निधन के बाद दादा कृष्ण अदलक्खा ने इसे सेवा में बदल दिया। आज बड़खल रोड, अनखीर केंद्र से आठ नियमित सेवाएँ चलती हैं।',
      heroCtaPrimary: 'अभी दान करें',
      heroCtaSecondary: 'हमारा काम देखें',

      stat1Label: 'मुफ़्त शिक्षा प्राप्त कर रहे बच्चे',
      stat1Sub: 'नर्सरी–12वीं · ऑटो व स्टेशनरी सहित',
      stat2Num: '48 परिवार',
      stat2Label: 'मासिक अमावस्या राशन',
      stat2Sub: 'विधवा माताएँ व असहाय परिवार',
      stat3Num: '4,000+ जीवन',
      stat3Label: 'रक्तदान सहायता',
      stat3Sub: '40+ समूहों में 17,000+ स्वयंसेवक',
      stat4Num: '5,000+ आत्माएँ',
      stat4Label: 'हरिद्वार अस्थि विसर्जन',
      stat4Sub: '2019 से लावारिस अस्थियों की सेवा',

      storyKicker: 'हमारी कहानी',
      storyTitle: 'एक परिवार के दुख से फ़रीदाबाद के लिए रोज़ का सहारा',
      storyP1: 'जून 2014 में फ़रीदाबाद के व्यवसायी कृष्ण अदलक्खा ने ब्लड कैंसर और समय पर खून न मिलने के कारण अपनी 10 वर्षीय पोती लोरिया को खो दिया। इसके बाद उन्होंने रक्तदान नेटवर्क शुरू किया जो अब 17,000+ स्वयंसेवकों को जोड़ता है और 4,000+ मरीज़ों की मदद कर चुका है (नवभारत टाइम्स फ़रीदाबाद, 28 जुलाई 2025)।',
      storyP2: 'यही रक्तदान हेल्पलाइन आगे चलकर बड़खल रोड, अनखीर, फ़रीदाबाद में लोरिया प्रगतिशील फ़ाउंडेशन बनी, जहाँ आठ नियमित सामुदायिक सेवाएँ चलती हैं।',
      quoteSource: '— नवभारत टाइम्स, फ़रीदाबाद टाइम्स (28 जुलाई 2025)',
      memorialTitle: 'लोरिया की मधुर स्मृति में',
      memorialSub: '26 जून 2014 — हमारी प्रेरणा',
      teamLine: 'नेतृत्व: कृष्ण अदलक्खा (संस्थापक), प्राण शर्मा (समन्वयक), कविता अदलक्खा और फ़रीदाबाद के 25–30 स्थानीय स्वयंसेवक।',
      aboutUsKicker: 'हमारे बारे में',
      aboutUsTitle: '‘लोरिया’ नाम का अर्थ और हमारा मिशन',
      aboutUsText: '‘लोरिया’ नाम में “लो” का अर्थ है ज्योति (लौ) और “रिया” का अर्थ है लक्ष्मी — दक्षिण भारत में पाया जाने वाला एक वृक्ष, जो प्रकाश, विकास और समृद्धि का प्रतीक है। लोरिया की स्मृति में संचालित लोरिया प्रगतिशील रिसर्च एंड डेवलपमेंट फ़ाउंडेशन, 300+ ज़रूरतमंद बच्चों को मुफ़्त शिक्षा और परिवहन सहायता देकर सकारात्मक बदलाव लाने का कार्य कर रहा है। शिक्षा के साथ-साथ फ़ाउंडेशन 48 एकल-आय वाली महिलाओं के परिवारों को हर महीने मुफ़्त राशन उपलब्ध कराता है। आर्थिक रूप से कमज़ोर और झुग्गी बस्तियों को सशक्त बनाते हुए यह जीवन स्तर सुधारने, अवसर पैदा करने और उज्ज्वल भविष्य के निर्माण के लिए प्रयासरत है।',
      objKicker: 'हमारे उद्देश्य',
      objTitle: 'करुणा, समानता और सबके लिए सम्मान',
      objText: 'हमारा फ़ाउंडेशन मुफ़्त शिक्षा, परिवहन, किताबों, लाइब्रेरी सुविधा, स्वास्थ्य सहायता, साफ़ पीने के पानी, राशन सहायता, वस्त्र वितरण तथा विधवा और एकल-आय वाली महिलाओं के सहयोग के माध्यम से वंचित समुदायों के उत्थान के लिए समर्पित है। इसके अतिरिक्त हम 24 घंटे आपातकालीन रक्तदान सेवा और लावारिस व्यक्तियों के सम्मानजनक अंतिम संस्कार की व्यवस्था करते हैं, जिससे करुणा, समानता और मानव गरिमा को बढ़ावा मिले।',

      initKicker: 'हमारे काम',
      initTitle: 'दो प्रमुख मासिक सेवाएँ और छह वर्षभर चलने वाले कार्य',
      initSub: 'हर कार्यक्रम बड़खल रोड, अनखीर केंद्र से तय समय पर चलाया जाता है।',

      i1Tag: 'प्रमुख · अमावस्या',
      i1Title: 'राशन वितरण',
      i1Desc: 'हर अमावस्या पर 48 ज़रूरतमंद परिवारों को सूखे राशन की किट वितरित की जाती है।',
      i1B1: 'विधवा माताएँ या वे घर जहाँ कमाने वाले सदस्य बिस्तर पर हैं और बच्चे स्कूल जाते हैं।',
      i1B2: 'आटा, अनाज, दालें और महीने का ज़रूरी राशन सामान।',
      i1B3: 'महीने में एक बार अमावस्या पर व्यक्तिगत रूप से वितरण।',
      i1Unit: '/ किट / माह',
      i1Goal: '48 मासिक दानदाताओं की आवश्यकता',
      i1Btn: '₹1,100 दान करें',

      i2Tag: 'प्रमुख · नर्सरी–12वीं',
      i2Title: 'मुफ़्त शिक्षा (नर्सरी से 12वीं कक्षा)',
      i2Desc: 'बड़खल रोड, अनखीर शिक्षण केंद्र में 300+ बच्चों को निःशुल्क शिक्षा सहायता।',
      i2B1: 'आस-पास की बस्तियों से रोज़ाना मुफ़्त ऑटो-रिक्शा आना-जाना।',
      i2B2: 'साल भर कॉपियाँ, पेन और परीक्षा स्टेशनरी मुफ़्त।',
      i2B3: 'केंद्र की लैब में बुनियादी कंप्यूटर शिक्षा।',
      i2Unit: '/ छात्र / माह',
      i2Goal: '300 मासिक दानदाताओं की आवश्यकता',
      i2Btn: '₹500 दान करें',

      ibBadge: 'स्थापना सेवा · 2014 से',
      ibStat: '4,000+ जीवन',
      ibBannerText: 'फ़रीदाबाद और NCR में 40+ रक्त समूहों और 17,000+ स्वयंसेवकों के साथ आपातकालीन रक्तदान समन्वय।',
      ibTag: 'आपातकालीन · रक्तदान हेल्पलाइन',
      ibTitle: 'रक्तदान सेवा',
      ibDesc: 'हमारा मूल उद्देश्य: तुरंत खून की ज़रूरत वाले मरीज़ों को स्वयंसेवी रक्तदाताओं से जोड़ना।',
      ibMeta: 'तुरंत खून चाहिए या रक्तदाता बनना चाहते हैं? सीधे संपर्क करें।',
      ibCallBtn: 'हेल्पलाइन कॉल',
      ibWaBtn: 'WhatsApp',

      i3Tag: 'वर्षभर',
      i3Title: 'पीने के पानी के टैंकर',
      i3Desc: 'बिना पाइपलाइन वाली फ़रीदाबाद की बस्तियों में साफ़ पीने के पानी की आपूर्ति।',
      i3Meta: 'गर्मियों में अधिक फेरे · किसी भी तिथि पर बुक करें',
      i3Price: '₹900 / टैंकर',
      i3Btn: '₹900 दान करें',

      i4Tag: 'हरिद्वार · 2019 से',
      i4Title: 'लावारिस अस्थि विसर्जन',
      i4Desc: 'फ़रीदाबाद के श्मशान घाटों से लावारिस अस्थियों का हर महीने हरिद्वार में विधि-विधान से विसर्जन।',
      i4Meta: 'अब तक 5,000+ अस्थियों का विसर्जन',
      i4Price: 'इच्छानुसार राशि',
      i4Btn: 'दान करें',

      i5Tag: 'खुली लाइब्रेरी',
      i5Title: 'पुस्तक संग्रह एवं वितरण',
      i5Desc: 'छात्रों व पाठकों के लिए नर्सरी–12वीं की किताबें, प्रतियोगी गाइड और सामान्य पुस्तकें मुफ़्त।',
      i5Meta: 'बड़खल रोड, अनखीर (121012) जमा करें',
      i5Price: 'किताबें या राशि',
      i5Btn: 'किताबें दान करें',

      i6Tag: 'बच्चे व परिवार',
      i6Title: 'कपड़े व खिलौने दान',
      i6Desc: 'ज़रूरतमंद बच्चों और परिवारों के लिए साफ़ व पहनने योग्य कपड़े, स्कूल बैग और खिलौनों का अलग वितरण।',
      i6Meta: 'अलग अभियान · अनखीर केंद्र (121012) पर जमा करें',
      i6Price: 'कपड़े / खिलौने',
      i6Btn: 'सामान दान करें',

      i7Tag: 'रोगी सहायता',
      i7Title: 'मेडिकल उपकरण व सामग्री',
      i7Desc: 'ज़रूरतमंद मरीज़ों के लिए हॉस्पिटल बेड, व्हीलचेयर, वॉकिंग स्टिक व ज़रूरी मेडिकल सहायक उपकरण।',
      i7Meta: 'उपकरण दान करने या मँगवाने हेतु कॉल/WhatsApp करें।',
      i7Price: 'दान / अनुरोध',
      i7Btn: 'WhatsApp पर पूछें',

      i8Tag: 'कौशल प्रशिक्षण · लैब',
      i8Title: 'मुफ़्त कंप्यूटर कक्षाएँ',
      i8Desc: 'अनखीर केंद्र की लैब में छात्रों के लिए डेस्कटॉप और स्मार्ट स्क्रीन पर व्यावहारिक कंप्यूटर शिक्षा।',
      i8Meta: 'बेसिक IT, MS Office, Excel व टाइपिंग',
      i8Btn: 'WhatsApp पर पूछें',

      donateKicker: 'सीधा दान',
      donateTitle: 'दो आसान कदमों में अपना दान भेजें',
      donateLead: 'सीधे Paytm द्वारा कृष्ण अदलक्खा को राशि भेजें और WhatsApp पर स्क्रीनशॉट भेजकर पुष्टि व फ़ोटो अपडेट प्राप्त करें।',
      step1Title: 'राशि चुनें और Paytm से भेजें',
      step1Desc: 'छात्र ₹500, पानी टैंकर ₹900, राशन किट ₹1,100 या ₹51+ की अपनी इच्छानुसार राशि।',
      step2Title: 'WhatsApp पर स्क्रीनशॉट भेजें',
      step2Desc: 'नीचे हरा बटन दबाकर सीधे संस्थापक कृष्ण अदलक्खा से पुष्टि करें।',
      trustHeading: 'आपका पैसा कहाँ जाता है व पंजीकरण',
      trust1: '₹1,100 → 1 परिवार की मासिक अमावस्या राशन किट',
      trust2: '₹500 / माह → 1 छात्र की नर्सरी–12वीं शिक्षा, ऑटो व स्टेशनरी',
      trust3: '₹900 → झुग्गी बस्ती में 1 पूरा पीने के पानी का टैंकर',
      trust4: 'वितरण की फ़ोटो सीधे WhatsApp पर साझा की जाती हैं',
      trustReg: 'पंजीकरण, PAN और रसीद की स्थिति — ट्रांसफ़र से पहले सीधे संस्थापक कृष्ण अदलक्खा से पुष्टि करें।',

      widgetTitle: 'त्वरित दान',
      widgetLead: 'राशि चुनें, Paytm नंबर कॉपी करें, फिर WhatsApp पर पुष्टि भेजें।',
      labelAmount: '1. राशि चुनें (₹)',
      chip500: '1 छात्र / माह',
      chip900: '1 पानी टैंकर',
      chip1100: '1 राशन किट / माह',
      quickAlso: 'अन्य राशि:',
      amtHint: '₹51 या उससे अधिक की कोई भी राशि लिखें (जैसे ₹101, ₹501, ₹1,100, ₹2,100)।',
      amtErrMsg: 'कृपया ₹51 या उससे अधिक की पूर्ण राशि (बिना दशमलव) दर्ज करें।',
      payLabel: 'Paytm नंबर',
      paySub: 'कृष्ण अदलक्खा · लोरिया प्रगतिशील फ़ाउंडेशन',
      copyBtn: 'कॉपी',
      copiedBtn: 'कॉपी हुआ',
      copyOkPrefix: 'Paytm नंबर कॉपी हुआ: ',
      copyFailPrefix: 'कृपया मैन्युअल रूप से कॉपी करें: ',
      upiLabel: 'UPI आईडी',
      upiPayBtn: 'UPI ऐप से भुगतान करें',
      qrLabel: 'किसी भी UPI / Paytm ऐप से QR स्कैन करें',
      bankLabel: 'बैंक ट्रांसफ़र विवरण',
      bankNote: 'बैंक ट्रांसफ़र या QR कोड के लिए भेजने से पहले WhatsApp पर संदेश करें।',
      waSendBtn: 'WhatsApp पर स्क्रीनशॉट भेजें',
      widgetNote: 'यह वेबसाइट कार्ड विवरण नहीं लेती और सीधे भुगतान प्रोसेस नहीं करती।',

      causeRation: 'मासिक राशन किट (अमावस्या)',
      causeEdu: 'मुफ़्त शिक्षा (नर्सरी–12वीं छात्र)',
      causeWater: 'पीने के पानी का टैंकर',
      causeHaridwar: 'हरिद्वार लावारिस अस्थि विसर्जन',
      causeGeneral: 'सामान्य सेवा दान',

      pressKicker: 'प्रेस व सम्मान',
      pressTitle: 'फ़रीदाबाद प्रेस में प्रकाशित और संस्थाओं द्वारा सम्मानित',
      pressSub: 'पूरी मूल फ़ोटो देखने के लिए किसी भी अख़बार कटिंग या प्रमाणपत्र पर क्लिक करें।',
      p1Pub: 'सिटी न्यूज़, फ़रीदाबाद · 18 सितम्बर 2026',
      p1Title: '‘एक मुट्ठी दान’ के तहत 35,000 किलो अनाज',
      p1Desc: 'स्वामी ज्ञानानंद जी महाराज ने लोरिया फ़ाउंडेशन के संस्थापक कृष्ण अदलक्खा को अनाज के बैग सौंपे।',
      p2Pub: 'नवभारत टाइम्स · 28 जुलाई 2025',
      p2Title: 'पोती को गंवाया, 4 हज़ार+ का बने सहारा',
      p2Desc: 'जुलाई 2025 में 250 छात्र दर्ज थे (अब 300+), रक्तदान, लाइब्रेरी और हरिद्वार सेवा का उल्लेख।',
      p3Pub: 'नवभारत टाइम्स फ़रीदाबाद',
      p3Title: 'बच्चों के लिए डिजिटल शिक्षा',
      p3Desc: 'स्मार्ट-स्क्रीन कक्षाओं और कंप्यूटर शिक्षा पर आधारित अख़बार रिपोर्ट।',
      awardsTitle: 'प्रमुख सम्मान व प्रमाणपत्र',
      awardsCount: '12 में से प्रमुख 4 सम्मान',
      awardsMoreShow: 'सभी 12 सम्मान देखें',
      awardsMoreHide: 'कम सम्मान दिखाएँ',

      aw1T: 'ज़िला प्रशासन फ़रीदाबाद', aw1S: 'प्रशंसा पत्र · 15 अगस्त 2025',
      aw2T: 'ब्रह्मकुमारीज़ (UN NGO)', aw2S: 'मानव सेवा सम्मान · 2026',
      aw3T: 'रेड क्रॉस सोसाइटी फ़रीदाबाद', aw3S: 'रक्तदान शिविर · जून 2026',
      aw4T: 'पद्म सेवा पुरस्कार 2025', aw4S: 'यथार्थ अस्पताल व GCN',
      aw5T: 'भारत इम्पैक्ट एक्सीलेंस', aw5S: 'मेट्रो अस्पताल · 2024',
      aw6T: 'अमृता अस्पताल, फ़रीदाबाद', aw6S: 'सहभागिता · मार्च 2025',
      aw7T: 'डॉ. ओ.पी. भल्ला फ़ाउंडेशन', aw7S: 'सम्मान · मानव रचना',
      aw8T: 'भारत गौरव रत्न सम्मान', aw8S: 'अरुणाभ वेलफ़ेयर · दिसम्बर 2025',
      aw9T: 'नन्ही उड़ान सम्मान', aw9S: 'मानव सेवा ही राष्ट्र सेवा',
      aw10T: 'वर्ल्ड एनजीओ डे 2025 ट्रॉफी', aw10S: 'पद्म सेवा पुरस्कार',
      aw11T: 'ग्लोबल कॉन्फ़ेडरेशन ऑफ़ NGOs', aw11S: 'प्रशंसा प्रमाणपत्र',
      aw12T: 'जल संरक्षण सम्मान', aw12S: 'फ़रीदाबाद अभियान · 2025',

      galKicker: 'गैलरी',
      galTitle: 'कक्षाओं और सेवा कार्यों की कुछ और झलकियाँ',
      galSub: 'यहाँ केवल वे फ़ोटो हैं जो ऊपर के सेक्शन में दोहराई नहीं गई हैं।',
      fAll: 'सभी फ़ोटो',
      fEdu: 'कक्षाएँ',
      fEvents: 'कार्यक्रम व अस्पताल',

      g2T: 'स्टेशनरी और दैनिक पढ़ाई', g2S: 'छात्रों को निःशुल्क उपलब्ध',
      g4T: 'डॉ. ओ.पी. भल्ला फ़ाउंडेशन कार्यक्रम', g4S: 'सामुदायिक सहयोग',
      g5T: 'सार्वजनिक सम्मान समारोह', g5S: 'सामुदायिक पहचान',
      g6T: 'स्वयंसेवक टीम सम्मेलन', g6S: 'फ़रीदाबाद सम्मान समारोह',
      g7T: 'अस्पताल रोगी सहायता', g7S: 'भोजन व देखभाल सेवा',
      g8T: 'बाल चिकित्सा वार्ड भेंट', g8S: 'भर्ती बच्चों के लिए सहायता',

      faqKicker: 'सामान्य प्रश्न',
      faqTitle: 'दानदाताओं और आगंतुकों के ज़रूरी सवाल',
      q1: 'राशन किट या छात्र के लिए दान कैसे करें?',
      a1: 'राशन किट ₹1,100/माह (48 परिवारों को अमावस्या पर) या छात्र ₹500/माह (नर्सरी–12वीं शिक्षा, ऑटो व स्टेशनरी) Paytm द्वारा कृष्ण अदलक्खा को भेजें और स्क्रीनशॉट WhatsApp पर साझा करें।',
      q2: 'आपातकालीन रक्त के लिए कैसे संपर्क करें या रक्तदाता कैसे बनें?',
      a2: 'सीधे हेल्पलाइन 98117 42701 पर कॉल या WhatsApp करें और मरीज़ का ब्लड ग्रुप, अस्पताल का नाम और ज़रूरी यूनिट बताएं। हमारा नेटवर्क 40+ समूहों में 17,000+ स्वयंसेवकों से जुड़ा है।',
      q3: 'क्या दान से पहले पंजीकरण की जानकारी देख सकते हैं?',
      a3: 'हाँ। ट्रांसफ़र से पहले आप WhatsApp पर संस्थापक कृष्ण अदलक्खा से संपर्क कर सकते हैं या बड़खल रोड, अनखीर केंद्र आकर दस्तावेज़ व रसीद की स्थिति जान सकते हैं।',
      q4: 'बुक बैंक में कौन-सी किताबें दे सकते हैं?',
      a4: 'नर्सरी–12वीं की पाठ्यपुस्तकें, प्रतियोगी परीक्षा गाइड, कॉपियाँ और सामान्य पठन सामग्री अच्छी स्थिति में मंदिर वैष्णो माता, बड़खल रोड, अनखीर, फ़रीदाबाद 121012 में जमा की जा सकती हैं।',
      q5: 'क्या केंद्र पर व्यक्तिगत रूप से आ सकते हैं?',
      a5: 'जी हाँ, मंदिर वैष्णो माता, बड़खल रोड, अनखीर, फ़रीदाबाद 121012 (सोम–शनि, दोपहर 3–6 बजे) में आपका स्वागत है। आने से पहले कृपया कॉल कर लें।',

      contactKicker: 'संपर्क',
      contactTitle: 'अनखीर, फ़रीदाबाद केंद्र पर मिलें या कॉल करें',
      contactLead: 'मासिक दान, आपातकालीन रक्त सहायता, किताबें जमा करने या कक्षा देखने के लिए संपर्क करें।',
      cFounderRole: 'संस्थापक · Paytm · रक्तदान हेल्पलाइन',
      cCoordRole: 'समन्वयक',
      cAddrRole: 'पता',
      cAddrText: 'मंदिर वैष्णो माता, बड़खल रोड, अनखीर, फ़रीदाबाद, हरियाणा 121012',
      cTimingNote: 'सोम–शनि · दोपहर 3:00 – शाम 6:00 · रविवार बंद',
      cCall: 'कॉल',
      cWa: 'WhatsApp',
      mapLoadBtn: 'नक़्शा लोड करें',
      mapOpenBtn: 'Google Maps में खोलें',

      formTitle: 'WhatsApp पर संदेश भेजें',
      formDesc: 'यह फ़ॉर्म भरते ही WhatsApp पर संदेश तैयार खुल जाएगा। कोई भी जानकारी किसी बाहरी सर्वर पर सेव नहीं होती।',
      lblName: 'पूरा नाम *',
      lblPhone: 'मोबाइल नंबर *',
      lblPurpose: 'उद्देश्य',
      lblSendTo: 'किसे भेजें',
      lblMsg: 'संदेश (वैकल्पिक)',
      phName: 'अपना नाम लिखें',
      phPhone: '10 अंकों का नंबर',
      phMsg: 'भेंट की तारीख़, ब्लड ग्रुप, किताबों की संख्या या अन्य विवरण...',
      optRation: 'राशन किट दान (₹1,100/माह)',
      optEdu: 'छात्र शिक्षा दान (₹500/माह)',
      optWater: 'पानी टैंकर दान (₹900)',
      optBlood: 'आपातकालीन रक्त / रक्तदाता बनें',
      optHaridwar: 'हरिद्वार अस्थि विसर्जन',
      optBooks: 'किताबें दान करें',
      optClothes: 'कपड़े व खिलौने दान करें',
      optMedical: 'मेडिकल उपकरण व सामग्री',
      optVisit: 'केंद्र भेंट / स्वयंसेवा',
      optToKrishan: 'कृष्ण अदलक्खा (संस्थापक)',
      optToPran: 'प्राण शर्मा (समन्वयक)',
      formBtn: 'WhatsApp में संदेश खोलें',
      formPrivacy: 'सिर्फ़ WhatsApp पर आपके संदेश का उत्तर देने के लिए उपयोग।',

      footerDesc: 'लोरिया की मधुर स्मृति में 2014 से फ़रीदाबाद के 48 परिवारों, 300+ छात्रों और लावारिस आत्माओं की सेवा।',
      footerNavHead: 'त्वरित लिंक',
      footerContactHead: 'केंद्र व संपर्क',
      footerCopy: '© 2026 लोरिया प्रगतिशील फ़ाउंडेशन, फ़रीदाबाद',
      privacyLink: 'गोपनीयता नीति',
      donationLink: 'दान नीति',

      privacyTitle: 'गोपनीयता नीति',
      priv1: 'यह वेबसाइट कोई विज्ञापन नेटवर्क नहीं चलाती और न ही किसी विज़िटर की जानकारी बेचती है।',
      priv2: 'फ़ॉर्म की जानकारी सीधे WhatsApp में खुलती है और किसी बाहरी सर्वर पर सेव नहीं होती।',
      priv3: 'थर्ड-पार्टी सेवाएँ (Google Fonts, और नक़्शा लोड करने पर Google Maps) Google के सर्वर से लोड होती हैं।',
      priv4: 'इस साइट पर कार्ड विवरण या भुगतान जानकारी कभी नहीं माँगी जाती।',

      donationPolicyTitle: 'दान नीति',
      don1: 'आपका योगदान मासिक राशन किट, नर्सरी–12वीं शिक्षा, रक्तदान सेवा, पानी टैंकर, हरिद्वार अस्थि विसर्जन और बुक बैंक में लगता है।',
      don2: 'ट्रांसफ़र से पहले आप संस्थापक कृष्ण अदलक्खा से पंजीकरण दस्तावेज़, PAN और रसीद की स्थिति जान सकते हैं।',
      don3: 'पुष्टि और वितरण फ़ोटो अपडेट के लिए भुगतान का स्क्रीनशॉट WhatsApp पर साझा करें।',
      don4: 'गलत या दोहरे ट्रांसफ़र की स्थिति में ट्रांज़ैक्शन रेफ़रेंस नंबर सहित तुरंत फ़ाउंडेशन से संपर्क करें।',

      mobileCall: 'कॉल',
      mobileWa: 'WhatsApp',
      mobileDonate: 'दान करें'
    }
  };

  const CAUSE_KEY_MAP = Object.freeze({
    ration: 'causeRation',
    edu: 'causeEdu',
    water: 'causeWater',
    haridwar: 'causeHaridwar',
    general: 'causeGeneral'
  });

  /* Body Scroll Lock Counter (class-based — avoids inline style mutation) */
  let scrollLocks = 0;
  function setScrollLock(lock) {
    scrollLocks = Math.max(0, scrollLocks + (lock ? 1 : -1));
    document.body.classList.toggle('scroll-locked', scrollLocks > 0);
  }

  /* Security & Validation Helpers */
  const CTRL_AND_BIDI_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F\u200E\u200F\u202A-\u202E\u2066-\u2069]/g;
  function sanitizeText(str, maxLen) {
    const cleaned = String(str ?? '').replace(CTRL_AND_BIDI_RE, '').trim();
    return maxLen ? cleaned.slice(0, maxLen) : cleaned;
  }

  function isSafeHttpsUrl(str) {
    if (!str || typeof str !== 'string') return false;
    try {
      const parsed = new URL(str);
      return parsed.protocol === 'https:';
    } catch {
      return false;
    }
  }

  function isSafeMapUrl(str) {
    if (!isSafeHttpsUrl(str)) return false;
    try {
      const parsed = new URL(str);
      return (parsed.hostname === 'maps.google.com' || parsed.hostname === 'www.google.com')
        && parsed.pathname.startsWith('/maps');
    } catch {
      return false;
    }
  }

  function isSafeQrSrc(str) {
    if (!str || typeof str !== 'string') return false;
    if (/^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(str)) return true;
    if (/^assets\/images\/[A-Za-z0-9._/-]+\.(?:png|jpe?g|webp)$/i.test(str) && !str.includes('..')) return true;
    return isSafeHttpsUrl(str);
  }

  function isSafeEmail(str) {
    return typeof str === 'string' && /^[^\s@<>()]+@[^\s@<>()]+\.[^\s@<>()]{2,}$/.test(str);
  }

  function isSafeUpiId(str) {
    return typeof str === 'string' && /^[a-zA-Z0-9._-]{2,64}@[a-zA-Z0-9]{2,32}$/.test(str);
  }

  function makeExternalLink(href, label) {
    const a = document.createElement('a');
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = label;
    return a;
  }

  /* Accessible Focus Trap for Drawers / Modals / Lightbox */
  const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  function trapFocus(container, e) {
    if (e.key !== 'Tab' || !container) return;
    const nodes = Array.from(container.querySelectorAll(FOCUSABLE)).filter((el) => el.offsetParent !== null);
    if (!nodes.length) return;
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  /* Optional Single-File Bundle Image Hydration Helper (private frozen copy) */
  let MEDIA_MAP = null;
  if (window.__LORIA_MEDIA__ && typeof window.__LORIA_MEDIA__ === 'object') {
    const copy = Object.create(null);
    for (const [k, v] of Object.entries(window.__LORIA_MEDIA__)) {
      if (typeof v === 'string' && /^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(v)) {
        copy[k] = v;
      }
    }
    MEDIA_MAP = Object.freeze(copy);
    try { delete window.__LORIA_MEDIA__; } catch { window.__LORIA_MEDIA__ = undefined; }
  }

  function hydrateImg(img) {
    if (!MEDIA_MAP || !img) return;
    const key = img.getAttribute('data-lp-src');
    if (key && Object.hasOwn(MEDIA_MAP, key) && img.getAttribute('src') !== MEDIA_MAP[key]) {
      img.src = MEDIA_MAP[key];
      img.removeAttribute('data-lp-src');
    }
  }
  function resolveFullSrc(path) {
    if (!MEDIA_MAP || typeof path !== 'string') return path;
    return Object.hasOwn(MEDIA_MAP, path) ? MEDIA_MAP[path] : path;
  }

  if (MEDIA_MAP) {
    const lazyImgs = Array.from(document.querySelectorAll('img[data-lp-src]'));
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            hydrateImg(entry.target);
            obs.unobserve(entry.target);
          }
        });
      }, { rootMargin: '300px 0px' });
      lazyImgs.forEach((img) => {
        if (img.getAttribute('loading') === 'eager') {
          hydrateImg(img);
        } else {
          io.observe(img);
        }
      });
    } else {
      lazyImgs.forEach(hydrateImg);
    }
  }

  /* Apply optional SITE_CONFIG details using safe DOM APIs (zero innerHTML) */
  function appendLabeledRow(parent, label, value) {
    const row = document.createElement('div');
    const strong = document.createElement('strong');
    strong.textContent = label + ' ';
    row.appendChild(strong);
    row.appendChild(document.createTextNode(String(value)));
    parent.appendChild(row);
  }

  function hydrateConfigSlots() {
    const metaDescEl = document.querySelector('meta[name="description"]');
    if (isSafeHttpsUrl(SITE_CONFIG.canonicalUrl)) {
      let canon = document.querySelector('link[rel="canonical"]');
      if (!canon) {
        canon = document.createElement('link');
        canon.rel = 'canonical';
        document.head.appendChild(canon);
      }
      canon.href = SITE_CONFIG.canonicalUrl;
    }

    const dynamicTrust = document.getElementById('trustDynamic');
    if (dynamicTrust) {
      const frag = document.createDocumentFragment();
      if (SITE_CONFIG.regNumber) appendLabeledRow(frag, 'Reg. No.:', SITE_CONFIG.regNumber);
      if (SITE_CONFIG.panNumber) appendLabeledRow(frag, 'PAN:', SITE_CONFIG.panNumber);
      if (SITE_CONFIG.darpanId) appendLabeledRow(frag, 'NGO Darpan:', SITE_CONFIG.darpanId);
      if (SITE_CONFIG.tax80G) appendLabeledRow(frag, '80G / 12A:', SITE_CONFIG.tax80G);
      if (frag.childNodes.length) {
        dynamicTrust.replaceChildren(frag);
        dynamicTrust.hidden = false;
      }
    }

    const qrSlot = document.getElementById('payQrSlot');
    if (qrSlot && isSafeQrSrc(SITE_CONFIG.qrImage)) {
      const img = document.getElementById('payQrImg') || qrSlot.querySelector('img');
      if (img) img.src = SITE_CONFIG.qrImage;
      qrSlot.hidden = false;
    }

    const upiBox = document.getElementById('upiDirectBox');
    const upiPayLink = document.getElementById('upiPayBtn');
    if (upiBox && isSafeUpiId(SITE_CONFIG.upiId)) {
      const upiIdText = document.getElementById('upiIdText');
      if (upiIdText) upiIdText.textContent = SITE_CONFIG.upiId;
      if (upiPayLink) upiPayLink.hidden = false;
      upiBox.hidden = false;
    }

    const bankBox = document.getElementById('bankDetailsBox');
    if (bankBox && SITE_CONFIG.bankAccountNumber && SITE_CONFIG.bankIfsc) {
      const content = bankBox.querySelector('.bank-details-content');
      if (content) {
        const frag = document.createDocumentFragment();
        if (SITE_CONFIG.bankAccountName) {
          const nameEl = document.createElement('strong');
          nameEl.textContent = SITE_CONFIG.bankAccountName;
          frag.appendChild(nameEl);
          frag.appendChild(document.createElement('br'));
        }
        if (SITE_CONFIG.bankName) {
          frag.appendChild(document.createTextNode(SITE_CONFIG.bankName));
          frag.appendChild(document.createElement('br'));
        }
        frag.appendChild(document.createTextNode('A/C: '));
        const acEl = document.createElement('strong');
        acEl.textContent = SITE_CONFIG.bankAccountNumber;
        frag.appendChild(acEl);
        frag.appendChild(document.createTextNode(' · IFSC: '));
        const ifscEl = document.createElement('strong');
        ifscEl.textContent = SITE_CONFIG.bankIfsc;
        frag.appendChild(ifscEl);
        content.replaceChildren(frag);
        bankBox.hidden = false;
      }
    }

    const emailLink = document.getElementById('footerEmailLink');
    if (emailLink && isSafeEmail(SITE_CONFIG.email)) {
      emailLink.href = `mailto:${encodeURIComponent(SITE_CONFIG.email).replace('%40', '@')}`;
      emailLink.textContent = SITE_CONFIG.email;
      emailLink.hidden = false;
    }

    const socialWrap = document.getElementById('footerSocial');
    if (socialWrap && SITE_CONFIG.social) {
      const frag = document.createDocumentFragment();
      if (isSafeHttpsUrl(SITE_CONFIG.social.facebook)) {
        frag.appendChild(makeExternalLink(SITE_CONFIG.social.facebook, 'Facebook'));
      }
      if (isSafeHttpsUrl(SITE_CONFIG.social.instagram)) {
        frag.appendChild(makeExternalLink(SITE_CONFIG.social.instagram, 'Instagram'));
      }
      if (isSafeHttpsUrl(SITE_CONFIG.social.youtube)) {
        frag.appendChild(makeExternalLink(SITE_CONFIG.social.youtube, 'YouTube'));
      }
      if (isSafeHttpsUrl(SITE_CONFIG.social.linkedin)) {
        frag.appendChild(makeExternalLink(SITE_CONFIG.social.linkedin, 'LinkedIn'));
      }
      if (frag.childNodes.length) {
        socialWrap.replaceChildren(frag);
        socialWrap.hidden = false;
      }
    }

    if (SITE_CONFIG.fullAddressEn) I18N.en.cAddrText = SITE_CONFIG.fullAddressEn;
    if (SITE_CONFIG.fullAddressHi) I18N.hi.cAddrText = SITE_CONFIG.fullAddressHi;
    if (SITE_CONFIG.timingsEn) I18N.en.cTimingNote = SITE_CONFIG.timingsEn;
    if (SITE_CONFIG.timingsHi) I18N.hi.cTimingNote = SITE_CONFIG.timingsHi;
    Object.freeze(I18N.en);
    Object.freeze(I18N.hi);
    Object.freeze(I18N);

    if (metaDescEl && I18N.en.metaDesc) {
      metaDescEl.setAttribute('content', I18N.en.metaDesc);
    }
  }

  /* Language Switching */
  let currentLang = 'en';
  try {
    const saved = localStorage.getItem('loria_lang');
    if (saved === 'hi' || saved === 'en') currentLang = saved;
  } catch { /* ignore */ }

  let currentCauseKey = 'ration';

  function applyLanguage(lang) {
    if (lang !== 'en' && lang !== 'hi') return;
    currentLang = lang;
    document.documentElement.setAttribute('lang', lang);
    const dict = I18N[lang];
    document.title = dict.pageTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', dict.metaDesc);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (key && Object.hasOwn(dict, key)) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (key && Object.hasOwn(dict, key)) el.setAttribute('placeholder', dict[key]);
    });
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
    });

    const isHi = lang === 'hi';
    document.getElementById('menuToggle')?.setAttribute('aria-label', isHi ? 'मेनू खोलें' : 'Open menu');
    document.getElementById('drawerClose')?.setAttribute('aria-label', isHi ? 'मेनू बंद करें' : 'Close menu');
    document.getElementById('lbClose')?.setAttribute('aria-label', isHi ? 'प्रीव्यू बंद करें' : 'Close preview');
    document.getElementById('lbPrev')?.setAttribute('aria-label', isHi ? 'पिछली फ़ोटो' : 'Previous image');
    document.getElementById('lbNext')?.setAttribute('aria-label', isHi ? 'अगली फ़ोटो' : 'Next image');

    const moreBtn = document.getElementById('awardsToggleBtn');
    if (moreBtn) {
      const expanded = moreBtn.getAttribute('aria-expanded') === 'true';
      moreBtn.textContent = expanded ? dict.awardsMoreHide : dict.awardsMoreShow;
    }

    const copyBtnText = document.querySelector('#copyPaytmBtn [data-i18n]');
    if (copyBtnText && !document.getElementById('copyPaytmBtn')?.classList.contains('is-copied')) {
      copyBtnText.textContent = dict.copyBtn;
    }
    if (copyFeedback && copyFeedback.textContent) {
      copyFeedback.textContent = lastCopyState === 'ok'
        ? `${dict.copyOkPrefix}${PAYTM_NUMBER}`
        : lastCopyState === 'fail'
          ? `${dict.copyFailPrefix}${PAYTM_NUMBER}`
          : '';
    }

    try { localStorage.setItem('loria_lang', lang); } catch { /* ignore */ }
    updateDonateLinks();
    if (lightbox?.classList.contains('open')) renderLightbox();
  }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  /* Sticky Header */
  const header = document.getElementById('siteHeader');
  if (header) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* Mobile Drawer with Focus Trap */
  const menuToggle = document.getElementById('menuToggle');
  const drawer = document.getElementById('mobileDrawer');
  const drawerClose = document.getElementById('drawerClose');

  function setDrawer(open, restoreFocus) {
    if (!drawer || !menuToggle) return;
    const wasOpen = drawer.classList.contains('open');
    if (wasOpen === open) return;
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    menuToggle.setAttribute('aria-expanded', String(open));
    setScrollLock(open);
    if (open) {
      drawer.querySelector('.drawer-close, a, button')?.focus();
    } else if (restoreFocus) {
      menuToggle.focus();
    }
  }

  if (menuToggle && drawer) {
    menuToggle.addEventListener('click', () => setDrawer(true, false));
    drawerClose?.addEventListener('click', () => setDrawer(false, true));
    drawer.addEventListener('click', (e) => { if (e.target === drawer) setDrawer(false, true); });
    drawer.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setDrawer(false, false)));
    document.addEventListener('keydown', (e) => {
      if (!drawer.classList.contains('open')) return;
      if (e.key === 'Escape') setDrawer(false, true);
      trapFocus(drawer, e);
    });
  }

  /* Quick Donate (Whole ₹51 to ₹1,00,00,000 — accepts auspicious ₹51, ₹101, ₹501, ₹1,001, etc.) */
  const MIN_AMOUNT = 51;
  const MAX_AMOUNT = 10000000;
  const amtChips = document.querySelectorAll('.amt-chip, .amt-mini-chip');
  const amtInput = document.getElementById('donationAmount');
  const amtErr = document.getElementById('amtErr');
  const waConfirmBtn = document.getElementById('waConfirmBtn');
  const upiPayBtn = document.getElementById('upiPayBtn');

  function getCauseLabel(lang) {
    const key = Object.hasOwn(CAUSE_KEY_MAP, currentCauseKey) ? CAUSE_KEY_MAP[currentCauseKey] : 'causeGeneral';
    return I18N[lang][key];
  }

  function isValidAmount(rawStr) {
    if (rawStr === '') return true;
    if (!/^\d+$/.test(rawStr)) return false;
    const val = Number(rawStr);
    return Number.isSafeInteger(val) && val >= MIN_AMOUNT && val <= MAX_AMOUNT;
  }

  function updateDonateLinks() {
    if (!amtInput || !waConfirmBtn) return;
    const rawStr = amtInput.value.trim();
    const valid = isValidAmount(rawStr);
    if (amtErr) amtErr.classList.toggle('show', rawStr !== '' && !valid);
    amtInput.setAttribute('aria-invalid', String(rawStr !== '' && !valid));

    const rounded = valid && rawStr !== '' ? Number(rawStr) : null;
    const amountPhraseEn = rounded ? `₹${rounded.toLocaleString('en-IN')}` : 'my contribution';
    const amountPhraseHi = rounded ? `₹${rounded.toLocaleString('en-IN')}` : 'अपना योगदान';
    const causeName = getCauseLabel(currentLang);

    const msg =
      currentLang === 'hi'
        ? `नमस्ते कृष्ण अदलक्खा जी (लोरिया प्रगतिशील फ़ाउंडेशन),\nमैं "${causeName}" के लिए ${amountPhraseHi} भेज रहा/रही हूँ।\nPaytm: ${PAYTM_NUMBER}\nपुष्टि हेतु स्क्रीनशॉट साझा कर रहा/रही हूँ।`
        : `Namaste Krishan Adlakkha ji (Loria Pragatisheel Foundation),\nI am donating ${amountPhraseEn} for: ${causeName}.\nPaytm: ${PAYTM_NUMBER}.\nI will share the screenshot here for confirmation.`;

    waConfirmBtn.href = `https://wa.me/${PRIMARY_WA}?text=${encodeURIComponent(msg)}`;

    if (upiPayBtn && isSafeUpiId(SITE_CONFIG.upiId)) {
      const params = new URLSearchParams({
        pa: SITE_CONFIG.upiId,
        pn: SITE_CONFIG.upiName,
        cu: 'INR',
        tn: causeName
      });
      if (rounded) params.set('am', String(rounded));
      upiPayBtn.href = `upi://pay?${params.toString()}`;
    }
  }

  function pickDonateOption(amountStr, causeKey) {
    if (amtInput) amtInput.value = amountStr;
    if (causeKey) currentCauseKey = causeKey;
    amtChips.forEach((chip) => {
      const match = amountStr !== '' && Number(chip.dataset.amount) === Number(amountStr);
      chip.setAttribute('aria-pressed', String(match));
    });
    updateDonateLinks();
  }

  amtChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      pickDonateOption(chip.dataset.amount, chip.dataset.cause || 'general');
    });
  });

  if (amtInput) {
    amtInput.addEventListener('input', () => {
      const val = amtInput.value.trim();
      let matched = false;
      amtChips.forEach((chip) => {
        const isMatch = val !== '' && Number(chip.dataset.amount) === Number(val);
        chip.setAttribute('aria-pressed', String(isMatch));
        if (isMatch && chip.dataset.cause) {
          currentCauseKey = chip.dataset.cause;
          matched = true;
        }
      });
      if (!matched) {
        currentCauseKey = currentCauseKey === 'haridwar' ? 'haridwar' : 'general';
      }
      updateDonateLinks();
    });
  }

  if (waConfirmBtn && amtInput) {
    waConfirmBtn.addEventListener('click', (e) => {
      const rawStr = amtInput.value.trim();
      if (rawStr !== '' && !isValidAmount(rawStr)) {
        e.preventDefault();
        amtErr?.classList.add('show');
        amtInput.setAttribute('aria-invalid', 'true');
        amtInput.focus();
      }
    });
  }

  document.querySelectorAll('[data-donate-amount]').forEach((el) => {
    el.addEventListener('click', () => {
      pickDonateOption(el.dataset.donateAmount, el.dataset.cause || 'general');
    });
  });

  /* Copy Helper (preserves SVG icon & data-i18n span, no inline style mutations) */
  async function copyText(str) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(str);
        return true;
      }
    } catch { /* fallback below for file:// or restricted contexts */ }
    try {
      const ta = document.createElement('textarea');
      ta.value = str;
      ta.setAttribute('readonly', '');
      ta.className = 'sr-copy-buffer';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }

  const copyBtn = document.getElementById('copyPaytmBtn');
  const copyFeedback = document.getElementById('copyFeedback');
  let copyTimer = null;
  let lastCopyState = '';
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const ok = await copyText(PAYTM_NUMBER);
      lastCopyState = ok ? 'ok' : 'fail';
      const dict = I18N[currentLang];
      const labelSpan = copyBtn.querySelector('span[data-i18n]');
      if (copyFeedback) {
        copyFeedback.textContent = ok
          ? `${dict.copyOkPrefix}${PAYTM_NUMBER}`
          : `${dict.copyFailPrefix}${PAYTM_NUMBER}`;
      }
      if (ok) {
        copyBtn.classList.add('is-copied');
        if (labelSpan) labelSpan.textContent = dict.copiedBtn;
        clearTimeout(copyTimer);
        copyTimer = setTimeout(() => {
          copyBtn.classList.remove('is-copied');
          if (labelSpan) labelSpan.textContent = I18N[currentLang].copyBtn;
        }, 2200);
      }
    });
  }

  const copyUpiBtn = document.getElementById('copyUpiBtn');
  if (copyUpiBtn) {
    copyUpiBtn.addEventListener('click', async () => {
      if (!isSafeUpiId(SITE_CONFIG.upiId)) return;
      const ok = await copyText(SITE_CONFIG.upiId);
      const labelSpan = copyUpiBtn.querySelector('span');
      if (ok && labelSpan) {
        const prev = labelSpan.textContent;
        labelSpan.textContent = I18N[currentLang].copiedBtn;
        setTimeout(() => { labelSpan.textContent = prev; }, 2200);
      }
    });
  }

  /* Awards Expand / Collapse */
  const awardsToggleBtn = document.getElementById('awardsToggleBtn');
  const awardsExtra = document.getElementById('awardsExtra');
  if (awardsToggleBtn && awardsExtra) {
    awardsToggleBtn.addEventListener('click', () => {
      const expanded = awardsToggleBtn.getAttribute('aria-expanded') === 'true';
      awardsToggleBtn.setAttribute('aria-expanded', String(!expanded));
      awardsExtra.classList.toggle('open', !expanded);
      if (!expanded && MEDIA_MAP) {
        awardsExtra.querySelectorAll('img[data-lp-src]').forEach(hydrateImg);
      }
      awardsToggleBtn.textContent = !expanded
        ? I18N[currentLang].awardsMoreHide
        : I18N[currentLang].awardsMoreShow;
    });
  }

  /* Gallery Filters */
  const filterBtns = document.querySelectorAll('.filter-tab');
  const galItems = document.querySelectorAll('.gal-item');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.setAttribute('aria-pressed', 'false'));
      btn.setAttribute('aria-pressed', 'true');
      const filter = btn.dataset.filter;
      galItems.forEach((item) => {
        item.classList.toggle('is-hidden', filter !== 'all' && item.dataset.cat !== filter);
      });
    });
  });

  /* Accessible Image Lightbox (Respects hidden awards & gallery filters!) */
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbCap = document.getElementById('lbCap');
  const lbClose = document.getElementById('lbClose');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');
  const allZoomButtons = Array.from(document.querySelectorAll('.img-zoom-btn[data-full]'));
  let activeList = [];
  let activeIndex = 0;
  let lastTrigger = null;

  function getVisibleZoomButtons() {
    return allZoomButtons.filter((btn) => !btn.closest('.is-hidden') && btn.offsetParent !== null);
  }

  function isSafeLightboxSrc(str) {
    if (!str || typeof str !== 'string') return false;
    if (/^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(str)) return true;
    return /^assets\/images\/[A-Za-z0-9._/-]+\.(?:png|jpe?g|webp)$/i.test(str) && !str.includes('..');
  }

  function renderLightbox() {
    if (!activeList.length || !lbImg || !lbCap) return;
    const btn = activeList[activeIndex];
    const resolved = resolveFullSrc(btn.dataset.full);
    if (!isSafeLightboxSrc(resolved)) return;
    lbImg.src = resolved;
    const capEn = btn.dataset.caption || btn.querySelector('img')?.alt || '';
    const capHi = btn.dataset.captionHi || capEn;
    const cap = currentLang === 'hi' ? capHi : capEn;
    lbImg.alt = cap;
    lbCap.textContent = cap;
  }

  function openLightbox(trigger) {
    if (!lightbox) return;
    activeList = getVisibleZoomButtons();
    activeIndex = Math.max(0, activeList.indexOf(trigger));
    lastTrigger = trigger || null;
    renderLightbox();
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    setScrollLock(true);
    lbClose?.focus();
  }

  function closeLightbox() {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    if (lbImg) {
      lbImg.removeAttribute('src');
      lbImg.alt = '';
    }
    setScrollLock(false);
    lastTrigger?.focus?.();
  }

  function stepLightbox(dir) {
    if (!activeList.length) return;
    activeIndex = (activeIndex + dir + activeList.length) % activeList.length;
    renderLightbox();
  }

  allZoomButtons.forEach((btn) => btn.addEventListener('click', () => openLightbox(btn)));
  if (lightbox) {
    lbClose?.addEventListener('click', closeLightbox);
    lbPrev?.addEventListener('click', () => stepLightbox(-1));
    lbNext?.addEventListener('click', () => stepLightbox(1));
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
      trapFocus(lightbox, e);
    });
  }

  /* FAQ Accordion */
  document.querySelectorAll('.faq-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      btn.nextElementSibling?.classList.toggle('open', !expanded);
    });
  });

  /* Policy Modals with Focus Trap */
  let lastModalTrigger = null;
  function closeAllModals() {
    const openModals = document.querySelectorAll('.modal-overlay.open');
    if (!openModals.length) return;
    openModals.forEach((m) => {
      m.classList.remove('open');
      m.setAttribute('aria-hidden', 'true');
      setScrollLock(false);
    });
    lastModalTrigger?.focus();
    lastModalTrigger = null;
  }

  document.querySelectorAll('[data-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const modal = document.getElementById(btn.dataset.modal);
      if (!modal || modal.classList.contains('open')) return;
      lastModalTrigger = btn;
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      setScrollLock(true);
      modal.querySelector('.modal-close')?.focus();
    });
  });
  document.querySelectorAll('.modal-overlay').forEach((modal) => {
    modal.addEventListener('click', (e) => { if (e.target === modal) closeAllModals(); });
    modal.querySelector('.modal-close')?.addEventListener('click', closeAllModals);
  });
  document.addEventListener('keydown', (e) => {
    const activeModal = document.querySelector('.modal-overlay.open');
    if (!activeModal) return;
    if (e.key === 'Escape') closeAllModals();
    trapFocus(activeModal, e);
  });

  /* Click-to-Load Google Maps Facade (strict origin allow-list & sandboxed iframe) */
  const loadMapBtn = document.getElementById('loadMapBtn');
  const mapFrame = document.getElementById('mapFrame');
  if (loadMapBtn && mapFrame) {
    loadMapBtn.addEventListener('click', () => {
      const src = loadMapBtn.dataset.mapSrc;
      if (!isSafeMapUrl(src)) return;
      const iframe = document.createElement('iframe');
      iframe.title = 'Google Map of Loria Pragatisheel Foundation, Badkhal Rd, Ankheer, Faridabad';
      iframe.loading = 'lazy';
      iframe.referrerPolicy = 'no-referrer';
      iframe.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox');
      iframe.src = src;
      mapFrame.replaceChildren(iframe);
    });
  }

  /* Enquiry Form — Bilingual WhatsApp Handoff + Strict Recipient Allow-List */
  const enquiryForm = document.getElementById('enquiryForm');
  const formStatus = document.getElementById('formStatus');
  if (enquiryForm && formStatus) {
    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('fName');
      const phoneInput = document.getElementById('fPhone');
      const name = sanitizeText(nameInput.value, 80);
      let phone = phoneInput.value.replace(/[\s\-()+]/g, '');
      if (phone.length === 12 && phone.startsWith('91')) phone = phone.slice(2);
      if (phone.length === 11 && phone.startsWith('0')) phone = phone.slice(1);

      const purposeSelect = document.getElementById('fPurpose');
      const purposeText = sanitizeText(purposeSelect.options[purposeSelect.selectedIndex]?.textContent || purposeSelect.value, 100);
      const rawSendTo = document.getElementById('fSendTo').value;
      const sendTo = ALLOWED_WA.has(rawSendTo) ? rawSendTo : PRIMARY_WA;
      const msg = sanitizeText(document.getElementById('fMsg').value, 600);

      nameInput.setAttribute('aria-invalid', 'false');
      phoneInput.setAttribute('aria-invalid', 'false');
      formStatus.className = 'form-status';

      if (name.length < 2) {
        formStatus.textContent = currentLang === 'hi' ? 'कृपया अपना पूरा नाम लिखें।' : 'Please enter your full name.';
        formStatus.classList.add('err');
        nameInput.setAttribute('aria-invalid', 'true');
        nameInput.focus();
        return;
      }
      if (!/^[6-9]\d{9}$/.test(phone)) {
        formStatus.textContent = currentLang === 'hi' ? 'कृपया सही 10 अंकों का मोबाइल नंबर लिखें।' : 'Please enter a valid 10-digit Indian mobile number.';
        formStatus.classList.add('err');
        phoneInput.setAttribute('aria-invalid', 'true');
        phoneInput.focus();
        return;
      }

      const targetNameEn = sendTo === SECONDARY_WA ? 'Pran Sharma' : 'Krishan Adlakkha';
      const targetNameHi = sendTo === SECONDARY_WA ? 'प्राण शर्मा' : 'कृष्ण अदलक्खा';
      const body =
        currentLang === 'hi'
          ? `नमस्ते ${targetNameHi} जी (लोरिया प्रगतिशील फ़ाउंडेशन),\nनाम: ${name}\nमोबाइल: +91 ${phone}\nउद्देश्य: ${purposeText}\nसंदेश: ${msg || 'कृपया जानकारी साझा करें।'}`
          : `Namaste ${targetNameEn} ji (Loria Pragatisheel Foundation),\nName: ${name}\nMobile: +91 ${phone}\nPurpose: ${purposeText}\nMessage: ${msg || 'Please share details.'}`;

      const waUrl = `https://wa.me/${sendTo}?text=${encodeURIComponent(body)}`;
      const msgSpan = document.createElement('span');
      msgSpan.textContent = currentLang === 'hi'
        ? `${targetNameHi} के साथ WhatsApp खुल रहा है... `
        : `Opening WhatsApp chat with ${targetNameEn}... `;
      const fallback = makeExternalLink(waUrl, currentLang === 'hi' ? 'यहाँ टैप करें' : 'Tap here if blocked');
      formStatus.replaceChildren(msgSpan, fallback);
      formStatus.classList.add('ok');
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  hydrateConfigSlots();
  applyLanguage(currentLang);
})();
