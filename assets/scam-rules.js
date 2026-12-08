/* Scam checker rules (CLAUDE.md 4.12). Runs in the browser and in Node tests.
   Each rule: id, pattern, weight (1 = halka shaq, 3 = pakka khatra), and a message in hi + en.
   Naya rule jodo toh tests/scam-rules.test.js mein ek fraud aur ek normal message bhi jodo. */
(function (root) {
  var rules = [
    { id: 'otp', w: 3, re: /\botp\b|ओटीपी|\bpin\b|पिन\s?(नंबर|बताएँ|बताइए|डालें)|\bcvv\b/i,
      hi: 'OTP, PIN या CVV माँगा जा रहा है। बैंक कभी ये नहीं माँगता।',
      en: 'It asks for an OTP, PIN or CVV. Banks never ask for these.' },
    { id: 'kyc', w: 2, re: /\bkyc\b|केवाईसी/i,
      hi: 'KYC अपडेट के नाम पर डराया जा रहा है।',
      en: 'It uses a "KYC update" to scare you.' },
    { id: 'link', w: 2, re: /https?:\/\/|www\.|bit\.ly|tinyurl|\.xyz\b|\.top\b|\.click\b/i,
      hi: 'मैसेज में लिंक है। अनजान लिंक न खोलें।',
      en: 'The message contains a link. Do not open unknown links.' },
    { id: 'apk', w: 4, re: /\.apk\b|apk\s?(file|फ़ाइल|फाइल)/i,
      hi: 'APK फ़ाइल है। इसे खोलने से फ़ोन हैक हो सकता है।',
      en: 'It has an APK file. Opening it can hack your phone.' },
    { id: 'urgent', w: 2, re: /आज रात|तुरंत|turant|urgent|immediately|within 24 hours|24 घंटे|अभी कॉल|call now|last warning|अंतिम चेतावनी/i,
      hi: 'जल्दबाज़ी का दबाव डाला जा रहा है।',
      en: 'It pushes you to act in a hurry.' },
    { id: 'power', w: 2, re: /बिजली|bijli|electricity|power (will be )?(cut|disconnect)/i,
      hi: 'बिजली काटने की धमकी, ये आम फ्रॉड है।',
      en: 'It threatens to cut your electricity, a common scam.' },
    { id: 'police', w: 3, re: /\bcbi\b|police|पुलिस|customs|कस्टम|ड्रग|drugs|narcotics|money laundering|मनी लॉन्ड्रिंग|गिरफ़्तार|गिरफ्तार/i,
      hi: 'पुलिस/CBI/कस्टम का नाम लिया गया है। कोई एजेंसी वीडियो कॉल पर गिरफ़्तार नहीं करती।',
      en: 'It uses the name of police/CBI/customs. No agency arrests anyone on a video call.' },
    { id: 'arrest', w: 4, re: /digital arrest|डिजिटल अरेस्ट|arrest warrant|अरेस्ट वारंट|video call (par|पर) (रहें|raho|stay)|stay on the video call/i,
      hi: '"डिजिटल अरेस्ट" या वीडियो कॉल पर बने रहने को कहा गया है। कानून में ऐसा कुछ नहीं होता, ये पक्का फ्रॉड है।',
      en: 'It mentions a "digital arrest" or asks you to stay on a video call. No such thing exists in law; this is a scam.' },
    { id: 'prize', w: 2, re: /lottery|लॉटरी|prize|इनाम|you (have )?won|आपने जीत|kbc|lucky draw/i,
      hi: 'इनाम या लॉटरी का लालच दिया जा रहा है।',
      en: 'It lures you with a prize or lottery.' },
    { id: 'job', w: 2, re: /part.?time|\btask\b|टास्क|घर बैठे|work from home|रोज़ कमाएँ|रोज कमाएं|daily income|earn \S*\s?(daily|per day)|like (कर|करें|and earn)/i,
      hi: 'आसान कमाई या टास्क का लालच।',
      en: 'It promises easy money or paid "tasks".' },
    { id: 'block', w: 2, re: /\bblock(ed)?\b|ब्लॉक|बंद हो जाएगा|बंद कर दिया जाएगा|suspend|freeze|deactivat/i,
      hi: 'अकाउंट या सिम बंद करने की धमकी।',
      en: 'It threatens to block your account or SIM.' },
    { id: 'refund', w: 2, re: /refund|रिफंड|गलती से|by mistake|wrongly (sent|credited)|cashback/i,
      hi: 'रिफंड या "गलती से पैसा भेजा" वाली कहानी।',
      en: 'A "refund" or "sent money by mistake" story.' },
    { id: 'remote', w: 3, re: /anydesk|teamviewer|quick ?support|rustdesk|screen ?share|स्क्रीन शेयर/i,
      hi: 'स्क्रीन शेयर ऐप डाउनलोड करवाया जा रहा है।',
      en: 'It asks you to install a screen-sharing app.' },
    { id: 'invest', w: 2, re: /guaranteed (return|profit)|पक्का मुनाफ़ा|पक्का मुनाफा|double (your )?money|पैसा डबल|stock tips?|ipo allotment|trading group/i,
      hi: 'पक्के मुनाफ़े या शेयर टिप्स का लालच।',
      en: 'It promises guaranteed profits or stock tips.' },
    { id: 'phone', w: 1, re: /(?:^|\D)(?:\+?91[\s-]?)?[6-9]\d{9}(?!\d)/,
      hi: 'किसी अनजान मोबाइल नंबर पर संपर्क करने को कहा गया है।',
      en: 'It asks you to contact an unknown mobile number.' }
  ];

  function check(text) {
    var t = String(text || '');
    var hits = t.trim() ? rules.filter(function (r) { return r.re.test(t); }) : [];
    var score = hits.reduce(function (a, r) { return a + r.w; }, 0);
    var level = !t.trim() ? 'empty' : score >= 4 ? 'danger' : score > 0 ? 'caution' : 'clear';
    return { hits: hits, score: score, level: level };
  }

  var api = { rules: rules, check: check };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.ScamRules = api;
})(this);
