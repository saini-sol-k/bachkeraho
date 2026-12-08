#!/usr/bin/env node
/* Site generator: `node scripts/build.js`
   Har page ka header, footer, SEO tags (canonical, hreflang, JSON-LD) aur help box ek jagah se banta hai.
   Naya article: scripts/articles.js mein ek entry jodo (Hindi + English), phir build chalao.
   Koi npm package nahi chahiye. */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SITE = 'https://bachkeraho.pages.dev';
const TODAY = '2026-12-08';
const FONTS = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;800&family=Mukta:wght@400;600;700&display=swap" rel="stylesheet">';
const LOGO = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3 37 35H3Z" fill="#ffcf00" stroke="#151515" stroke-width="3" stroke-linejoin="round"/><rect x="18" y="14" width="4" height="11" rx="2" fill="#151515"/><circle cx="20" cy="29.5" r="2.3" fill="#151515"/></svg>';
const NAME = { hi: 'बचके रहो', en: 'Bachke Raho' };

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/* `node scripts/build.js --preview` → dist-preview/ mein ek copy jisme saare andar ke links relative hain,
   taaki site kisi bhi sub-path (dev preview) par chale. Production files repo root mein hi bante hain. */
const PREVIEW = process.argv.includes('--preview');
const OUT = PREVIEW ? path.join(ROOT, 'dist-preview') : ROOT;
const relLinks = (rel, html) => {
  const depth = rel.split('/').length - 1;
  const up = depth ? '../'.repeat(depth) : './';
  return html
    .replace(/(href|src)="\/(?!\/)([^"#]*)(#[^"]*)?"/g, (m, attr, p, hash) => {
      let target = p === '' || p.endsWith('/') ? p + 'index.html' : p;
      return `${attr}="${up}${target}${hash || ''}"`;
    })
    .replace('<meta name="theme-color"', '<meta name="claude:search" content="Dev preview of a Hindi and English website about avoiding online fraud in India: a scam checker for SMS and WhatsApp messages, scam alert articles, what to do after a fraud (1930 helpline), an EMI calculator and trust pages. Yellow and black warning-sign style.">\n<meta name="theme-color"');
};
const write = (rel, html) => {
  const f = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, PREVIEW && rel.endsWith('.html') ? relLinks(rel, html) : html);
  return rel;
};
if (PREVIEW) {
  fs.rmSync(OUT, { recursive: true, force: true });
  for (const f of fs.readdirSync(path.join(ROOT, 'assets'))) {
    fs.mkdirSync(path.join(OUT, 'assets'), { recursive: true });
    fs.copyFileSync(path.join(ROOT, 'assets', f), path.join(OUT, 'assets', f));
  }
}

/* ---------- shared pieces ---------- */
const UI = {
  hi: { checker: 'स्कैम चेकर', fraud: 'फ्रॉड हो गया?', all: 'सभी लेख', emi: 'EMI कैलकुलेटर', other: 'English', skip: 'सीधे मुख्य जानकारी पर जाएँ',
        smaller: 'अक्षर छोटे करें', bigger: 'अक्षर बड़े करें', home: 'होम', articles: 'लेख', tools: 'टूल',
        foot: 'ठगी से बचाव और पैसे की सही जानकारी, आसान हिंदी में।', notgov: 'हम कोई सरकारी वेबसाइट नहीं हैं। आधिकारिक शिकायत के लिए cybercrime.gov.in देखें।',
        about: 'हमारे बारे में', editorial: 'हम जानकारी कैसे जाँचते हैं', contact: 'संपर्क', privacy: 'प्राइवेसी पॉलिसी', disclaimer: 'डिस्क्लेमर', aff: 'एफ़िलिएट जानकारी',
        updated: 'अपडेट', read: 'पढ़ने का समय', min: 'मिनट', related: 'ये भी पढ़ें', faq: 'अक्सर पूछे जाने वाले सवाल', sources: 'स्रोत',
        share: 'WhatsApp पर परिवार को भेजें', ad: 'विज्ञापन',
        legal: 'यह लेख केवल जागरूकता के लिए है, कानूनी सलाह नहीं। नियम या प्रक्रिया बदल सकती है, आधिकारिक वेबसाइट ज़रूर देखें।' },
  en: { checker: 'Scam checker', fraud: 'Been scammed?', all: 'All articles', emi: 'EMI calculator', other: 'हिंदी', skip: 'Skip to main content',
        smaller: 'Smaller text', bigger: 'Bigger text', home: 'Home', articles: 'Articles', tools: 'Tools',
        foot: 'Plain-language help to avoid fraud and keep your money safe.', notgov: 'We are not a government website. For official complaints, visit cybercrime.gov.in.',
        about: 'About us', editorial: 'How we check facts', contact: 'Contact', privacy: 'Privacy policy', disclaimer: 'Disclaimer', aff: 'Affiliate disclosure',
        updated: 'Updated', read: 'Reading time', min: 'min', related: 'Read next', faq: 'Frequently asked questions', sources: 'Sources',
        share: 'Send to family on WhatsApp', ad: 'Advertisement',
        legal: 'This article is for awareness only and is not legal advice. Rules and processes can change, so always check the official website.' }
};
const HELP_SLUG = 'what-to-do-after-cyber-fraud';

