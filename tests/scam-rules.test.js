/* Run: node tests/scam-rules.test.js
   Har rule ke liye: fraud message pakda jaaye, normal message na pakda jaaye (CLAUDE.md 4.12). */
const assert = require('assert');
const { check } = require('../assets/scam-rules.js');

const danger = [
  'प्रिय ग्राहक, आपका बिजली कनेक्शन आज रात 9:30 बजे काट दिया जाएगा। तुरंत 9876543210 पर संपर्क करें।',
  'Dear customer, your bank account will be blocked today. Update KYC immediately: http://bank-kyc-update.xyz',
  'मैं CBI से बोल रहा हूँ। आपके नाम के पार्सल में ड्रग मिला है। आप डिजिटल अरेस्ट में हैं।',
  'Please share the OTP sent to your phone to receive your refund',
  'Install AnyDesk so our officer can update your electricity bill',
  'Wedding invitation, open the file: shaadi-card.apk'
];
const caution = [
  'घर बैठे रोज़ कमाएँ, बस YouTube वीडियो like करें',
  'Congratulations! You won a lucky draw prize'
];
const clear = [
  'आपका ₹249 का रिचार्ज सफल रहा। वैलिडिटी 28 दिन।',
  'Your recharge of Rs 249 was successful. Validity 28 days.',
  'Rs 500 debited from A/c XX1234 on 08-12. Not you? Call 18001234567.',
  'कल शाम 6 बजे घर पर पूजा है, ज़रूर आना।',
  'Your order has been delivered. Thank you for shopping with us.'
];

let n = 0;
for (const m of danger) { assert.strictEqual(check(m).level, 'danger', 'danger missed: ' + m); n++; }
for (const m of caution) { assert.notStrictEqual(check(m).level, 'clear', 'caution missed: ' + m); n++; }
for (const m of clear) { assert.strictEqual(check(m).level, 'clear', 'false alarm: ' + m + ' → ' + check(m).hits.map((h) => h.id)); n++; }
assert.strictEqual(check('').level, 'empty'); n++;
console.log('scam-rules: ' + n + ' tests passed');
