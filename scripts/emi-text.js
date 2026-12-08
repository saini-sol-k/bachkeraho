/* EMI calculator page text (hi + en). */
module.exports = {
  hi: {
    title: 'EMI कैलकुलेटर: लोन की मासिक किश्त और कुल ब्याज | बचके रहो',
    desc: 'होम, कार या पर्सनल लोन की EMI, कुल ब्याज और साल-दर-साल बचा हुआ लोन तुरंत जानें। मुफ़्त, आसान हिंदी EMI कैलकुलेटर।',
    h1: 'EMI कैलकुलेटर: लोन लेने से पहले किश्त जानें',
    lead: 'लोन की रकम, ब्याज दर और समय चुनें। हर महीने की किश्त, कुल ब्याज और साल-दर-साल का हिसाब तुरंत दिखेगा।',
    amt: 'लोन रकम', rate: 'ब्याज दर (सालाना)', yrs: 'समय',
    monthly: 'हर महीने की EMI', principal: 'मूल रकम', interest: 'ब्याज', total: 'कुल चुकाना होगा',
    affH: 'कम ब्याज पर लोन ढूँढ रहे हैं?', affP: 'लोन लेने से पहले अलग-अलग बैंकों की ब्याज दर और फ़ीस ज़रूर मिलाएँ। सिर्फ़ RBI में रजिस्टर्ड बैंक या NBFC से ही लोन लें।',
    affNote: 'किसी अनजान लोन ऐप या "बिना कागज़ तुरंत लोन" वाले मैसेज से बचें।',
    schedH: 'साल-दर-साल हिसाब', year: 'साल', balance: 'बचा हुआ लोन',
    body: `<h2>EMI कैसे निकाली जाती है?</h2>
<p>EMI = P × r × (1 + r)<sup>n</sup> ÷ ((1 + r)<sup>n</sup> − 1)</p>
<ul><li><strong>P</strong> = लोन की रकम</li><li><strong>r</strong> = महीने की ब्याज दर (सालाना दर ÷ 12 ÷ 100)</li><li><strong>n</strong> = कुल महीने</li></ul>
<p>उदाहरण: ₹5,00,000 का लोन, 11% सालाना ब्याज, 5 साल के लिए लें तो EMI लगभग ₹10,871 बनती है और कुल ब्याज लगभग ₹1,52,273।</p>
<h2>ध्यान रखें</h2>
<ul><li>ये अंदाज़ा है। बैंक की प्रोसेसिंग फ़ीस, बीमा और टैक्स इसमें शामिल नहीं हैं।</li><li>लोन का समय बढ़ाने से EMI घटती है, लेकिन कुल ब्याज बढ़ जाता है।</li><li>EMI आपकी महीने की कमाई के एक तिहाई से ज़्यादा न हो, तो बेहतर है।</li></ul>
<div class="box warn"><strong>लोन ऐप फ्रॉड से सावधान:</strong> जो ऐप बिना जाँच तुरंत लोन दे और फिर आपकी कॉन्टैक्ट लिस्ट या फ़ोटो माँगे, उससे दूर रहें। ऐसा हो तो 1930 पर शिकायत करें।</div>`
  },
  en: {
    title: 'EMI calculator: monthly loan instalment and total interest',
    desc: 'Work out the EMI, total interest and year-by-year balance for a home, car or personal loan in rupees. Free and simple EMI calculator.',
    h1: 'EMI calculator: know your instalment before you borrow',
    lead: 'Pick the loan amount, interest rate and tenure. Your monthly instalment, total interest and a year-by-year breakdown appear instantly.',
    amt: 'Loan amount', rate: 'Interest rate (yearly)', yrs: 'Tenure',
    monthly: 'Monthly EMI', principal: 'Principal', interest: 'Interest', total: 'Total to repay',
    affH: 'Looking for a cheaper loan?', affP: 'Before borrowing, compare interest rates and fees across banks. Borrow only from RBI-registered banks or NBFCs.',
    affNote: 'Avoid unknown loan apps and "instant loan, no documents" messages.',
    schedH: 'Year-by-year breakdown', year: 'Year', balance: 'Balance left',
    body: `<h2>How is EMI calculated?</h2>
<p>EMI = P × r × (1 + r)<sup>n</sup> ÷ ((1 + r)<sup>n</sup> − 1)</p>
<ul><li><strong>P</strong> = loan amount</li><li><strong>r</strong> = monthly interest rate (yearly rate ÷ 12 ÷ 100)</li><li><strong>n</strong> = number of months</li></ul>
<p>Example: a ₹5,00,000 loan at 11% a year for 5 years has an EMI of about ₹10,871 and total interest of about ₹1,52,273.</p>
<h2>Keep in mind</h2>
<ul><li>This is an estimate. Processing fees, insurance and taxes are not included.</li><li>A longer tenure lowers the EMI but raises the total interest.</li><li>It is safer if your EMI stays under a third of your monthly income.</li></ul>
<div class="box warn"><strong>Beware of loan app fraud:</strong> stay away from apps that lend instantly without checks and then ask for your contacts or photos. If this happens, report it on 1930.</div>`
  }
};