const helpBox = (l) => l === 'hi'
  ? `<div class="box helpbox"><strong>पैसा चला गया? तुरंत कॉल करें</strong><span class="big">1930</span>राष्ट्रीय साइबर क्राइम हेल्पलाइन। ऑनलाइन शिकायत: <a href="https://cybercrime.gov.in">cybercrime.gov.in</a>। अपने बैंक को भी तुरंत बताएँ। जितनी जल्दी शिकायत होगी, पैसा रुकने की उम्मीद उतनी ज़्यादा है। <a href="/hi/articles/${HELP_SLUG}.html">पूरे कदम यहाँ पढ़ें</a>।</div>`
  : `<div class="box helpbox"><strong>Lost money? Call right away</strong><span class="big">1930</span>National Cyber Crime Helpline. Online complaint: <a href="https://cybercrime.gov.in">cybercrime.gov.in</a>. Tell your bank immediately too. The sooner you report, the better the chance of stopping the money. <a href="/en/articles/${HELP_SLUG}.html">See every step here</a>.</div>`;

function head({ lang, title, desc, url, alt, xdefault, jsonld = [], noindex = false }) {
  const links = [`<link rel="canonical" href="${SITE}${url}">`];
  if (alt) {
    links.push(`<link rel="alternate" hreflang="${lang}" href="${SITE}${url}">`);
    links.push(`<link rel="alternate" hreflang="${lang === 'hi' ? 'en' : 'hi'}" href="${SITE}${alt}">`);
    links.push(`<link rel="alternate" hreflang="x-default" href="${SITE}${xdefault || (lang === 'en' ? url : alt)}">`);
  }
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="${noindex ? 'noindex,follow' : 'index,follow,max-image-preview:large'}">
${links.join('\n')}
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE}${url}">
<meta property="og:site_name" content="${NAME[lang]}">
<meta name="theme-color" content="#ffcf00">
<link rel="icon" href="/assets/logo.svg" type="image/svg+xml">
${FONTS}
<link rel="stylesheet" href="/assets/site.css">
<script>document.documentElement.classList.add('js')</script>
${jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join('\n')}
</head>
<body>`;
}

function header(lang, alt, current) {
  const u = UI[lang], p = '/' + lang;
  const nav = [
    [`${p}/#check`, u.checker, 'check'],
    [`${p}/articles/${HELP_SLUG}.html`, u.fraud, 'fraud'],
    [`${p}/articles/`, u.all, 'all'],
    [`${p}/tools/emi-calculator.html`, u.emi, 'emi']
  ].map(([h, t, k]) => `<a href="${h}"${k === current ? ' aria-current="page"' : ''}>${t}</a>`).join('');
  const other = lang === 'hi' ? 'en' : 'hi';
  const menu = lang === 'hi' ? 'मेन्यू' : 'Menu';
  return `<a class="skip" href="#main">${u.skip}</a>
<div class="stripe"></div>
<header class="top">
  <a class="logo" href="${p}/">${LOGO}${NAME[lang]}</a>
  <div class="top-right">
    <a class="chip-btn" href="${alt || '/' + other + '/'}" hreflang="${other}" lang="${other}" data-lang="${other}">${u.other}</a>
    <button class="chip-btn menu-btn" type="button" aria-expanded="false" aria-controls="site-nav"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>${menu}</button>
  </div>
  <nav class="nav" id="site-nav" aria-label="${lang === 'hi' ? 'मुख्य मेन्यू' : 'Main menu'}">${nav}
    <span class="tools-bar"><button class="chip-btn" type="button" data-font="-1" aria-label="${u.smaller}">A−</button><button class="chip-btn" type="button" data-font="1" aria-label="${u.bigger}">A+</button></span>
  </nav>
</header>`;
}

