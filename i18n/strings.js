/**
 * Homepage copy — English, Telugu, Kannada side by side.
 * Brand script: Zonity stays Latin on titles; జోనిటి / ಜೋನಿಟಿ in body copy.
 * Kannada kn: follows Telugu wording where parallel.
 * Experts: edit only the te: / kn: values (natural wording, not literal translation).
 * Add a language later: new field on each key + a LOCALES row.
 */
(function (global) {
  var WA = "https://wa.me/918310880446?text=";
  var WA_PROVIDER = "https://wa.me/919652735159?text=";

  global.ZonityI18n = global.ZonityI18n || {};
  global.ZonityI18n.STORAGE_KEY = "zonity-lang";
  global.ZonityI18n.DEFAULT_LANG = "en";
  global.ZonityI18n.WA_PREFIX = WA;
  global.ZonityI18n.WA_PROVIDER_PREFIX = WA_PROVIDER;

  // Order by language code (en, kn, te) — stable, neutral default for the select.
  // short = closed topbar chip (native script / 3-unit form); label = open menu name
  global.ZonityI18n.LOCALES = [
    { code: "en", label: "English", short: "ENG" },
    { code: "kn", label: "ಕನ್ನಡ", short: "ಕನ್ನಡ" },
    { code: "te", label: "తెలుగు", short: "తెలుగు" },
  ];

  global.ZonityI18n.STRINGS = {
    "meta.title": {
      en: "Zonity | Everything you need, around you",
      te: "Zonity | మీకు కావాల్సినవన్నీ మీ దగ్గరకే",
      kn: "Zonity | ನಿಮಗೆ ಬೇಕಾದದ್ದೆಲ್ಲ ನಿಮ್ಮ ಹತ್ತಿರಕ್ಕೇ",
    },
    "meta.description": {
      en: "Simplify neighborhood life — local services and shared workflows, in one community.",
      te: "మీరున్న చోటికే మీకు కావాల్సినవన్నీ సులువుగా, దగ్గరగా",
      kn: "ನೀವಿರುವ ಜಾಗಕ್ಕೇ ನಿಮಗೆ ಬೇಕಾದ ಎಲ್ಲವೂ ಸುಲಭವಾಗಿ, ಹತ್ತಿರದಲ್ಲಿ.",
    },
    "meta.ogImageAlt": {
      en: "Zonity — everything you need, around you",
      te: "Zonity — మీకు కావాల్సినవన్నీ మీ దగ్గరకే",
      kn: "Zonity — ನಿಮಗೆ ಬೇಕಾದದ್ದೆಲ್ಲ ನಿಮ್ಮ ಹತ್ತಿರಕ್ಕೇ",
    },

    "a11y.skip": {
      en: "Skip to content",
      te: "ముఖ్య విషయానికి వెళ్లండి",
      kn: "ಮುಖ್ಯ ವಿಷಯಕ್ಕೆ ಹೋಗಿ",
    },
    "a11y.brandHome": {
      en: "Zonity home",
      te: "Zonity హోమ్",
      kn: "Zonity ಹೋಮ್",
    },
    "a11y.primaryNav": {
      en: "Primary",
      te: "ప్రధాన నావిగేషన్",
      kn: "ಮುಖ್ಯ ನ್ಯಾವಿಗೇಷನ್",
    },
    "a11y.heroActions": {
      en: "Get started on WhatsApp",
      te: "WhatsAppలో ప్రారంభించండి",
      kn: "WhatsAppನಲ್ಲಿ ಪ್ರಾರಂಭಿಸಿ",
    },
    "a11y.aboutBand": {
      en: "What a Zonity is",
      te: "Zonity అంటే ఏమిటి?",
      kn: "Zonity ಎಂದರೇನು?",
    },
    "a11y.footerNav": { en: "Site", te: "సైట్", kn: "ಸೈಟ್" },
    "a11y.lang": { en: "Language", te: "భాష", kn: "ಭಾಷೆ" },

    "nav.howItWorks": {
      en: "How it works",
      te: "ఎలా పనిచేస్తుంది",
      kn: "ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ",
    },
    "nav.services": { en: "Services", te: "సేవలు", kn: "ಸೇವೆಗಳು" },
    "nav.about": { en: "About", te: "గురించి", kn: "ಬಗ್ಗೆ" },

    "hero.headline": {
      en: "Everything you need, around you.",
      te: "మీకు కావాల్సినవన్నీ, మీ చుట్టూనే.",
      kn: "ನಿಮಗೆ ಬೇಕಾದದ್ದೆಲ್ಲ, ನಿಮ್ಮ ಸುತ್ತಲೇ.",
    },
    "hero.support": {
      en: "Simplify neighborhood life — local services and shared workflows, in one community.",
      te: "మీరున్న చోటికే మీకు కావాల్సిన services అన్నీ సులువుగా, దగ్గరగా.",
      kn: "ನೀವಿರುವ ಜಾಗಕ್ಕೇ ನಿಮಗೆ ಬೇಕಾದ services ಎಲ್ಲಾ ಸುಲಭವಾಗಿ, ಹತ್ತಿರದಲ್ಲಿ.",
    },
    "cta.join.label": {
      en: "Join a Zonity",
      te: "జోనిటిలో చేరండి",
      kn: "ಜೋನಿಟಿಯಲ್ಲಿ ಸೇರಿ",
    },
    "cta.join.prefill": {
      en: "Hi, I would like to join the Zonity of my location.",
      te: "హాయ్, నేను నా లొకేషన్‌లో ఉన్న జోనిటీలో చేరాలనుకుంటున్నాను.",
      kn: "ಹಾಯ್, ನಾನು ನನ್ನ ಲೊಕೇಶನ್‌ನಲ್ಲಿರುವ ಜೋನಿಟೀಯಲ್ಲಿ ಸೇರಲು ಬಯಸುತ್ತೇನೆ.",
    },
    "cta.provider.label": {
      en: "Become a provider",
      te: "ప్రొవైడర్ అవ్వండి",
      kn: "ಪ್ರೊವೈಡರ್ ಆಗಿ",
    },
    "cta.provider.prefill": {
      en: "Hi, I would like to register interest as a provider for Zonity.",
      te: "హాయ్, నేను జోనిటికి ప్రొవైడర్ అవ్వాలనుకుంటున్నాను.",
      kn: "ಹಾಯ್, ನಾನು ಜೋನಿಟಿಗೆ ಪ್ರೊವೈಡರ್ ಆಗಿ ಆಸಕ್ತಿ ನೋಂದಾಯಿಸಲು ಬಯಸುತ್ತೇನೆ.",
    },

    "zonity.eyebrow": {
      en: "What it means for you",
      te: "ప్రతిరోజూ మీకు ఉపయోగం",
      kn: "ನಿಮಗೆ ಪ್ರತಿರೋಜೂ ಉಪಯೋಗವಾಗುತ್ತದೆ",
    },
    "zonity.heading": {
      en: "How your neighborhood comes together",
      te: "మీ సమీపంలో అన్నీ అందుబాటులో",
      kn: "ನಿಮ್ಮ ಸಮೀಪದಲ್ಲಿ ಎಲ್ಲವೂ ಲಭ್ಯ",
    },
    "zonity.diagramAlt": {
      en: "Zonity diagram: a local colony map connecting residents, shops, and services around a shared place",
      te: "జోనిటి diagram: నివసిస్తున్నవారు, దుకాణాలు, సేవలను ఒకే స్థలంలో అన్నింటినీ కలిపే స్థానిక మ్యాప్.",
      kn: "ಜೋನಿಟಿ diagram: ವಾಸಿಸುವವರು, ಅಂಗಡಿಗಳು, ಸೇವೆಗಳನ್ನು ಒಂದೇ ಸ್ಥಳದಲ್ಲಿ ಎಲ್ಲವನ್ನೂ ಕೊಂಡಿಸುವ ಸ್ಥಳೀಯ ಮ್ಯಾಪ್.",
    },

    "services.eyebrow": { en: "Services", te: "సేవలు", kn: "ಸೇವೆಗಳು" },
    "services.heading": {
      en: "Services you may use or offer",
      te: "మీరు ఉపయోగించగల లేదా అందించగల సేవలు",
      kn: "ನೀವು ಬಳಸಬಹುದಾದ ಅಥವಾ ನೀಡಬಹುದಾದ ಸೇವೆಗಳು",
    },
    "services.legendLive": {
      en: "Available",
      te: "అందుబాటులో",
      kn: "ಲಭ್ಯವಿದೆ",
    },
    "services.legendSoon": {
      en: "Upcoming",
      te: "త్వరలో",
      kn: "ಶೀಘ್ರದಲ್ಲೇ",
    },

    "services.inside.cue": { en: "Inside", te: "లోపల", kn: "ಒಳಗೆ" },
    "services.inside.heading": {
      en: "Within your Zonity",
      te: "మీ జోనిటి లోపల",
      kn: "ನಿಮ್ಮ ಜೋನಿಟಿ ಒಳಗೆ",
    },
    "services.outside.cue": {
      en: "Into your zone",
      te: "మీ జోన్‌లోకి",
      kn: "ನಿಮ್ಮ ಜೋನ್‌ ಒಳಕ್ಕೆ",
    },
    "services.outside.heading": {
      en: "From providers outside your Zonity",
      te: "మీ జోనిటి బయటి ప్రొవైడర్ల నుండి",
      kn: "ನಿಮ್ಮ ಜೋನಿಟಿ ಹೊರಗಿನ ಪ್ರೊವೈಡರ್‌ಗಳಿಂದ",
    },
    "services.across.cue": {
      en: "Citywide & trade",
      te: "నగరం & వ్యాపారం",
      kn: "ನಗರ & ವ್ಯಾಪಾರ",
    },
    "services.across.heading": {
      en: "Across Zonities on the platform",
      te: "ప్లాట్‌ఫారమ్‌లో జోనిటిల మధ్య",
      kn: "ಪ್ಲಾಟ್‌ಫಾರ್ಮ್‌ನಲ್ಲಿ ಜೋನಿಟಿಗಳ ನಡುವೆ",
    },

    "services.rentals.label": {
      en: "Rentals in your Zonity",
      te: "మీ జోనిటిలో అద్దెలు",
      kn: "ನಿಮ್ಮ ಜೋನಿಟಿಯಲ್ಲಿ ಬಾಡಿಗೆಗಳು",
    },
    "services.rentals.tip": {
      en: "List or find homes or shops to rent within your Zonity. Optionally make the listing visible across other Zonities.",
      te: "మీ జోనిటిలో అద్దెకు ఇళ్లు లేదా దుకాణాలు జాబితా చేయండి లేదా కనుగొనండి. కావాలంటే ఇతర జోనిటిలకు కూడా కనిపించేలా చేయండి.",
      kn: "ನಿಮ್ಮ ಜೋನಿಟಿಯಲ್ಲಿ ಬಾಡಿಗೆಗೆ ಮನೆಗಳು ಅಥವಾ ಅಂಗಡಿಗಳನ್ನು ಪಟ್ಟಿ ಮಾಡಿ ಅಥವಾ ಹುಡುಕಿ. ಬೇಕಾದರೆ ಇತರ ಜೋನಿಟಿಗಳಿಗೂ ಕಾಣುವಂತೆ ಮಾಡಿ.",
    },
    "services.fund.label": {
      en: "Fund collection",
      te: "నిధి సేకరణ",
      kn: "ನಿಧಿ ಸಂಗ್ರಹ",
    },
    "services.fund.tip": {
      en: "Pool money with neighbors for shared needs — festivals, repairs, gifts, or community projects — with clear tracking inside your Zonity.",
      te: "పండుగలు, మరమ్మతులు, బహుమతులు లేదా సమూహ ప్రాజెక్టుల కోసం పొరుగువారితో డబ్బు కలపండి — మీ జోనిటిలో స్పష్టమైన ట్రాకింగ్‌తో.",
      kn: "ಹಬ್ಬಗಳು, ದುರಸ್ತಿ, ಉಡುಗೊರೆಗಳು ಅಥವಾ ಸಮುದಾಯ ಯೋಜನೆಗಳಿಗೆ ನೆರೆಹೊರೆಯವರೊಂದಿಗೆ ಹಣ ಕೂಡಿಸಿ — ನಿಮ್ಮ ಜೋನಿಟಿಯಲ್ಲಿ ಸ್ಪಷ್ಟ ಟ್ರ್ಯಾಕಿಂಗ್‌ನೊಂದಿಗೆ.",
    },
    "services.waterBill.label": {
      en: "Water bill collection",
      te: "నీటి బిల్లు సేకరణ",
      kn: "ನೀರಿನ ಬಿಲ್ ಸಂಗ್ರಹ",
    },
    "services.waterBill.tip": {
      en: "Pay a periodic bill toward common water sourcing for your Zonity — with clear tracking, so you avoid messy WhatsApp threads and confusion.",
      te: "మీ జోనిటి ఉమ్మడి నీటి సరఫరా కోసం కాలానుగుణ బిల్లు చెల్లించండి — స్పష్టమైన ట్రాకింగ్‌తో, WhatsApp గందరగోళం లేకుండా.",
      kn: "ನಿಮ್ಮ ಜೋನಿಟಿ ಒಟ್ಟಿನ ನೀರು ಪೂರೈಕೆಗೆ ನಿಯತಕಾಲಿಕ ಬಿಲ್ ಪಾವತಿಸಿ — ಸ್ಪಷ್ಟ ಟ್ರ್ಯಾಕಿಂಗ್‌ನೊಂದಿಗೆ, WhatsApp ಗೊಂದಲವಿಲ್ಲದೆ.",
    },
    "services.homeCook.label": {
      en: "Home cook / community kitchen",
      te: "ఇంటి వంట / సమూహ వంటశాల",
      kn: "ಮನೆಯ ಅಡುಗೆ / ಸಮುದಾಯ ಅಡುಗೆಮನೆ",
    },
    "services.homeCook.tip": {
      en: "Order home-cooked meals from neighbors, or run a small community kitchen that serves people in your Zonity.",
      te: "పొరుగువారి నుండి ఇంటి వంట ఆర్డర్ చేయండి, లేదా మీ జోనిటి వారికి అందించే చిన్న సమూహ వంటశాల నడపండి.",
      kn: "ನೆರೆಹೊರೆಯವರಿಂದ ಮನೆಯ ಅಡುಗೆ ಆರ್ಡರ್ ಮಾಡಿ, ಅಥವಾ ನಿಮ್ಮ ಜೋನಿಟಿ ಜನರಿಗೆ ಸೇವೆ ನೀಡುವ ಸಣ್ಣ ಸಮುದಾಯ ಅಡುಗೆಮನೆ ನಡೆಸಿ.",
    },
    "services.activities.label": {
      en: "Community activities",
      te: "సమూహ కార్యక్రమాలు",
      kn: "ಸಮುದಾಯ ಕಾರ್ಯಕ್ರಮಗಳು",
    },
    "services.activities.tip": {
      en: "Create and join local activities — sports, walks, kids’ play, festivals, and get-togethers — with people in your Zonity.",
      te: "మీ జోనిటి వారితో స్థానిక కార్యక్రమాలు — క్రీడలు, నడకలు, పిల్లల ఆట, పండుగలు, కలిసి గడిపే సమయం — సృష్టించండి, చేరండి.",
      kn: "ನಿಮ್ಮ ಜೋನಿಟಿ ಜನರೊಂದಿಗೆ ಸ್ಥಳೀಯ ಕಾರ್ಯಕ್ರಮಗಳು — ಕ್ರೀಡೆ, ನಡಿಗೆ, ಮಕ್ಕಳ ಆಟ, ಹಬ್ಬಗಳು, ಕೂಡಿ ಕಳೆಯುವ ಸಮಯ — ರಚಿಸಿ, ಸೇರಿ.",
    },
    "services.neighbor.label": {
      en: "Neighbor help",
      te: "పొరుగు సహాయం",
      kn: "ನೆರೆಹೊರೆ ಸಹಾಯ",
    },
    "services.neighbor.tip": {
      en: "Post a clear request — a few hours of help, company for an errand, borrowing a tool — and let neighbors volunteer free or for a small fee.",
      te: "స్పష్టమైన అభ్యర్థన పెట్టండి — కొన్ని గంటల సహాయం, పనికి తోడు, సాధనం అరువు — పొరుగువారు ఉచితంగా లేదా చిన్న రుసుముకు స్వచ్ఛందంగా రావచ్చు.",
      kn: "ಸ್ಪಷ್ಟ ವಿನಂತಿ ಹಾಕಿ — ಕೆಲವು ಗಂಟೆಗಳ ಸಹಾಯ, ಕೆಲಸಕ್ಕೆ ಜೊತೆ, ಸಾಧನ ಎರವಲು — ನೆರೆಹೊರೆಯವರು ಉಚಿತವಾಗಿ ಅಥವಾ ಸಣ್ಣ ಶುಲ್ಕಕ್ಕೆ ಸ್ವಯಂಸೇವಕರಾಗಬಹುದು.",
    },

    "services.fruits.label": {
      en: "Fresh fruits & flowers",
      te: "తాజా పండ్లు & పూలు",
      kn: "ತಾಜಾ ಹಣ್ಣುಗಳು & ಹೂವುಗಳು",
    },
    "services.fruits.tip": {
      en: "Order fresh fruits and flowers from outside vendors into scheduled delivery windows for your Zonity.",
      te: "మీ జోనిటికి నిర్ణీత డెలివరీ సమయాల్లో బయటి విక్రేతల నుండి తాజా పండ్లు, పూలు ఆర్డర్ చేయండి.",
      kn: "ನಿಮ್ಮ ಜೋನಿಟಿಗೆ ನಿಗದಿತ ಡೆಲಿವರಿ ಸಮಯಗಳಲ್ಲಿ ಹೊರಗಿನ ಮಾರಾಟಗಾರರಿಂದ ತಾಜಾ ಹಣ್ಣುಗಳು, ಹೂವುಗಳನ್ನು ಆರ್ಡರ್ ಮಾಡಿ.",
    },
    "services.grocery.label": {
      en: "Monthly kirana",
      te: "నెలవారీ కిరాణా",
      kn: "ಮಾಸಿಕ ಕಿರಾಣಿ",
    },
    "services.grocery.tip": {
      en: "Place a monthly kirana order for your Zonity and receive it on a clear schedule from providers who serve your area.",
      te: "మీ జోనిటి కోసం నెలవారీ కిరాణా ఆర్డర్ పెట్టండి, మీ ప్రాంతానికి సేవలందించే ప్రొవైడర్ల నుండి స్పష్టమైన షెడ్యూల్‌తో పొందండి.",
      kn: "ನಿಮ್ಮ ಜೋನಿಟಿಗಾಗಿ ಮಾಸಿಕ ಕಿರಾಣಿ ಆರ್ಡರ್ ಮಾಡಿ, ನಿಮ್ಮ ಪ್ರದೇಶಕ್ಕೆ ಸೇವೆ ನೀಡುವ ಪ್ರೊವೈಡರ್‌ಗಳಿಂದ ಸ್ಪಷ್ಟ ವೇಳಾಪಟ್ಟಿಯೊಂದಿಗೆ ಪಡೆಯಿರಿ.",
    },
    "services.laundry.label": { en: "Laundry", te: "లాండ్రీ", kn: "ಲಾಂಡ್ರಿ" },
    "services.laundry.tip": {
      en: "Book scheduled laundry pickup and drop-off through providers who collect from and return to your Zonity.",
      te: "మీ జోనిటి నుండి తీసుకుని తిరిగి అందించే ప్రొవైడర్ల ద్వారా షెడ్యూల్ లాండ్రీ పికప్/డ్రాప్ బుక్ చేయండి.",
      kn: "ನಿಮ್ಮ ಜೋನಿಟಿಯಿಂದ ತೆಗೆದುಕೊಂಡು ಹಿಂದಿರುಗಿಸುವ ಪ್ರೊವೈಡರ್‌ಗಳ ಮೂಲಕ ನಿಗದಿತ ಲಾಂಡ್ರಿ ಪಿಕಪ್/ಡ್ರಾಪ್ ಬುಕ್ ಮಾಡಿ.",
    },
    "services.ironing.label": { en: "Ironing", te: "ఇస్త్రీ", kn: "ಇಸ್ತ್ರಿ" },
    "services.ironing.tip": {
      en: "Book ironing pickup and return through providers who collect from and return to your Zonity.",
      te: "మీ జోనిటి నుండి తీసుకుని తిరిగి అందించే ప్రొవైడర్ల ద్వారా ఇస్త్రీ పికప్/రిటర్న్ బుక్ చేయండి.",
      kn: "ನಿಮ್ಮ ಜೋನಿಟಿಯಿಂದ ತೆಗೆದುಕೊಂಡು ಹಿಂದಿರುಗಿಸುವ ಪ್ರೊವೈಡರ್‌ಗಳ ಮೂಲಕ ಇಸ್ತ್ರಿ ಪಿಕಪ್/ರಿಟರ್ನ್ ಬುಕ್ ಮಾಡಿ.",
    },
    "services.waterCan.label": {
      en: "Water can delivery",
      te: "నీటి క్యాన్ డెలివరీ",
      kn: "ನೀರಿನ ಕ್ಯಾನ್ ಡೆಲಿವರಿ",
    },
    "services.waterCan.tip": {
      en: "Schedule drinking-water can delivery to your apartment, colony, or workplace on a recurring or on-demand basis.",
      te: "మీ అపార్ట్‌మెంట్, కాలనీ లేదా కార్యాలయానికి తాగునీటి క్యాన్ డెలివరీని నిత్యం లేదా అవసరమైనప్పుడు షెడ్యూల్ చేయండి.",
      kn: "ನಿಮ್ಮ ಅಪಾರ್ಟ್‌ಮೆಂಟ್, ಕಾಲೋನಿ ಅಥವಾ ಕಚೇರಿಗೆ ಕುಡಿಯುವ ನೀರಿನ ಕ್ಯಾನ್ ಡೆಲಿವರಿಯನ್ನು ನಿಯಮಿತವಾಗಿ ಅಥವಾ ಬೇಕಾದಾಗ ಶೆಡ್ಯೂಲ್ ಮಾಡಿ.",
    },
    "services.diagnostics.label": {
      en: "Diagnostics & lab tests",
      te: "డయాగ్నస్టిక్స్ & ల్యాబ్ పరీక్షలు",
      kn: "ಡಯಾಗ್ನೋಸ್ಟಿಕ್ಸ್ & ಲ್ಯಾಬ್ ಪರೀಕ್ಷೆಗಳು",
    },
    "services.diagnostics.tip": {
      en: "Book lab tests and diagnostic services that visit or serve people in your Zonity.",
      te: "మీ జోనిటి వారికి వచ్చి సేవలందించే ల్యాబ్ పరీక్షలు, డయాగ్నస్టిక్ సేవలు బుక్ చేయండి.",
      kn: "ನಿಮ್ಮ ಜೋನಿಟಿ ಜನರಿಗೆ ಬಂದು ಸೇವೆ ನೀಡುವ ಲ್ಯಾಬ್ ಪರೀಕ್ಷೆಗಳು, ಡಯಾಗ್ನೋಸ್ಟಿಕ್ ಸೇವೆಗಳನ್ನು ಬುಕ್ ಮಾಡಿ.",
    },
    "services.homeMaint.label": {
      en: "Periodic home maintenance",
      te: "కాలానుగుణ ఇంటి నిర్వహణ",
      kn: "ನಿಯತಕಾಲಿಕ ಮನೆ ನಿರ್ವಹಣೆ",
    },
    "services.homeMaint.tip": {
      en: "Schedule recurring home upkeep — cleaning, minor repairs, and preventive maintenance — from outside providers.",
      te: "బయటి ప్రొవైడర్ల నుండి పునరావృత ఇంటి నిర్వహణ — శుభ్రపరచడం, చిన్న మరమ్మతులు, నివారణ సంరక్షణ — షెడ్యూల్ చేయండి.",
      kn: "ಹೊರಗಿನ ಪ್ರೊವೈಡರ್‌ಗಳಿಂದ ಪುನರಾವರ್ತಿತ ಮನೆ ನಿರ್ವಹಣೆ — ಸ್ವಚ್ಛತೆ, ಸಣ್ಣ ದುರಸ್ತಿ, ತಡೆಗಟ್ಟುವ ನಿರ್ವಹಣೆ — ಶೆಡ್ಯೂಲ್ ಮಾಡಿ.",
    },
    "services.facility.label": {
      en: "Facility maintenance",
      te: "సౌకర్యాల నిర్వహణ",
      kn: "ಸೌಲಭ್ಯಗಳ ನಿರ್ವಹಣೆ",
    },
    "services.facility.tip": {
      en: "Coordinate upkeep for shared spaces in apartments, campuses, and workplaces — not just individual homes.",
      te: "అపార్ట్‌మెంట్లు, క్యాంపస్‌లు, కార్యాలయాల్లో ఉమ్మడి స్థలాల నిర్వహణను సమన్వయం చేయండి — వ్యక్తిగత ఇళ్లకు మాత్రమే కాదు.",
      kn: "ಅಪಾರ್ಟ್‌ಮೆಂಟ್‌ಗಳು, ಕ್ಯಾಂಪಸ್‌ಗಳು, ಕಚೇರಿಗಳಲ್ಲಿ ಹಂಚಿದ ಸ್ಥಳಗಳ ನಿರ್ವಹಣೆಯನ್ನು ಸಮನ್ವಯಗೊಳಿಸಿ — ವೈಯಕ್ತಿಕ ಮನೆಗಳಿಗೆ ಮಾತ್ರವಲ್ಲ.",
    },
    "services.plumber.label": {
      en: "Find a plumber",
      te: "ప్లంబర్ కనుగొనండి",
      kn: "ಪ್ಲಂಬರ್ ಹುಡುಕಿ",
    },
    "services.plumber.tip": {
      en: "Browse plumbers who cover your Zonity and pre-book a visit on a clear schedule for repairs or routine checks.",
      te: "మీ జోనిటి కవర్ చేసే ప్లంబర్లను చూడండి, మరమ్మతులు లేదా రొటీన్ చెక్‌లకు స్పష్టమైన సమయంలో ముందుగా బుక్ చేయండి.",
      kn: "ನಿಮ್ಮ ಜೋನಿಟಿ ಕವರ್ ಮಾಡುವ ಪ್ಲಂಬರ್‌ಗಳನ್ನು ನೋಡಿ, ದುರಸ್ತಿ ಅಥವಾ ರೊಟೀನ್ ಚೆಕ್‌ಗಳಿಗೆ ಸ್ಪಷ್ಟ ಸಮಯದಲ್ಲಿ ಮುಂಚಿತವಾಗಿ ಬುಕ್ ಮಾಡಿ.",
    },
    "services.electrician.label": {
      en: "Find an electrician",
      te: "ఎలక్ట్రీషియన్ కనుగొనండి",
      kn: "ಎಲೆಕ್ಟ್ರಿಷಿಯನ್ ಹುಡುಕಿ",
    },
    "services.electrician.tip": {
      en: "Browse electricians who cover your Zonity and pre-book a visit on a clear schedule for repairs or routine checks.",
      te: "మీ జోనిటి కవర్ చేసే ఎలక్ట్రీషియన్లను చూడండి, మరమ్మతులు లేదా రొటీన్ చెక్‌లకు స్పష్టమైన సమయంలో ముందుగా బుక్ చేయండి.",
      kn: "ನಿಮ್ಮ ಜೋನಿಟಿ ಕವರ್ ಮಾಡುವ ಎಲೆಕ್ಟ್ರಿಷಿಯನ್‌ಗಳನ್ನು ನೋಡಿ, ದುರಸ್ತಿ ಅಥವಾ ರೊಟೀನ್ ಚೆಕ್‌ಗಳಿಗೆ ಸ್ಪಷ್ಟ ಸಮಯದಲ್ಲಿ ಮುಂಚಿತವಾಗಿ ಬುಕ್ ಮಾಡಿ.",
    },

    "services.cityRentals.label": {
      en: "Rentals across the city",
      te: "నగరం అంతా అద్దెలు",
      kn: "ನಗರದಾದ್ಯಂತ ಬಾಡಿಗೆಗಳು",
    },
    "services.cityRentals.tip": {
      en: "Search and enquire about rentals across the city — beyond your own Zonity — through the platform.",
      te: "ప్లాట్‌ఫారమ్ ద్వారా మీ జోనిటి దాటి నగరం అంతా అద్దెలు వెతకండి, విచారించండి.",
      kn: "ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಮೂಲಕ ನಿಮ್ಮ ಜೋನಿಟಿ ದಾಟಿ ನಗರದಾದ್ಯಂತ ಬಾಡಿಗೆಗಳನ್ನು ಹುಡುಕಿ, ವಿಚಾರಿಸಿ.",
    },
    "services.commercial.label": {
      en: "Delivery between commercial Zonities",
      te: "వాణిజ్య జోనిటిల మధ్య డెలివరీ",
      kn: "ವಾಣಿಜ್ಯ ಜೋನಿಟಿಗಳ ನಡುವೆ ಡೆಲಿವರಿ",
    },
    "services.commercial.tip": {
      en: "Move goods and deliveries between commercial Zonities that span more than one neighborhood on the platform.",
      te: "ప్లాట్‌ఫారమ్‌లో ఒకటి కంటే ఎక్కువ పొరుగు ప్రాంతాలు కలిగిన వాణిజ్య జోనిటిల మధ్య సరుకు, డెలివరీలు తరలించండి.",
      kn: "ಪ್ಲಾಟ್‌ಫಾರ್ಮ್‌ನಲ್ಲಿ ಒಂದಕ್ಕಿಂತ ಹೆಚ್ಚು ನೆರೆಹೊರೆಗಳನ್ನು ಒಳಗೊಂಡ ವಾಣಿಜ್ಯ ಜೋನಿಟಿಗಳ ನಡುವೆ ಸರಕು, ಡೆಲಿವರಿಗಳನ್ನು ಸಾಗಿಸಿ.",
    },
    "services.wholesale.label": {
      en: "Wholesale-to-retail delivery",
      te: "హోల్‌సేల్ నుండి రిటైల్ డెలివరీ",
      kn: "ಹೋಲ್‌ಸೇಲ್‌ನಿಂದ ರಿಟೇಲ್ ಡೆಲಿವರಿ",
    },
    "services.wholesale.tip": {
      en: "Move stock from wholesalers to retailers across Zonities — scheduled drops, clear routes, and less last-minute chasing.",
      te: "జోనిటిల మధ్య హోల్‌సేలర్ల నుండి రిటైలర్లకు స్టాక్ తరలించండి — షెడ్యూల్ డ్రాప్‌లు, స్పష్టమైన మార్గాలు, చివరి నిమిషపు తొందర తక్కువ.",
      kn: "ಜೋನಿಟಿಗಳ ನಡುವೆ ಹೋಲ್‌ಸೇಲರ್‌ಗಳಿಂದ ರಿಟೇಲರ್‌ಗಳಿಗೆ ಸ್ಟಾಕ್ ಸಾಗಿಸಿ — ನಿಗದಿತ ಡ್ರಾಪ್‌ಗಳು, ಸ್ಪಷ್ಟ ಮಾರ್ಗಗಳು, ಕೊನೆಯ ನಿಮಿಷದ ಓಡಾಟ ಕಡಿಮೆ.",
    },

    "services.mapNote": {
      en: "What you can use depends on what’s enabled and offered in your Zonity. Want to provide a service?",
      te: "మీరు ఉపయోగించేది మీ జోనిటిలో ఏమి ప్రారంభించబడింది, అందించబడుతోంది అనే దానిపై ఆధారపడి ఉంటుంది. సేవ అందించాలనుకుంటున్నారా?",
      kn: "ನೀವು ಬಳಸುವುದು ನಿಮ್ಮ ಜೋನಿಟಿಯಲ್ಲಿ ಏನು ಪ್ರಾರಂಭವಾಗಿದೆ, ನೀಡಲಾಗುತ್ತಿದೆ ಎಂಬುದರ ಮೇಲೆ ಅವಲಂಬಿಸಿದೆ. ಸೇವೆ ನೀಡಲು ಬಯಸುವಿರಾ?",
    },

    "about.eyebrow": { en: "About", te: "గురించి", kn: "ಬಗ್ಗೆ" },
    "about.heading": {
      en: "What is Zonity?",
      te: "Zonity అంటే ఏమిటి?",
      kn: "Zonity ಎಂದರೇನು?",
    },
    "about.lead": {
      en: "This is a digital platform that connects people, businesses, and services within geographically defined communities called <strong>Zonities</strong>.",
      te: "ఇది <strong>జోనిటిలు</strong> అనే భౌగోళికంగా నిర్వచించిన సమూహాల్లో ప్రజలు, వ్యాపారాలు, సేవలను కలిపే డిజిటల్ ప్లాట్‌ఫారమ్.",
      kn: "ಇದು <strong>ಜೋನಿಟಿಗಳು</strong> ಎಂಬ ಭೌಗೋಳಿಕವಾಗಿ ನಿರ್ದಿಷ್ಟಪಡಿಸಿದ ಸಮೂಹಗಳಲ್ಲಿ ಜನರು, ವ್ಯಾಪಾರಗಳು, ಸೇವೆಗಳನ್ನು ಕೊಂಡಿಸುವ ಡಿಜಿಟಲ್ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್.",
    },
    "about.follow": {
      en: "A <strong>Zonity</strong> is the group for your apartment, colony, street, or workplace — where those local services come together.",
      te: "<strong>జోనిటీ</strong> అనేది మీ అపార్ట్‌మెంట్, కాలనీ, వీధి లేదా కార్యాలయం కోసం ఒక గ్రూప్. అక్కడే మీ స్థానిక సేవలన్నీ లభిస్తాయి.",
      kn: "<strong>ಜೋನಿಟೀ</strong> ಎಂಬುದು ನಿಮ್ಮ ಅಪಾರ್ಟ್‌ಮೆಂಟ್, ಕಾಲೋನಿ, ಬೀದಿ ಅಥವಾ ಕಚೇರಿಗಾಗಿ ಒಂದು ಗ್ರೂಪ್. ಅಲ್ಲಿಯೇ ನಿಮ್ಮ ಸ್ಥಳೀಯ ಸೇವೆಗಳೆಲ್ಲಾ ಲಭ್ಯವಾಗುತ್ತವೆ.",
    },
    "about.visualAlt": {
      en: "Commercial and light-industrial Zonity with shops, workshops, and local trade",
      te: "దుకాణాలు, వర్క్‌షాప్‌లు, స్థానిక వ్యాపారంతో వాణిజ్య / లైట్-ఇండస్ట్రియల్ జోనిటి",
      kn: "ಅಂಗಡಿಗಳು, ವರ್ಕ್‌ಶಾಪ್‌ಗಳು, ಸ್ಥಳೀಯ ವ್ಯಾಪಾರದೊಂದಿಗೆ ವಾಣಿಜ್ಯ / ಲೈಟ್-ಇಂಡಸ್ಟ್ರಿಯಲ್ ಜೋನಿಟಿ",
    },
    "about.caption": {
      en: "Same local map with different mixes of services for homes and workspaces.",
      te: "ఇల్లు అయినా, కార్యాలయం అయినా — కావాల్సినవి వేరు, జోనిటి విధానం ఒకటే.",
      kn: "ಮನೆಗಳು, ಕಚೇರಿಗಳಿಗೆ — ವಿವಿಧ ಸೇವೆಗಳು, ಜೋನಿಟಿಯ ಕಾರ್ಯವಿಧಾನವೇ.",
    },
    "about.sealAlt": {
      en: "Zonity mark — people connected as a Z",
      te: "Zonity చిహ్నం — Zగా కలిసిన ప్రజలు",
      kn: "Zonity ಚಿಹ್ನೆ — Z ಆಗಿ ಕೂಡಿದ ಜನರು",
    },
    "about.sealLine": {
      en: "Connecting people and businesses around you.",
      te: "మీకు కావాల్సిన స్థానిక సేవలన్నింటిని మీకు చేరుస్తుంది.",
      kn: "ನಿಮಗೆ ಬೇಕಾದ ಸ್ಥಳೀಯ ಸೇವೆಗಳೆಲ್ಲವನ್ನೂ ನಿಮಗೆ ಕೊಂಡಿಸುತ್ತದೆ.",
    },

    "footer.app": {
      en: "Already in a Zonity? Open the app",
      te: "ఇప్పటికే జోనిటిలో ఉన్నారా? యాప్ తెరవండి",
      kn: "ಈಗಾಗಲೇ ಜೋನಿಟಿಯಲ್ಲಿದ್ದೀರಾ? ಆಪ್ ತೆರೆಯಿರಿ",
    },
    "footer.developers": { en: "Developers", te: "డెవలపర్లు", kn: "ಡೆವಲಪರ್‌ಗಳು" },
    "footer.privacy": { en: "Privacy", te: "గోప్యత", kn: "ಗೌಪ్యತೆ" },
  };
})(typeof window !== "undefined" ? window : globalThis);