function footer(lang) {
  const u = UI[lang];
  return `<footer>
  <div class="wrap">
    <p><strong style="color:var(--ink)">${NAME[lang]}</strong> · ${u.notgov}</p>
    <nav aria-label="${lang === 'hi' ? 'साइट की जानकारी' : 'Site information'}"><a href="/about.html">${u.about}</a><a href="/editorial-policy.html">${u.editorial}</a><a href="/contact.html">${u.contact}</a><a href="/privacy.html">${u.privacy}</a><a href="/disclaimer.html">${u.disclaimer}</a><a href="/affiliate-disclosure.html">${u.aff}</a></nav>
  </div>
</footer>
<script src="/assets/scam-rules.js" defer></script>
<script src="/assets/app.js" defer></script>
</body>
</html>
`;
}

const orgLd = { '@type': 'Organization', name: 'बचके रहो (Bachke Raho)', url: SITE + '/', logo: SITE + '/assets/logo.svg' };
const crumbsLd = (items) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + url })) });

/* ---------- articles ---------- */
const ARTICLES = require('./articles.js');

function articlePage(a, lang) {
  const c = a[lang], u = UI[lang], other = lang === 'hi' ? 'en' : 'hi';
  const url = `/${lang}/articles/${a.slug}.html`, alt = `/${other}/articles/${a.slug}.html`;
  const jsonld = [
    { '@context': 'https://schema.org', '@type': 'Article', headline: c.h1, description: c.desc, inLanguage: lang,
      datePublished: a.published, dateModified: a.updated, mainEntityOfPage: SITE + url,
      author: orgLd, publisher: orgLd },
    crumbsLd([[u.home, `/${lang}/`], [u.articles, `/${lang}/articles/`], [c.h1, url]])
  ];
  const related = a.related.map((s) => {
    const r = s === 'emi' ? { title: { hi: 'EMI कैलकुलेटर: लोन लेने से पहले किश्त जानें', en: 'EMI calculator: know your instalment before a loan' }[lang], href: `/${lang}/tools/emi-calculator.html` }
      : { title: ARTICLES.find((x) => x.slug === s)[lang].h1, href: `/${lang}/articles/${s}.html` };
    return `<li><a href="${r.href}">${esc(r.title)}</a></li>`;
  }).join('');
  const faq = c.faq.map(([q, ans]) => `<details><summary>${esc(q)}</summary><p>${ans}</p></details>`).join('');
  const srcs = a.sources.map(([n, h]) => `<a href="${h}">${n}</a>`).join(', ');
  return head({ lang, title: c.title, desc: c.desc, url, alt, jsonld }) + header(lang, alt, a.slug === HELP_SLUG ? 'fraud' : 'all') + `
<main id="main" class="article">
<nav class="crumbs" aria-label="breadcrumb"><a href="/${lang}/">${u.home}</a> › <a href="/${lang}/articles/">${u.articles}</a></nav>
<article>
<h1>${esc(c.h1)}</h1>
<p class="meta">${u.updated}: <time datetime="${a.updated}">${c.date}</time> · ${u.read}: ${c.mins} ${u.min}</p>
${c.body.replace('{{AD}}', `<div class="ad" aria-label="${u.ad}">${u.ad}</div>`).replace('{{HELP}}', a.slug === HELP_SLUG ? '' : helpBox(lang))}
<h2>${u.faq}</h2>
${faq}
<p style="margin-top:28px"><a class="btn btn-wa" data-share="${esc(c.shareText)}" href="#">${u.share}</a></p>
<h2>${u.related}</h2>
<ul class="related">${related}</ul>
<p class="sources">${u.sources}: ${srcs}. ${u.legal}</p>
</article>
</main>
` + footer(lang);
}

function articlesIndex(lang) {
  const u = UI[lang], other = lang === 'hi' ? 'en' : 'hi';
  const url = `/${lang}/articles/`, alt = `/${other}/articles/`;
  const title = lang === 'hi' ? 'सभी लेख: नए स्कैम और उनसे बचाव | बचके रहो' : 'All articles: new scams and how to stay safe | Bachke Raho';
  const desc = lang === 'hi' ? 'भारत में चल रहे ऑनलाइन फ्रॉड और स्कैम की आसान हिंदी में जानकारी: कैसे पहचानें, कैसे बचें और फ्रॉड हो जाए तो क्या करें।'
    : 'Plain-language guides to online frauds and scams in India: how to spot them, how to stay safe and what to do if you have been scammed.';
  const cards = ARTICLES.map((a) => `<article class="card"><span class="tag">${a[lang].tag}</span><h3>${esc(a[lang].h1)}</h3><p>${esc(a[lang].summary)}</p><a class="more" href="/${lang}/articles/${a.slug}.html">${lang === 'hi' ? 'पूरा पढ़ें' : 'Read more'}</a></article>`).join('');
  return head({ lang, title, desc, url, alt, jsonld: [crumbsLd([[u.home, `/${lang}/`], [u.articles, url]])] }) + header(lang, alt, 'all') + `
<main id="main" class="band"><div class="wrap">
<h1>${lang === 'hi' ? 'सभी लेख' : 'All articles'}</h1>
<p>${desc}</p>
<div class="grid">${cards}</div>
</div></main>
` + footer(lang);
}

/* ---------- home ---------- */
function home(lang) {
  const u = UI[lang], other = lang === 'hi' ? 'en' : 'hi';
  const url = `/${lang}/`, alt = `/${other}/`;
  const T = require('./home-text.js')[lang];
  const cards = ARTICLES.map((a) => `<article class="card"><span class="tag">${a[lang].tag}</span><h3>${esc(a[lang].h1)}</h3><p>${esc(a[lang].summary)}</p><a class="more" href="/${lang}/articles/${a.slug}.html">${lang === 'hi' ? 'कैसे बचें, पूरा पढ़ें' : 'How to stay safe'}</a></article>`).join('');
  const jsonld = [
    { '@context': 'https://schema.org', '@type': 'WebSite', name: NAME[lang], url: SITE + url, inLanguage: lang, publisher: orgLd },
    { '@context': 'https://schema.org', '@type': 'WebApplication', name: T.toolName, url: SITE + url + '#check', applicationCategory: 'SecurityApplication', operatingSystem: 'Any', inLanguage: lang, offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' } }
  ];
  return head({ lang, title: T.title, desc: T.desc, url, alt, xdefault: '/', jsonld }) + header(lang, alt, 'check') + `
<main id="main">
<section class="hero band" id="check">
  <div class="wrap">
    <h1>${T.h1}</h1>
    <p class="lead">${T.lead}</p>
    <div class="checker">
      <div class="ck-in">
        <label for="msg">${T.label}</label>
        <textarea id="msg" spellcheck="false">${esc(T.prefill)}</textarea>
        <div class="row"><button class="btn-dark" type="button" id="ck-go">${T.go}</button><button type="button" id="ck-clear">${T.clear}</button></div>
        <div class="note">${T.try}</div>
        <div class="row" id="samples"></div>
        <script type="application/json" id="samples-data">${JSON.stringify(T.samples).replace(/</g, '\\u003c')}</script>
      </div>
      <div class="ck-out" aria-live="polite">
        <div class="verdict"><svg class="sign" viewBox="0 0 80 70" aria-hidden="true"><path id="tri" d="M40 4 76 66H4Z" fill="#8a8a8a" stroke="#151515" stroke-width="4" stroke-linejoin="round"/><rect x="36.5" y="24" width="7" height="24" rx="3.5" fill="#fff"/><circle cx="40" cy="56" r="4" fill="#fff"/></svg>
          <div><div class="vt" id="vt"></div><div class="note" id="vs"></div></div></div>
        <div class="meter"><i id="bar"></i></div>
        <ul class="flags" id="flags"></ul>
        <a class="btn btn-wa" id="ck-share" href="#" hidden>${T.shareResult}</a>
        <div class="note">${T.caveat}</div>
      </div>
    </div>
  </div>
</section>

<section class="help band" id="help">
  <div class="wrap">
    <div>
      <h2>${T.helpH}</h2>
      <div class="num">1930</div>
      <p>${T.helpP}</p>
      <p><a class="btn btn-dark" style="border-color:var(--y)" href="/${lang}/articles/${HELP_SLUG}.html">${T.helpBtn}</a></p>
    </div>
    <ol class="steps">${T.steps.map(([s, d]) => `<li><div><strong>${s}</strong>${d}</div></li>`).join('')}</ol>
  </div>
</section>

<section class="band" id="alerts">
  <div class="wrap">
    <h2 style="margin-top:0">${T.alertsH}</h2>
    <div class="grid">${cards}</div>
    <p style="margin-top:18px"><a href="/${lang}/articles/">${u.all} →</a></p>
  </div>
</section>

<section class="band" style="border-top:1px solid var(--line)">
  <div class="wrap">
    <h2 style="margin-top:0">${T.toolsH}</h2>
    <div class="grid">
      <article class="card"><span class="tag">${u.tools}</span><h3>${u.emi}</h3><p>${T.emiP}</p><a class="more" href="/${lang}/tools/emi-calculator.html">${T.open}</a></article>
    </div>
  </div>
</section>
</main>
` + footer(lang);
}

/* ---------- EMI tool ---------- */
function emiPage(lang) {
  const u = UI[lang], other = lang === 'hi' ? 'en' : 'hi';
  const url = `/${lang}/tools/emi-calculator.html`, alt = `/${other}/tools/emi-calculator.html`;
  const T = require('./emi-text.js')[lang];
  const jsonld = [
    { '@context': 'https://schema.org', '@type': 'WebApplication', name: T.h1, url: SITE + url, applicationCategory: 'FinanceApplication', operatingSystem: 'Any', inLanguage: lang, offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' } },
    crumbsLd([[u.home, `/${lang}/`], [u.tools, url], [T.h1, url]])
  ];
  return head({ lang, title: T.title, desc: T.desc, url, alt, jsonld }) + header(lang, alt, 'emi') + `
<main id="main" class="band"><div class="wrap">
<nav class="crumbs" aria-label="breadcrumb"><a href="/${lang}/">${u.home}</a> › ${u.tools}</nav>
<h1>${T.h1}</h1>
<p>${T.lead}</p>
<div class="calc">
  <div class="panel">
    <div class="f"><label for="amt">${T.amt} <output id="amtO" for="amt"></output></label><input type="range" id="amt" min="50000" max="5000000" step="50000" value="500000"></div>
    <div class="f"><label for="rate">${T.rate} <output id="rateO" for="rate"></output></label><input type="range" id="rate" min="6" max="30" step="0.25" value="11"></div>
    <div class="f"><label for="yrs">${T.yrs} <output id="yrsO" for="yrs"></output></label><input type="range" id="yrs" min="1" max="30" step="1" value="5"></div>
  </div>
  <div class="panel" aria-live="polite">
    <div class="note">${T.monthly}</div>
    <div class="big-num" id="emi"></div>
    <div class="split"><i id="pBar" style="background:var(--black)"></i><i id="iBar" style="background:var(--y)"></i></div>
    <div class="legend"><span style="--c:var(--black)" id="pL" data-l="${T.principal}"></span><span style="--c:var(--y)" id="iL" data-l="${T.interest}"></span></div>
    <p>${T.total}: <strong id="totO"></strong></p>
    <div class="aff"><h3>${T.affH}</h3><p>${T.affP}</p><small>${T.affNote}</small></div>
  </div>
</div>
<h2>${T.schedH}</h2>
<div class="scroll"><table><thead><tr><th>${T.year}</th><th>${T.principal}</th><th>${T.interest}</th><th>${T.balance}</th></tr></thead><tbody id="sched"></tbody></table></div>
${T.body}
</div></main>
` + footer(lang);
}

/* ---------- root + legal ---------- */
function rootPage() {
  return head({ lang: 'hi', title: 'बचके रहो | Bachke Raho: ऑनलाइन फ्रॉड से बचाव', desc: 'ऑनलाइन फ्रॉड से बचने और पैसा सुरक्षित रखने की आसान जानकारी, हिंदी और English में। Plain-language help to avoid online fraud, in Hindi and English.', url: '/',
    jsonld: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'बचके रहो (Bachke Raho)', url: SITE + '/', publisher: orgLd }] })
    .replace('<link rel="canonical" href="' + SITE + '/">', `<link rel="canonical" href="${SITE}/">\n<link rel="alternate" hreflang="hi" href="${SITE}/hi/">\n<link rel="alternate" hreflang="en" href="${SITE}/en/">\n<link rel="alternate" hreflang="x-default" href="${SITE}/">`) + `
<div class="stripe"></div>
<main id="main" class="choose" style="min-height:80vh">
  <div>
    <div class="logo" style="justify-content:center;font-size:34px">${LOGO}बचके रहो</div>
    <h1 style="font-size:clamp(26px,4vw,38px)">अपनी भाषा चुनें<br><span lang="en">Choose your language</span></h1>
    <div class="row" id="lang-suggest"><a class="btn" href="/hi/" data-lang="hi">हिंदी</a><a class="btn" href="/en/" data-lang="en" lang="en">English</a></div>
    <p class="note" style="margin-top:24px">ऑनलाइन फ्रॉड से बचाव की आसान जानकारी · <span lang="en">Plain-language help to avoid online fraud</span></p>
  </div>
</main>
<script src="/assets/app.js" defer></script>
</body>
</html>
`;
}

function legalPage(file, P) {
  const url = '/' + file;
  return head({ lang: 'hi', title: P.title, desc: P.desc, url }) + header('hi', '/en/', '') + `
<main id="main" class="article">
<h1>${P.h1}</h1>
<p class="meta">अपडेट: 8 दिसंबर 2026</p>
${P.hi}
<hr style="margin:40px 0;border:0;border-top:2px solid var(--line)">
<section lang="en">
<h2>${P.enH}</h2>
${P.en}
</section>
</main>
` + footer('hi');
}

function notFound() {
  return head({ lang: 'hi', title: 'पेज नहीं मिला | बचके रहो', desc: 'यह पेज नहीं मिला।', url: '/404.html', noindex: true }) + header('hi', '/en/', '') + `
<main id="main" class="band"><div class="wrap">
<h1>यह पेज नहीं मिला</h1>
<p>हो सकता है लिंक गलत हो या पेज हटा दिया गया हो। <span lang="en">This page was not found.</span></p>
<div class="row"><a class="btn btn-dark" href="/hi/#check">स्कैम चेकर खोलें</a><a class="btn" href="/hi/articles/${HELP_SLUG}.html">फ्रॉड हो गया? क्या करें</a><a class="btn" href="/en/" lang="en">English home</a></div>
</div></main>
` + footer('hi');
}

/* ---------- build ---------- */
const out = [];
const sitemap = [];
const addMap = (url, pair, lastmod) => sitemap.push({ url, pair, lastmod });

out.push(write('index.html', rootPage()));
addMap('/', null, TODAY);
for (const l of ['hi', 'en']) {
  const o = l === 'hi' ? 'en' : 'hi';
  out.push(write(`${l}/index.html`, home(l))); addMap(`/${l}/`, `/${o}/`, TODAY);
  out.push(write(`${l}/articles/index.html`, articlesIndex(l))); addMap(`/${l}/articles/`, `/${o}/articles/`, TODAY);
  out.push(write(`${l}/tools/emi-calculator.html`, emiPage(l))); addMap(`/${l}/tools/emi-calculator.html`, `/${o}/tools/emi-calculator.html`, TODAY);
  for (const a of ARTICLES) {
    out.push(write(`${l}/articles/${a.slug}.html`, articlePage(a, l)));
    addMap(`/${l}/articles/${a.slug}.html`, `/${o}/articles/${a.slug}.html`, a.updated);
  }
}
const LEGAL = require('./legal-text.js');
for (const [file, P] of Object.entries(LEGAL)) { out.push(write(file, legalPage(file, P))); addMap('/' + file, null, TODAY); }
out.push(write('404.html', notFound()));

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemap.map((s) => {
  const lang = s.url.startsWith('/en/') ? 'en' : 'hi';
  const alts = s.pair ? `\n    <xhtml:link rel="alternate" hreflang="${lang}" href="${SITE}${s.url}"/>\n    <xhtml:link rel="alternate" hreflang="${lang === 'hi' ? 'en' : 'hi'}" href="${SITE}${s.pair}"/>` : '';
  return `  <url>\n    <loc>${SITE}${s.url}</loc>\n    <lastmod>${s.lastmod}</lastmod>${alts}\n  </url>`;
}).join('\n')}
</urlset>
`;
out.push(write('sitemap.xml', xml));
console.log('Built ' + out.length + ' files');
