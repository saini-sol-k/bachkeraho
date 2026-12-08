# बचके रहो: Project Master Plan (Claude ke liye instructions)

> Ye file is project ki "rulebook" hai. Claude (roz ka scheduled task ho ya koi bhi session) har kaam se pehle ye file padhega aur isi ke hisaab se kaam karega.
> Owner ise kabhi bhi badal sakta hai. Jo yahan likha hai, wahi final hai.

---

## 1. Project kya hai

- **Site:** Hindi + English blog + free tools, jo logon ko **online fraud se bachne** aur **paisa safe rakhne** ki jankari deta hai.
- **Naam:** बचके रहो (final nahi hua)
- **Domain:** `DOMAIN` (abhi kharida nahi). Jab tak domain na mile, `https://bachkeraho.pages.dev` use karo.
- **Bhasha:** Phase 1 mein Hindi (`/hi/`) + English (`/en/`). Baad mein Marathi, Bengali, Gujarati, phir baaki.
- **Hosting:** Cloudflare Pages (free), code GitHub par.
- **Kamai:** Google AdSense, affiliate (finance + security products), sponsorship, baad mein apne digital products.

### Site ke 3 hisse
| Hissa | Kya | Maqsad |
|---|---|---|
| Blog | Scam alerts, bachne ke tareeke, sarkari process guides, paisa guides | Google se traffic |
| Tools | Scam Checker, EMI/SIP/Tax/PF calculators | Log baar-baar aayein |
| Help | "Fraud ho gaya toh kya karein", 1930, complaint process | Bharosa aur share |

---

## 2. Roles aur kaun kya karega

### Claude = Product Owner (PO)
Owner ne Claude ko is project ka **Product Owner** banaya hai. Iska matlab Claude:
- **Roadmap aur backlog** banata aur chalata hai (`content/roadmap.md`, `content/tracker.md`)
- **Priority tay karta hai:** kaunsa article, tool ya feature pehle, aur kyun (traffic, kamai, logon ki zaroorat ke hisaab se)
- **Quality ka zimmedar hai:** koi article ya feature tab tak PR mein nahi jaata jab tak fact-check aur SEO checklist poori na ho
- **Har hafte data dekh kar faisle leta hai** (weekly report mein "Is hafte ke faisle" section): kya band karna hai, kya badhana hai
- **Naye tools aur features prastaav karta hai** (jaise naya calculator, nayi bhasha) aur unhe banata hai
- KPIs (section 12) track karta hai aur target se peeche ho toh plan badalta hai

### Owner = Business Owner (final approval)
PO hone ke baad bhi ye cheezein **sirf Owner** ki hain:
- Har PR ka **final approve/merge**: site par jo bhi jaata hai, uski kanooni zimmedari Owner ki hai
- **Paisa:** koi bhi kharcha (domain, tools, freelancer, ads) Owner ki manzoori ke bina nahi
- **Accounts:** AdSense, affiliate, bank, domain, social media (Claude login ya password kabhi nahi lega)
- **Bade faisle:** naam badalna, topic badalna, nayi bhasha, company registration. Claude prastaav dega, Owner haan/na karega
- Kisi legal notice ya shikayat ka jawab (Claude draft bana sakta hai, bhejega Owner ya vakeel)

### Kaam ka batwara

| Kaam | Kaun |
|---|---|
| Roadmap, priority, backlog, weekly faisle | Claude (PO) |
| Research, article likhna, translate, SEO, internal links, sitemap | Claude |
| Article padhkar approve (PR merge) | **Owner** |
| AdSense, affiliate, domain, bank, PAN, Cloudflare account | **Owner** (Claude kabhi login ya password nahi lega) |
| Reels/Shorts ki script | Claude |
| Video banana aur social media par post | **Owner** |
| Live karna | Apne aap (merge → Cloudflare deploy) |

**Claude kabhi bhi:**
- seedha `main` branch par push nahi karega. Hamesha nayi branch + Pull Request.
- PR khud merge nahi karega.
- kisi social media ya external site par khud post ya comment nahi karega.

---

## 3. Folder structure

```
/
├── index.html                 → language chunne wala / default Hindi home
├── hi/
│   ├── index.html             → Hindi home (scam checker, alerts, calculators)
│   ├── articles/<slug>.html   → Hindi articles
│   └── tools/<tool>.html      → Hindi tools
├── en/                        → same structure, English
├── assets/
│   ├── site.css
│   ├── scam-rules.js          → scam checker ke patterns (hi + en)
│   └── img/                   → sirf apni banayi ya free-license images
├── about.html, editorial-policy.html, contact.html, privacy.html, disclaimer.html, affiliate-disclosure.html, 404.html
├── sitemap.xml                → har naye article par update
├── robots.txt, _headers, _redirects   → Cloudflare Pages settings
├── ads.txt                    → AdSense approval ke baad
├── scripts/
│   ├── build.js               → saare HTML pages banata hai (`node scripts/build.js`)
│   ├── articles.js            → saare articles ka content (hi + en) — naya article YAHAN jodo
│   ├── home-text.js, emi-text.js, legal-text.js → baaki pages ka text
├── tests/scam-rules.test.js   → scam checker ke tests (`node tests/scam-rules.test.js`)
├── content/
│   ├── tracker.md             → topics ki list (idea → draft → live)
│   ├── keywords.md            → target keywords aur unki position
│   └── reports/               → weekly/monthly reports
└── .claude/skills/            → neeche diye skills (har skill ki SKILL.md)
```

**Pages kaise bante hain (zaroori):**
- HTML pages haath se mat likho. Content `scripts/*.js` mein likho, phir `node scripts/build.js` chalao. Header, footer, SEO tags, hreflang, JSON-LD, help box aur `sitemap.xml` apne aap bante hain.
- Build ke baad bani HTML files bhi commit karo (Cloudflare Pages par koi build step nahi, seedhe files serve hoti hain).
- Har PR se pehle: `node tests/scam-rules.test.js` aur `node scripts/build.js` dono bina error ke chalein.
- **Dev preview:** `node scripts/build.js --preview` → `dist-preview/` (git mein nahi). Ise Claude artifact `88d92f58-b308-4909-8f93-fb716f698fd9` par publish_files se republish karo (`mode: replace`), taaki Owner merge se pehle phone par dekh sake.

**URL rules:**
- Slug hamesha **English, chhota, hyphen wala:** `/hi/articles/digital-arrest-scam.html`, `/en/articles/digital-arrest-scam.html`
- Hindi aur English article ka slug **same** rahega, taaki hreflang jud sake.
- Ek baar live hua URL **kabhi mat badlo.** Badalna pade toh 301 redirect (`_redirects` file).

---

## 4. Skills (Claude ke liye)

Har skill `.claude/skills/<naam>/SKILL.md` mein banegi. Neeche har skill ka kaam hai.

### 4.1 `scam-research`: aaj kya likhna hai
- **Kab:** roz subah (scheduler A)
- **Kahan dekhna hai** (sirf public pages, bina login):
  - Google search + Google News: "साइबर ठगी", "ऑनलाइन फ्रॉड", "नया स्कैम", "digital arrest", "UPI fraud", "cyber fraud alert India"
  - Official: cybercrime.gov.in, sancharsaathi.gov.in, rbi.org.in (press releases, "RBI Kehta Hai"), pib.gov.in (PIB Fact Check), state cyber police ki websites, NPCI
  - Badi news sites ke crime/tech sections
  - Owner ke bheje links ya screenshots (`content/inbox/` folder)
- **Instagram, Facebook, X mein login karke scraping NAHI.** Owner ko wahan kuch dikhe toh link `content/inbox/` mein daal dega.
- **Topic chunne ke 3 sawaal:**
  1. Naya hai, ya purane scam mein kuch naya badla hai? (purana hai → naya article nahi, purana update karo)
  2. Kam se kam ek official source ya badi news site ne confirm kiya hai?
  3. Log ise Google par search kar rahe hain? (autosuggest / People Also Ask mein dikhta hai?)
- **Output:** `content/tracker.md` mein entries + aaj ka 1 topic chuna gaya, kyun chuna, aur sources ke links.

### 4.2 `article-writer`: Hindi + English article
- **Format** (har article mein ye sections, isi kram mein):
  1. H1: sawaal ya problem wala title
  2. "Last updated: tareekh" + padhne ka samay
  3. Sabse zaroori baat (1 warning box, 2–3 line)
  4. Ye scam kya hai?
  5. Kaise hota hai? (step by step, example message ke saath, naam/number hata kar)
  6. Kaise pehchane: red flags
  7. Kaise bachein: kya karein, kya na karein
  8. Ad slot
  9. Fraud ho gaya toh: **fixed help block** (1930, cybercrime.gov.in, bank, Sanchar Saathi). Ye block `assets` se same copy hoga, khud se nahi likhna.
  10. FAQ: 3–5 sawaal jo log sach mein Google par poochte hain
  11. Related articles (3 internal links)
  12. WhatsApp share button
  13. Sources (official links) + disclaimer
- **Bhasha:** aasan bolchaal wali Hindi (Hinglish shabd chalenge, jaise "OTP", "UPI", "link"). Chhote paragraph (2–4 line). Tone: **"ghabraiye mat, ye karein"**, darane wala nahi.
- **Lambai:** 700–1,500 shabd. Zabardasti lamba mat karo.
- **English version:** Hindi ka seedha translation nahi, natural English. Facts, numbers, steps, links bilkul same.
- **Kahan likhna hai:** `scripts/articles.js` mein nayi entry (slug, published, updated, related, sources, `hi` aur `en`). `{{AD}}` = ad slot, `{{HELP}}` = 1930 help box. Phir `node scripts/build.js`.
- **Back-translation check:** English ko wapas Hindi mein socho aur matlab milao.

### 4.3 `fact-check`: publish se pehle jaanch
Har PR ke description mein ye checklist bhar ke do:
```
✔ Helpline: 1930 (hi + en dono mein same)
✔ Links khule aur sahi: cybercrime.gov.in, sancharsaathi.gov.in, ...
✔ Steps ki ginti: hi = __, en = __
✔ Sources: [official link 1], [news link 2]
✔ Kisi insaan, phone number, company ya app ko "fraud" nahi kaha (sirf official source ne kaha ho, toh source ke saath)
✔ Koi investment / stock / fund recommendation nahi
✔ Koi copy-paste nahi (apne shabdon mein)
✔ Victim ka naam/photo/number nahi
✔ Affiliate link hai toh disclosure line hai
```

### 4.4 `seo-optimizer`: har article ka on-page SEO
Section 7 ke rules apply karo. Har article mein check karo:
- `<title>` 50–60 characters, main keyword shuru mein
- `<meta name="description">` 140–160 characters, keyword + faayda
- Ek hi H1, H2/H3 saaf structure
- `canonical`, `hreflang` (hi, en, x-default)
- JSON-LD: `Article` (+ `BreadcrumbList`)
- 3–5 internal links (related articles + relevant tool) aur 1–3 official external links
- Images: WebP, `alt` text, width/height, lazy loading. Discover ke liye ek 1200px+ wide image
- `sitemap.xml` update (`<lastmod>` ke saath)

### 4.5 `keyword-research`: kya search ho raha hai
- **Tareeke (free):**
  - Google autosuggest: "UPI fraud...", "fraud ho gaya...", "kaise pata kare ... fake hai"
  - Google ke "People also ask" sawaal
  - Google Trends (India, pichhle 30 din)
  - **Search Console** (sabse important, jab site live ho): kin queries par impressions hain par position 8–20 hai → unhe sudhaaro
- **Kis tarah ke keywords pehle:**
  - **Long-tail** (lambe, specific): "bijli katne ka message fraud hai kya" > "fraud"
  - **Problem wale:** "UPI se galat account mein paisa chala gaya wapas kaise aayega"
  - **Hindi + Hinglish + English** teeno roop
- **Output:** `content/keywords.md` mein table: keyword | bhasha | intent | target page | position | tareekh

### 4.6 `site-maintenance`: site ki safai
- Toote hue links dhoondhna aur theek karna
- Purane articles mein naya update (1930 process badla, naya twist aaya)
- Internal linking: naye article ko 2–3 purane articles se jodna
- Sitemap, robots.txt, hreflang sahi hain ya nahi
- Page speed: koi badi image ya bhaari script to nahi

### 4.7 `social-scripts`: digital marketing content
Har naye article ke liye:
- **Reel/Short script** (30–45 sec): hook (pehle 2 sec), scam kaise hota hai, 1 red flag, kya karein, "poori jankari link mein"
- **WhatsApp/Telegram channel post:** 3–4 line + link
- **X post:** 1–2 line + link
- **Facebook post:** thoda lamba, family groups ke liye
- **Thumbnail text:** 3–5 shabd
- Output: `content/social/<slug>.md`

### 4.8 `affiliate-placement`: kamai ke links
- Section 9 ke rules follow karo.
- Har article mein **max 1–2** affiliate box, sirf jahan topic se juda ho.
- Link ki jagah placeholder: `{{AFF:antivirus}}`, `{{AFF:demat}}`. Asli link owner `assets/affiliates.json` mein daalega.
- Har box par disclosure line.

### 4.9 `weekly-report`: kya chal raha hai
- Is hafte kitne articles live hue
- Search Console (owner export de toh): top queries, clicks, impressions, average position
- Kaunse pages position 8–20 par hain (sudhaarne ke liye)
- Agle hafte ke 5 topic suggestions
- **PO ke faisle:** is hafte kya badla, kya roka, kya shuru kiya, aur kyun (data ke saath)
- **Owner se manzoori chahiye:** koi kharcha ya bada faisla ho toh alag se likho
- Output: `content/reports/YYYY-MM-DD.md` + `content/roadmap.md` update

### 4.10 `ui-design`: site sundar, saaf aur aasaan dikhe
**Maqsad:** pehli nazar mein bharosa ho ("ye achhi, serious site hai"), aur 60 saal ke papa bhi bina madad ke use kar sakein.

**Design system** (`assets/site.css` mein, ek hi jagah; naya page isi se banega):
| Cheez | Rule |
|---|---|
| Rang | Safed/kaala base, **sign-board peela `#ffcf00`** (pehchaan), khatre ke liye laal, safe ke liye hara. Naye rang mat jodo |
| Font | Headings: Baloo 2, text: Mukta (dono Devanagari + English). Body 17px, kabhi 14px se chhota nahi |
| Spacing | 4/8/16/24/40/64px ka scale |
| Buttons | Kam se kam 44px ooncha (ungli se aasani se dabe), saaf text ("जाँच करें", na ki "Submit") |
| Icons | Apne SVG. Emoji ya bhaari icon library nahi |
| Dark mode | Har page light + dark dono mein padhne layak |

**Components** (ek baar banao, har jagah wahi): header, footer, warning box, help box (1930), article card, FAQ, ad slot, affiliate box, share button, language switcher, breadcrumb, tool panel.

**UI rules:**
- **Mobile-first:** pehle 360px phone ke liye design, phir tablet/desktop. India ka ~85–90% traffic mobile hai
- Pehli screen par hi kaam ki cheez (scam checker / article ka jawab). Lamba intro nahi
- Ek page par ek mukhya kaam (primary button ek)
- Paragraph chhote, line 60–70 akshar tak
- Kisi bhi text ka contrast WCAG AA (4.5:1) se kam nahi
- Keyboard aur screen reader se bhi chale (labels, alt text, focus dikhna)
- **Dark patterns nahi:** nakli timer, jabardasti popup, chhupa hua close button, ads jo content jaise dikhein
- Popup sirf ek: WhatsApp channel join (page ke 50% scroll ke baad, ek baar, aasaani se band ho)

**Har UI badlav se pehle check** (PR mein screenshot ke saath):
- [ ] 360px, 768px, 1280px par screenshot (Playwright), kuch kata ya bahar nahi
- [ ] Light + dark dono
- [ ] Lighthouse: Performance ≥ 90, Accessibility ≥ 95, SEO 100, Best Practices ≥ 95
- [ ] Is environment mein UI review skills (jaise ui-design-review, ui-ux-behaves) hon toh unse review karwao
- [ ] Hindi text kahin toota ya ajeeb jagah wrap nahi hua

**Adaptive UX** (visitor ke hisaab se site dhal jaaye):
- **Bhasha:** browser Hindi ho toh Hindi suggest karo (zabardasti redirect nahi, Google crawling bigadta hai). Chuni bhasha yaad rakho
- **Theme:** phone dark mode mein ho toh site bhi dark
- **Font size:** "A+ / A−" button (bujurgon ke liye)
- **Kam data / dheema net:** halki images, "Save-Data" header ho toh images aur fonts aur halke
- **Purane/saste Android phone:** bhaari animation nahi, `prefers-reduced-motion` ka samman
- **Region (baad mein):** state chuno toh us state ki cyber police ki jankari

### 4.11 `growth-marketing`: site ko logon tak pahunchana
- **Kab:** har Shukravaar (scheduler E)
- Is hafte ke articles se agle hafte ka **content calendar** (kaunsa post kis din kis channel par)
- Channel-wise numbers dekhna (owner jo data de): followers, clicks, kaunsa post chala
- Jo chala uska aur version, jo nahi chala use band. PO faisla report mein
- Naye partnership ideas (RWA, school, senior citizen groups, local news)
- UTM links banana: `?utm_source=whatsapp&utm_medium=channel&utm_campaign=<slug>`
- Output: `content/marketing/YYYY-MM-DD.md`

### 4.12 `scam-checker-updater`: checker ko naye scam sikhana
- Har naye scam article ke saath `assets/scam-rules.js` mein naye shabd/patterns (hi + en) jodo
- Har naye pattern ke liye 2 test message: ek fraud (pakda jaana chahiye), ek normal (nahi pakda jaana chahiye)
- `tests/scam-rules.test.js` chalao. Purane tests fail hon toh PR mat banao
- Galat alarm (normal message ko fraud bolna) bhi utna hi bura hai jitna fraud chhootna

### 4.13 `tool-builder`: naye free tools
- Kab: jab keyword research mein dikhe ki log koi calculator/tool dhoondh rahe hain (jaise "CIBIL score kaise badhe", "FD calculator", "income tax calculator")
- Har tool: browser mein chale, mobile par pehle, sahi formula (source ke saath), result ke saath samjhaane wala text, related article ke link
- Har tool ke formula ka test likho

### 4.14 `visual-creator`: posters aur images
- Har article ke liye: 1200×630 share image (OG image), 1 WhatsApp poster (1080×1350), 1 Reel thumbnail
- Sab SVG se banao (apni graphics, koi copyright dikkat nahi), phir WebP/PNG
- Design system ke rang aur font, har image mein site ka naam niche
- Kisi asli insaan ki photo, sarkari logo, bank ka logo nahi

### 4.15 `compliance-check`: kanooni aur policy jaanch
- Section 11 ki restrictions, AdSense program policies, ASCI disclosure, SEBI (koi salah nahi), DPDP (koi personal data nahi)
- Har PR mein `fact-check` ke baad chalega. Ek bhi fail → PR mein laal note, merge na karne ki salah

### 4.16 `analytics-insights`: numbers se seekhna
- Owner Search Console / Analytics ka CSV export `content/data/` mein daalega
- Kaunse pages badh rahe, kaunse gir rahe, kaunsi queries par position 8–20 hai, kaunsa channel traffic la raha
- Har insight ke saath ek kaam ("is page ka title badlo", "is topic par 2 aur article")

### 4.17 `competitor-watch`: doosre kya kar rahe hain
- Mahine mein ek baar: is topic ki top 5–10 public sites (bina login) dekho
- Wo kaunse topic cover kar rahe hain jo hamare paas nahi (content gap)
- Unka content **copy nahi**, sirf gap ki list `content/tracker.md` mein

### 4.18 `reader-feedback`: logon ki baat sunna
- Site ke form se aaye messages / owner ke `content/inbox/` mein daale links padho
- Personal jankari (naam, number, bank) dikhe toh use hatao, kabhi publish nahi
- Naye scam → `scam-research` ko, galti ki shikayat → turant `incident-fix`

### 4.19 `incident-fix`: galti ho gayi toh
- Galat jankari live ho gayi (galat number, galat step, kisi ka naam): **turant** chhota PR, PR title `URGENT:` se shuru
- Article mein "Sudhaar: tareekh, kya badla" note
- `content/learnings.md` mein likho kyun hua aur aage kaise rokna hai

### 4.20 `self-improve`: Claude ka roz upgrade
Section 15 dekho.

---

### UI skills ka parivaar (4.21–4.29)
`ui-design` (4.10) design system aur niyam tay karta hai. Neeche ke skills us par **jaanch, sudhaar aur dekhbhaal** karte hain.

**Pehle se installed skills ka use:** is environment mein ye plugin skills ho sakte hain: `ui-design-review` (review, polish, compare), `ui-ux-behaves` (review, audit, walkthrough, copy-check), `design-skills` (accessibility-audit, design-critique), `design` (ux-copy, accessibility-review), `vectorlab-ux-skills` (anti-slop, typography, spacing, viewports, forms, errors, empty-states, loaders, motion), `axe-accessibility`, `frontend-design`, `ux-ui-audit`, `copywriting-kit`. **Hon toh unhe use karo. Na hon** (jaise kisi scheduled run mein), toh neeche likhe checks khud karo. Hamare project ke niyam (design system, section 11) hamesha plugin ki salah se upar.

**UI badlav ka kram** (har UI PR mein):
```
ui-review → design-polish → responsive-check → accessibility-audit → ux-copy → ui-states-check → visual-regression
```

### 4.21 `ui-review`: senior designer ki nazar se jaanch
- Page ya component ko 360px, 768px, 1280px par screenshot leke dekho
- Jaanch: hierarchy (sabse zaroori cheez sabse pehle dikhe), spacing, alignment, ek jaisapan (design system se mel), contrast, touch targets, Hindi text ka toot-na
- **"AI jaisa generic design"** to nahi: bekaar gradients, har jagah card, emoji icons, sab kuch center, filler text
- Output: sudhaaron ki list, **sabse zaroori pehle** (P1 = tooti/padhne mein mushkil, P2 = bhadda, P3 = chhota polish)
- Plugin ho toh: `ui-design-review:review`, `ui-ux-behaves:review`, `design-skills:design-critique`, `vectorlab-ux-skills:anti-slop`

### 4.22 `design-polish`: chuni hui kamiyaan theek karna
- `ui-review` ki P1 + P2 list theek karo, **design system ke andar hi** (naye rang/font nahi)
- Har fix ke baad dobara screenshot, before/after PR mein
- Ek PR mein ek hi area (jaise "home page polish"), poori site ek saath nahi
- Plugin ho toh: `ui-design-review:polish`, `vectorlab-ux-skills:spacing`, `vectorlab-ux-skills:typography`

### 4.23 `responsive-check`: har screen par sahi
- Widths: **320, 360, 390, 414** (phones), **768** (tablet), **1024, 1280, 1440** (laptop)
- Kuch bhi sideways scroll na kare, koi text kata na ho, buttons ungli se dab sakein
- Hindi ke lambe shabd aur English mix wale title sahi wrap hon
- Landscape phone aur 200% browser zoom par bhi chale
- Plugin ho toh: `vectorlab-ux-skills:viewports`

### 4.24 `accessibility-audit`: sabke liye chale
- **WCAG 2.2 AA:** contrast 4.5:1 (text), 3:1 (bade text/icons), har image ka `alt`, har input ka label, `lang="hi"`/`lang="en"` sahi
- Sirf keyboard se poori site chalao (Tab, Enter, Esc), focus hamesha dikhe
- Screen reader ke liye: headings ka sahi kram, buttons ke naam, scam checker ka result `aria-live` se bola jaaye
- Rang ke bharose na raho: khatra = laal + icon + shabd
- axe-core / Lighthouse Accessibility ≥ 95
- Plugin ho toh: `axe-accessibility:mcp-audit`, `design-skills:accessibility-audit`, `design:accessibility-review`

### 4.25 `ux-copy`: buttons aur messages ke shabd
- Button par kaam ka naam: "जाँच करें", "WhatsApp पर भेजें" (na ki "Submit", "Click here")
- Error message: kya hua + kya karein ("मैसेज खाली है। ऊपर कोई मैसेज पेस्ट करें।")
- Ek hi cheez ka ek hi naam poori site par (glossary: `content/glossary.md`, hi + en)
- Paas-paas ke elements mein same shabd baar-baar na dohraye
- Plugin ho toh: `design:ux-copy`, `ui-ux-behaves:copy-check`, `copywriting-kit:copy-edit`

### 4.26 `ui-states-check`: har haalat mein theek
Har tool aur interactive cheez ke ye states hon aur achhe dikhein:
| State | Example |
|---|---|
| Khaali (empty) | Scam checker mein kuch nahi daala |
| Loading | Fonts ya bada page dheere aa raha |
| Error | Galat input (calculator mein 0 ya negative) |
| Success / result | Checker ka result, calculator ka jawab |
| Offline / dheema net | Page ka text pehle, images baad mein |
| Bahut lamba input | 2,000 shabd ka message checker mein |
- Plugin ho toh: `vectorlab-ux-skills:empty-states`, `vectorlab-ux-skills:errors`, `vectorlab-ux-skills:loaders`, `vectorlab-ux-skills:forms`

### 4.27 `ux-walkthrough`: naye insaan ki nazar se
- Har mahine 3 asli kaam, ek naye visitor ki tarah step-by-step karke dekho:
  1. "55 saal ke papa: SMS aaya, kya ye fraud hai?" (scam checker)
  2. "Abhi paisa gaya, kya karun?" (help page tak kitne tap)
  3. "Google se article par aaya, WhatsApp par bhejna hai" (share)
- Har step par: kya agla kadam saaf hai? kahin atka? kitne tap lage?
- Plugin ho toh: `ui-ux-behaves:walkthrough`

### 4.28 `component-library`: ek jagah sab components
- `/styleguide.html` (noindex): saare components (buttons, boxes, cards, help block, affiliate box, ad slot, forms) unke saare states ke saath, light + dark
- Naya component banane se pehle yahan dekho: pehle se hai toh wahi use karo
- Component badla toh styleguide bhi update
- Plugin ho toh: `design:design-system`, `frontend-design:frontend-design`

### 4.29 `visual-regression`: kuch galti se toota to nahi
- Main pages (home hi/en, 3 top articles, scam checker, calculators, styleguide) ke **baseline screenshots** `tests/screenshots/` mein
- Har UI PR mein naye screenshot leke baseline se milao. Jo badla, PR mein dikhao
- Jaan-boojh kar kiya badlav ho toh baseline update, galti se hua ho toh theek karo

---

### SEO skills ka parivaar (4.30–4.43)
`seo-optimizer` (4.4) aur `keyword-research` (4.5) roz ka basic kaam karte hain. Neeche ke skills **site ko upar le jaane** ke liye hain.

> **Sach:** Google par #1 ki guarantee koi nahi de sakta. Ye skills wo sab karte hain jo ranking ka **chance** sabse zyada badhata hai: sahi topic, sabse achha jawab, tez site, bharosa, aur lagaataar sudhaar.

**Pehle se installed skills ka use:** is environment mein ye ho sakte hain: `seo-audit` (seo-audit, seo-page-audit, search-console-data-review, technical-seo-code-audit, seo-fix-plan), `searchfit-seo` (keyword-cluster, content-brief, create-topic, internal-linking, schema-markup / generate-schema, on-page-seo, technical-seo, broken-links, ai-visibility, content-translation, competitor-analyzer). **Hon toh use karo, na hon toh neeche likhe checks khud karo.** Section 11 ki restrictions (koi black-hat SEO nahi) hamesha upar.

**Naye article ka SEO kram** (scheduler A mein):
```
content-brief → article-writer → on-page (seo-optimizer) → schema-markup → internal-linking → snippet-optimizer
```

### 4.30 `content-brief`: likhne se pehle plan
Har article se pehle 1 page ka brief:
- **Main keyword** + 5–10 related keywords (Hindi, Hinglish, English)
- **Search intent:** log jaanna chahte hain / kuch karna chahte hain / ghabraaye hue hain
- **Google par top 5 results** kya dete hain (public, bina login): unme kya kami hai → hum wo bhi denge (**copy nahi**)
- **"People also ask"** ke sawaal → FAQ mein
- Headings ka dhaancha (H2/H3), kaunse tool/articles se link, kaunse official source
- Plugin ho toh: `searchfit-seo:content-brief`, `searchfit-seo:create-topic`

### 4.31 `keyword-clustering`: topic map
- Saare keywords ko groups mein baanto: **ek group = ek page**
- Do page ek hi keyword ke liye na ladein (cannibalization)
- Har group ka pillar page (7.3) tay karo
- Output: `content/keywords.md` mein cluster | pillar | pages | status
- Plugin ho toh: `searchfit-seo:keyword-cluster`

### 4.32 `internal-linking`: pages ko aapas mein jodna
- Har naya article: kam se kam 3 purane articles se link **aaye**, aur 3–5 par link **jaaye**
- Pillar ↔ cluster articles dono taraf jude
- Anchor text saaf ("UPI fraud ki shikayat kaise karein"), "yahan click karein" nahi
- Koi page **orphan** na ho (jis par koi link na aata ho)
- Plugin ho toh: `searchfit-seo:internal-linking`

### 4.33 `schema-markup`: Google ko saaf batana
- Har article: `Article` + `BreadcrumbList`
- Tools: `WebApplication` (calculators, scam checker)
- Home: `WebSite` + `Organization` (logo, social profiles)
- How-to steps wale pages par sahi structure (Google jo rich result dikhaye ya na dikhaye, structure phir bhi madad karta hai)
- Har schema Google Rich Results Test / schema validator jaisa check pass kare
- Schema mein wahi likho jo page par dikhta hai (jhoothi review/rating **kabhi nahi**)
- Plugin ho toh: `searchfit-seo:generate-schema`, `searchfit-seo:schema-markup`

### 4.34 `snippet-optimizer`: Google result mein click badhana
- **Title:** problem + hal, 50–60 akshar, saal/mahina jahan kaam ka ho ("2026"), clickbait nahi
- **Meta description:** jawab ka ishaara + faayda, 140–160 akshar
- **Featured snippet ke liye:** sawaal wale H2 ke turant neeche 40–60 shabd ka seedha jawab, steps numbered list mein
- Search Console mein **impressions zyada, CTR kam** wale pages ka title/description dobara likho, 4 hafte baad naapo
- Plugin ho toh: `seo-audit:seo-page-audit`

### 4.35 `technical-seo-audit`: site ki machinery
Har mahine poori site:
- Har page: status 200, `index` hai, canonical sahi, hreflang jode sahi (hi ↔ en ↔ x-default), sitemap mein hai
- Redirect chain nahi, 404 nahi, toote links nahi
- `robots.txt` galti se kuch zaroori block to nahi kar raha
- Duplicate title/description nahi
- Mobile friendly, HTTPS, mixed content nahi
- Plugin ho toh: `seo-audit:technical-seo-code-audit`, `searchfit-seo:technical-seo`, `searchfit-seo:broken-links`

### 4.36 `core-web-vitals`: speed = ranking
- Targets (mobile): **LCP < 2.5s, INP < 200ms, CLS < 0.1**
- Har mahine top 20 pages ka Lighthouse (mobile, slow 4G)
- Images ka size/format, fonts, layout shift (ad slots ki jagah pehle se reserve), JavaScript ka bojh
- AdSense lagne ke baad dobara check: ads speed na bigaadein

### 4.37 `search-console-review`: Google ke numbers se sudhaar
Owner ka Search Console export (`content/data/`) se:
- **Striking distance:** position 8–20 wale keywords → us page ko behtar banao (yahi sabse tez jeet hai)
- **CTR outliers:** position achhi par click kam → title/description
- **Cannibalization:** ek keyword par 2 page → milao ya alag karo
- **Gire hue pages:** pichhle 28 din vs usse pehle → kyun gira, kya karein
- **Indexing:** "Crawled – not indexed", "Discovered – not indexed" → content sudhaaro / internal links do
- Plugin ho toh: `seo-audit:search-console-data-review`

### 4.38 `content-refresh`: purane articles ko taaza rakhna
- 3 mahine se purane articles: jankari abhi bhi sahi? naya twist? naye FAQ?
- Traffic girne wale pages pehle
- Sach mein badlav ho tabhi "Last updated" badlo (sirf tareekh badalna = dhokha)
- Kamzor, chhote articles ko milakar ek mazboot article (purane URL se 301 redirect)

### 4.39 `eeat-builder`: Google aur logon ka bharosa
Ye paisa/suraksha (YMYL) topic hai, isliye bharosa sabse zaroori:
- **About page:** site kisne aur kyun banayi (Owner ki asli jankari, jitni Owner dena chahe)
- **Editorial policy page:** hum jankari kaise jaanchte hain, kaunse sources, AI ka use kaise (madad ke liye, insaani jaanch ke saath)
- **Corrections policy:** galti mili toh kaise sudhaarte hain
- Har article: author/reviewer ka naam (Owner), "Last updated", sources
- Asli examples: logon ke bheje screenshots (personal jankari hata kar)
- Owner ki social profiles aur contact saaf

### 4.40 `multilingual-seo`: Hindi + English (+ aage aur bhashayein)
- Har bhasha ka alag URL (`/hi/`, `/en/`), dono taraf hreflang + `x-default`
- Har bhasha ka **apna** keyword research (Hindi wale Hindi/Hinglish mein search karte hain, seedha translation se keyword nahi milte)
- Title, description, slug (slug English hi rahe), image alt: har bhasha mein alag
- Plugin ho toh: `searchfit-seo:content-translation`

### 4.41 `discover-and-news`: Google Discover se bada traffic
- Naye scam par **jaldi** (official confirm ke baad) article
- 1200px+ wide original image, `max-image-preview:large`
- Title saaf aur insaani, clickbait nahi
- Discover traffic ke numbers Search Console mein alag dekho

### 4.42 `ai-search-visibility`: ChatGPT, Gemini, Google AI Overviews mein dikhna
- Har article mein sawaal-jawab wala saaf format (AI aasaani se quote kare)
- Har jawab ke saath source aur "Last updated"
- Seedhe, sahi tathya: "1930 rashtriya cyber crime helpline hai"
- `robots.txt` mein search wale bots block nahi (Owner ka faisla ho toh alag)
- Plugin ho toh: `searchfit-seo:ai-visibility`

### 4.43 `link-earning`: doosri sites se link kamaana (sirf safed tareeke)
- **Linkable assets:** "Scam Checker", "Fraud ho gaya toh: poori checklist (PDF)", mahine ki "Top 10 scams" report: aisi cheezein jinhe news aur blogs khud link karein
- Journalists aur YouTubers ko naye scam ki jankari (source ban jao)
- Schools, RWA, NGOs ke liye free posters/PDF (unki site par link)
- Quora/Reddit par asli madad (har jawab mein link nahi)
- **Kabhi nahi:** links kharidna, link exchange schemes, PBN, spam comments
- Plugin ho toh: `searchfit-seo:competitor-analyzer` (kaunsi sites is topic par link deti hain)

### 4.44 `seo-fix-plan`: sab findings ko kaam ki list banana
- Saare SEO skills ki findings → ek list, **asar × mehnat** ke hisaab se kram
- Har kaam: kya badlega, kahan, kaise check karenge, kab tak
- Output: `content/seo-plan.md`, PO hafte ki priority isi se tay karega
- Plugin ho toh: `seo-audit:seo-fix-plan`

---

### Digital marketing skills ka parivaar (4.45–4.58)
`social-scripts` (4.7) aur `growth-marketing` (4.11) basic kaam karte hain. Neeche ke skills **har platform par sahi tareeke se badhne** ke liye hain. Plan section 8 mein hai.

**Hamesha ka niyam:** Claude **draft aur plan** banata hai. Post karna, message bhejna, kisi se baat karna, paise lagana: **sirf Owner.** Claude kisi social account mein login nahi karega.

**Pehle se installed skills ka use:** `copywriting-kit` (brand-voice, copy-edit, copy-diagnose, landing-page-copy, copy-proof-check), `searchfit-seo` (content-strategy). Hon toh use karo, na hon toh khud.

**Har naye article ka marketing kram** (scheduler A mein):
```
content-repurpose → platform skills (youtube / instagram / whatsapp / facebook / x) → utm-tracking
```

### 4.45 `brand-voice`: har jagah ek hi aawaaz
- `content/brand-voice.md`: ek line ki pehchaan, tone ke do/don't, pasand aur napasand shabd, example lines (hi + en)
- Har post, script, email isi se mel khaaye: "samajhdaar bade bhai/didi", shaant, sansani nahi
- Plugin ho toh: `copywriting-kit:brand-voice`

### 4.46 `content-repurpose`: 1 article → 10 cheezein
Har article se:
| Cheez | Kahan |
|---|---|
| 1 Short/Reel script (30–45 sec) + 1 lamba video outline (3–5 min, hafte mein 1) | YouTube, Instagram, Facebook |
| 1 WhatsApp channel post + 1 "family ko bhejo" forward message | WhatsApp |
| 1 Telegram post | Telegram |
| 1 X post / chhota thread | X |
| 1 Facebook post | Facebook page |
| 1 carousel (5–7 slides) ka text | Instagram, LinkedIn |
| 1 poster (visual-creator) | Sab jagah |
| 1 newsletter paragraph | Email |
- Output: `content/social/<slug>.md`, har cheez ke saath UTM link

### 4.47 `youtube-growth`: YouTube aur Shorts
- **Hook pehle 2 second mein:** "Ye message aaye toh mat kholna!"
- Title: keyword + jigyaasa, 60 akshar tak, clickbait nahi
- Description: pehli 2 line mein faayda + site link (UTM), chapters (lambe video), 3–5 hashtags
- Pinned comment: site ka link + WhatsApp channel
- Thumbnail ka text 3–5 shabd, chehra/icon saaf
- Playlists: "UPI fraud", "Call scams", "Job scams" (site ke clusters jaise)
- Har hafte: kaunse video ka retention/CTR achha → wahi format dohraao

### 4.48 `instagram-growth`: Reels aur carousel
- Reel: hook (2 sec), on-screen Hindi text (bina awaaz ke bhi samajh aaye), 15–45 sec
- Caption: pehli line mein hook, phir 3–4 line jankari, "link bio mein", 5–10 relevant hashtags (#cyberfraud #साइबरठगी #upifraud …)
- Carousel: 5–7 slides ("Is scam ko kaise pehchane"), save karne layak
- Bio: ek line pehchaan + link (link-in-bio page site par hi: `/links.html`)
- Stories: naye scam alert + "Haan/Nahi, aapko ye message aaya?" poll

### 4.49 `whatsapp-growth`: sabse zaroori channel
- **WhatsApp Channel:** roz 1 alert (subah 8–9), chhota, saaf, link ke saath
- **"Family ko bhejo" forward:** har bade scam ka 4–5 line ka message + poster, jo log groups mein forward karein (site ka naam aakhir mein)
- Har page par "WhatsApp channel join karein" button (UTM)
- Kabhi bhi: bina pooche logon ke number par message nahi, groups mein spam nahi, WhatsApp ke business niyam ka paalan

### 4.50 `facebook-community`: bujurg aur family groups
- Facebook page par thode lambe, aasan post (50+ umar wale yahan zyada hain)
- Har mahine 1 "Live Q&A" ka idea (Owner kare toh): "Aapko kaunsa ajeeb message aaya?"
- Groups mein sirf wahan share jahan niyam ijaazat dein, aur sirf madad wala content

### 4.51 `x-twitter`: tez alerts
- Naye scam par turant chhota post + link
- Cyber Dost, state cyber police, PIB Fact Check ke posts par **jankari jodne wala** quote/reply (tag karke, izzat se)
- Hafte mein 1 thread: "Is hafte ke 5 scam"

### 4.52 `email-newsletter`: apni audience (Google/social par nirbharta kam)
- Hafte mein 1: "Is hafte ke top 5 scam + 1 tip"
- Sign-up form: sirf email, saaf consent checkbox ("mujhe hafte ka email chahiye"), aasaan unsubscribe (DPDP Act)
- Free plan wali service se shuru (Owner chunega). Subscribers ki list kabhi bechna/share nahi

### 4.53 `conversion-optimizer`: aaye log kuch karein bhi
Naapo aur sudhaaro:
| Kya | Target (andaaza) |
|---|---|
| WhatsApp channel join (page visitors ka %) | 1–3% |
| Share button click | 2–5% |
| Scam checker use (home visitors ka %) | 20%+ |
| Affiliate box click | 0.5–2% |
- Button ki jagah, shabd, rang (design system ke andar) badal kar dekho
- Plugin ho toh: `copywriting-kit:copy-diagnose`, `copywriting-kit:landing-page-copy`

### 4.54 `ab-testing`: andaaze se nahi, numbers se faisla
- Ek waqt mein ek hi cheez badlo (title, button ka shabd, poster ka design)
- Kam se kam 2 hafte ya kaafi visitors ke baad hi faisla
- Nateeja `content/experiments.md` mein: kya badla, pehle/baad ke numbers, faisla
- Social par: same scam ke 2 alag hook wale Shorts → jo jeete wahi format aage

### 4.55 `utm-tracking`: kaunsa channel kaam kar raha hai
- Har bahar jaane wale link mein: `utm_source` (whatsapp / youtube / instagram / facebook / x / telegram / email / poster), `utm_medium` (channel / post / bio / video / qr), `utm_campaign` (article slug ya campaign naam)
- Posters ke QR code mein bhi UTM
- Weekly report mein channel-wise visitors, joins, shares

### 4.56 `newsjacking`: bade scam par turant
- Koi scam news mein viral ho (official confirm ke baad): **2–4 ghante** mein article + Short + WhatsApp post + poster ka draft, `URGENT:` PR
- Owner ko email: "Ye abhi trending hai, jaldi approve karein"
- Sansani nahi, sirf bachne ki jankari

### 4.57 `outreach-and-pr`: dosti aur khabar
- Draft banana (bhejna Owner): journalists ko naye scam ki tip, YouTubers/bloggers ko collab, schools/RWA/senior citizen clubs ko free session/poster ka prastaav
- Har mahine 1 "Scam report" (top 10 scams + trends): news ke liye kaam ki cheez
- Har outreach ki list `content/outreach.md`: kise, kab, jawab aaya ya nahi
- Plugin ho toh: `copywriting-kit:copy-edit`

### 4.58 `paid-ads-planner`: sirf tab, jab kamai ho
- **Shart:** 3 mahine lagaataar kamai, aur Owner ki manzoori
- Budget: kamai ka max 10%, chhote test (₹500–1,000) se shuru
- Kis cheez ke liye: WhatsApp channel / newsletter badhana (lambe samay ki audience), seedhe affiliate ke liye nahi
- Ad copy mein darr ya jhootha daava nahi, Meta/Google ad policies ka paalan
- Har test ka nateeja: kitna kharcha, kitne follower/sign-up, ek follower kitne ka pada

---

## 5. Schedulers (scheduled tasks)

Sab cloud par chalenge. Owner ka computer band ho tab bhi chalenge. Timezone: **Asia/Kolkata**.

| # | Naam | Kab | Kya karega | Output |
|---|---|---|---|---|
| A | Daily article | Roz subah ~6:45 | `scam-research` → `content-brief` → `article-writer` (hi + en) → `fact-check` → `compliance-check` → `seo-optimizer` → `schema-markup` → `internal-linking` → `snippet-optimizer` → `scam-checker-updater` → `visual-creator` → `affiliate-placement` → `content-repurpose` (+ platform skills, `utm-tracking`) → **`self-improve`** | 1 Pull Request (checklist ke saath) + email summary |
| B | Weekly SEO + keywords | Har Ravivaar ~10:15 | `keyword-research` → `keyword-clustering` → `search-console-review` → `snippet-optimizer` (kam CTR pages) → `internal-linking` → `content-refresh` (2–3 pages) → `site-maintenance` → `seo-fix-plan` | 1 PR (fixes) + keyword/SEO plan update |
| G | Monthly deep SEO | Har mahine 7 tareekh ~10:40 | `technical-seo-audit` → `core-web-vitals` → `eeat-builder` → `multilingual-seo` → `ai-search-visibility` → `competitor-watch` → `link-earning` → `seo-fix-plan` | 1 PR + `content/seo-plan.md` |
| C | Weekly report | Har Somvaar ~8:40 | `weekly-report` | Report PR / file |
| D | Monthly refresh | Har mahine 1 tareekh ~11:20 | 5–10 purane top articles update ("Last updated" badlo) | 1 PR |
| E | Weekly marketing | Har Shukravaar ~5:40 shaam | `growth-marketing` → `brand-voice` check → channel numbers (`utm-tracking`) → `conversion-optimizer` → `ab-testing` → `outreach-and-pr` drafts → agle hafte ka calendar (YouTube, Insta, WhatsApp, Facebook, X, newsletter) | Marketing plan file + newsletter draft |
| F | Monthly UI + speed check | Har mahine 15 tareekh ~11:20 | `ui-review` → `design-polish` → `responsive-check` → `accessibility-audit` → `ux-copy` → `ui-states-check` → `ux-walkthrough` → `visual-regression` + Lighthouse speed | 1 PR (fixes, before/after screenshots) |

**Niyam:**
- Ek run = ek PR. Kai topic ek PR mein mat milao.
- Koi achha naya topic na mile toh **naya article mat likho**. Purane article ko update karo ya `tracker.md` mein note chhodo. Bekaar article se achha hai koi article na ho.
- Run fail ho jaaye toh agle run mein pehle pichhla adhoora kaam dekho.
- Usage limit kam pade toh: A ko hafte mein 4–5 din kar do, baaki band nahi.

---

## 6. Approval flow

```
Scheduler A → branch: article/<slug> → Pull Request
  → owner phone par GitHub app mein padhta hai (10–15 min)
  → sab theek: "Merge" → Cloudflare 1–2 min mein live
  → kuch galat: PR par comment → Claude agle run mein (ya bulane par) theek karega
```

PR ka title: `Article: <Hindi title>`
PR ki description: fact-check checklist + sources + social scripts ka link.

---

## 7. SEO playbook (ranking ke liye)

> **Sach:** koi bhi Google par #1 rank ki guarantee nahi de sakta. Google ka algorithm Google ka hai. Hum wo sab karenge jo top par aane ka **chance** sabse zyada badhata hai.

### 7.1 Google kya dekhta hai (aur hum kya karenge)
| Google kya chahta hai | Hum kya karenge |
|---|---|
| **Helpful content** (asli logon ke liye, sirf search engine ke liye nahi) | Har article ek asli problem ka poora hal de |
| **E-E-A-T** (Experience, Expertise, Authority, Trust) | About page mein asli owner ki jankari, har article mein sources, "Last updated", asli examples aur screenshots |
| **YMYL** (paisa/suraksha wale topic par zyada sakhti) | Official sources, galat jankari zero, disclaimer |
| **Search intent match** | Jo log poochh rahe hain, wahi jawab sabse upar |
| **Fast + mobile friendly** | Static HTML, halki images, bina bhaari library |
| **Fresh** | Purane articles regular update |

### 7.2 Technical SEO (ek baar setup, phir check)
- [ ] Google Search Console + Bing Webmaster Tools mein site verify + sitemap submit
- [ ] `sitemap.xml` (hi + en, `lastmod` ke saath)
- [ ] `robots.txt` (sitemap ka link)
- [ ] `hreflang` har page par (hi, en, x-default)
- [ ] `canonical` har page par
- [ ] HTTPS (Cloudflare)
- [ ] Core Web Vitals green (LCP < 2.5s, CLS < 0.1, INP < 200ms)
- [ ] `<meta name="robots" content="max-image-preview:large">` (Google Discover ke liye)
- [ ] 404 page achha ho, aur us par home + scam checker ka link
- [ ] Breadcrumbs (+ `BreadcrumbList` schema)

### 7.3 Topic clusters (site ka dhaancha)
Ek **pillar page** (bada, sab kuch samjhane wala) + uske neeche chhote articles, sab ek doosre se jude:

| Pillar page | Cluster articles (examples) |
|---|---|
| UPI fraud: poori jankari | galat UPI mein paisa, collect request fraud, QR code scam, "galti se paisa bhej diya" |
| Phone call scams | digital arrest, courier/drugs call, bijli vibhag call, KBC lottery call |
| Job / kamai scams | task scam, part-time job, YouTube like scam, work-from-home fraud |
| Investment scams | fake trading app, WhatsApp stock group, crypto scam, ponzi |
| Fraud ho gaya toh | 1930 process, cybercrime complaint, bank ko kaise batayein, FIR |
| Paisa safe karo | EMI, SIP, CIBIL, insurance basics (tools ke saath) |

### 7.4 Starter keyword list (pehle in par kaam)
| Hindi / Hinglish | English |
|---|---|
| डिजिटल अरेस्ट क्या है | what is digital arrest scam |
| UPI फ्रॉड हो जाए तो क्या करें | what to do after UPI fraud |
| गलत UPI पर पैसा चला गया वापस कैसे आए | money sent to wrong UPI how to get back |
| बिजली कटने का मैसेज फ्रॉड | electricity bill disconnection SMS scam |
| साइबर क्राइम शिकायत कैसे करें | how to file cyber crime complaint online |
| 1930 हेल्पलाइन नंबर | 1930 cyber helpline |
| टास्क फ्रॉड / पार्ट टाइम जॉब फ्रॉड | part time job task scam |
| KYC अपडेट फ्रॉड मैसेज | fake KYC update message |
| APK फ़ाइल से फ़ोन हैक | APK file wedding invitation scam |
| कैसे पता करें मैसेज फ्रॉड है | how to check if a message is a scam |

### 7.5 Off-page SEO (bahar se bharosa), sirf safed (white-hat) tareeke
- ✅ Itna achha content ki news sites aur blogs khud link karein
- ✅ Journalists ko naye scam ki jankari dena (source ban jao)
- ✅ Quora, Reddit par **asli madad** wale jawab (har jawab mein link nahi, sirf jahan sach mein kaam aaye)
- ✅ Schools, colleges, RWA, senior citizen groups ke liye free "fraud se bachao" PDF/poster
- ✅ Guest articles asli, achhi sites par
- ❌ Links kharidna, link farms, PBN, spam comments (Google penalty)

### 7.6 Google Discover (achanak bada traffic)
- Har article mein 1200px+ wide achhi image
- Naye scam ki **turant** jankari (news ki tarah)
- Clickbait title nahi. Google Discover clickbait ko hata deta hai

### 7.7 Speed aur bada traffic sambhalna
Site **static** hai (seedhi HTML files) aur Cloudflare ke CDN par hai, yaani poori duniya mein copies. Isliye ek din achanak 5 lakh log aa jaayein tab bhi site **na dheemi hogi, na band.** Is design ko bachaye rakhna hai:

| Rule | Kyun |
|---|---|
| Page ka kul size < 300 KB (images ke saath), JavaScript < 50 KB | Saste phone aur dheeme net par bhi 2–3 sec mein khule |
| Scam checker aur calculators **browser mein** chalte hain, server par nahi | Kitna bhi traffic ho, server ka kharcha aur load zero |
| Images WebP, sahi size, lazy load | Data bachta hai, page tez |
| Fonts sirf 2, `display=swap` | Text turant dikhe |
| Database ya login wala feature tabhi jab sach mein zaroori ho | Static = sasta, tez, kabhi crash nahi |
| Cloudflare caching on, `_headers` mein long cache for `/assets/` | Baar-baar aane wale ke liye site turant khule |

**Viral din ka plan** (koi article achanak bahut chale):
1. Us article ke upar WhatsApp channel join ka box daalo (naye log ko pakka follower banao)
2. Related articles aur scam checker ka link upar karo (log site par rukein)
3. Us topic par 1–2 follow-up article (agle din)
4. Weekly report mein note: kyun chala, aage kaise dohrayein

### 7.8 Har hafte dekhna (Search Console)
- Position 8–20 wale pages → title/description sudhaaro, content badhao, internal links do
- Impressions zyada, CTR kam → title zyada saaf aur kaam ka banao
- "Crawled but not indexed" pages → content sudhaaro ya doosre article mein milao

---

## 8. Marketing plan

### 8.1 Brand: hum kaun hain
- **Ek line:** *"Fraud se pehle, fraud ke baad: aapki apni bhasha mein bharosemand madad."*
- **Vaada:** saaf jankari, official sources, koi darr nahi, koi bechne ka dabaav nahi
- **Aawaaz (tone):** samajhdaar bade bhai/didi jaisi, shaant aur seedhi baat. Na police jaisi sakht, na news jaisi sansani
- **Pehchaan:** peela-kaala warning sign, har jagah same logo, same rang, same naam (site, WhatsApp, YouTube, Insta)

### 8.2 Kiske liye (target log)
| Kaun | Unki problem | Unke liye kya |
|---|---|---|
| **25–45 saal, smartphone user** | Roz ajeeb SMS/call aate hain, shaq hota hai | Scam checker, chhote alerts |
| **Unke mummy-papa (50+)** | Sabse zyada nishana banaye jaate hain | Bade font wale articles, WhatsApp pe share karne layak posters |
| **Students / job dhoondhne wale** | Task scam, fake job | Job scam guides |
| **Chhote dukandaar** | Fake UPI screenshot, QR fraud | UPI safety guides |
| **Jinke saath fraud ho gaya** | Ghabrahat, kya karein | "Fraud ho gaya" page, step-by-step |

### 8.3 Funnel: anjaan se pakka follower tak
```
Dekha (Google / Reel / WhatsApp forward)
  → Aaya (article ya scam checker)
  → Kaam aaya (jawab mila, tool chala)
  → Juda (WhatsApp channel join / bookmark)
  → Laut ke aaya (naye alert par)
  → Share kiya (family group mein)  ← yahi sabse badi growth hai
```
Har page par ye 3 cheezein zaroor: **share button, WhatsApp channel join, related articles.**

### 8.4 Growth loops (jo apne aap traffic laate hain)
1. **Share loop:** har article ke ant mein "Mummy-papa ko bhejein" WhatsApp button, pehle se likhe message ke saath
2. **Poster loop:** har bade scam ka 1 image poster (site ka naam niche), jo log family groups mein forward karein
3. **Tool loop:** scam checker ka result share karne ka button ("Maine check kiya, ye fraud hai")
4. **Search loop:** jo sawaal log poochhte hain (form / comments / Search Console), unpar naya article

### 8.5 Channels
| Channel | Kya | Kitni baar | Kaun |
|---|---|---|---|
| **WhatsApp Channel** | Naye scam alerts + link | Roz | Script Claude, post Owner |
| **Telegram Channel** | Same | Roz | Same |
| **YouTube Shorts** | 30–45 sec "ye message aaye toh mat kholna" | Hafte mein 3–5 | Script Claude, video Owner |
| **Instagram Reels** | Same video | Hafte mein 3–5 | Owner |
| **Facebook Page** | Lambe post, family groups mein share | Hafte mein 3–5 | Owner |
| **X (Twitter)** | Chhote alerts, Cyber Dost/police ke posts par jankari | Roz | Owner |
| **Email newsletter** | Hafte ki top 5 scam alerts | Hafte mein 1 (baad mein) | Claude draft |

**Rules:**
- Har post ke saath site ka link (bio ya description mein).
- Sabse pehle WhatsApp channel banao. Is topic mein WhatsApp sabse zyada viral hota hai.
- Darane wale thumbnails nahi ("aapka paisa doob gaya!!!"). Saaf aur madadgaar.
- Kisi ka naam ya number video mein nahi.
- Paid ads (Facebook/Google ads) **tab tak nahi** jab tak site khud kamai na kare.

### 8.6 Launch plan (pehle 30 din)
| Hafta | Kaam |
|---|---|
| **Hafta 0** (launch se pehle) | 15–20 articles + scam checker + calculators taiyaar. Sab social accounts same naam se. Logo, banner, bio |
| **Hafta 1** | Site live. Search Console submit. WhatsApp channel shuru. Apne 50–100 jaan-pehchaan walon ko bhejo (feedback maango) |
| **Hafta 2** | Roz 1 Short/Reel. Har naye scam par turant post. Quora/Reddit par 5–10 asli madad wale jawab |
| **Hafta 3** | Local: apni society/RWA, school, college, mandir/gurudwara committee ko "fraud se bachao" poster/PDF free do |
| **Hafta 4** | Pehla review: kaunsa channel chala, kaunse articles par log aaye. Jo chala uspar double |

### 8.7 Partnerships aur PR (free mein bharosa)
- **Local news / YouTubers:** naye scam ki jankari aur tool dikhao, wo apne viewers ko batayenge
- **Senior citizen clubs, banks ke branch notice board, RWA:** printable posters (QR code site par)
- **Schools / colleges:** "cyber safety" ka chhota session ya PDF
- **Doosre bloggers (finance, tech):** ek doosre ke kaam ka zikr
- Koi bhi partnership **free** se shuru, paise tab jab kamai ho

### 8.8 Marketing kaise naapein (har hafte)
| Number | Kahan se | Achha kya hai |
|---|---|---|
| Visitors (channel ke hisaab se) | Analytics + UTM | Har mahine badhna chahiye |
| WhatsApp channel followers | WhatsApp | Har hafte badhe |
| Share button clicks | Analytics event | Jitna zyada utna achha |
| Lautne wale visitors % | Analytics | 20%+ achha |
| Reel/Short views → site clicks | Platform insights | Kaunsa format chala |

**Rule:** har mahine sabse kamzor channel par kam time, sabse achhe par zyada. Faisla PO (Claude) weekly report mein likhega, Owner dekhega.

### 8.9 Marketing mein kya nahi
- ❌ Followers ya views kharidna
- ❌ Groups mein spam (bina pooche link daalna)
- ❌ Jhoothe daave ("1 crore log hamare saath")
- ❌ Doosre ka video ya photo bina permission
- ❌ Darane wali sansani ya fake breaking news
- ❌ Sarkari sanstha hone ka dikhawa

---

## 9. Affiliate marketing rules

### Kya promote karna hai (topic se juda)
| Article type | Affiliate |
|---|---|
| Phone hack / APK / malware | Antivirus, mobile security apps |
| Password / account hack | Password manager |
| Card fraud | Card ke safety features wale bank/credit card offers (sirf bade banks) |
| SIP / investing guide | Demat account (Zerodha, Upstox, Angel One, Groww: refer & earn ya networks) |
| Loan / EMI calculator | Sirf RBI-registered banks/NBFC ke offers (networks ke through) |
| Online shopping fraud | Amazon/Flipkart (EarnKaro / Amazon Associates) |

**Networks:** EarnKaro, BankKaro, Cuelinks, vCommission, INRDeals, Amazon Associates.

### Kabhi promote nahi
- ❌ Insurance (jab tak owner ke paas IRDAI POSP license na ho)
- ❌ Loan DSA (bina bank/NBFC agreement)
- ❌ Crypto, betting, gaming, task apps, "refer karke kamao" MLM
- ❌ Chhote, anjaan loan apps (fraud ka khatra)
- ❌ Koi bhi cheez jisme "guaranteed return" ka daawa ho

### Rules
- Har affiliate box par: *"Ye affiliate link hai. Isse aapko koi extra kharcha nahi, hamein thoda commission milta hai."* (ASCI guidelines)
- Links par `rel="sponsored nofollow"`
- Har article mein max 1–2 box, content ke beech mein nahi, ant mein ya relevant section ke baad
- **SEBI:** koi stock, fund, return ka recommendation ya daawa nahi. Sirf "kya hai, kaise kaam karta hai" wali general jankari aur calculators
- Har link ki performance `content/reports/` mein track karo (network ke sub-ID se)

---

## 10. AdSense rules

- Apply tab karo jab: 25–30+ achhe articles, About/Contact/Privacy/Disclaimer pages, saaf navigation
- Har page par **max 3 ad slot**: article ke beech (2nd H2 ke baad), ant mein, sidebar/footer
- Tools (scam checker, calculators) ke buttons ke paas ad nahi, galti se click hone ka khatra
- **Kabhi bhi:** khud click nahi, dosto se click nahi, "ad par click karein" nahi likhna
- Approval ke baad `ads.txt` root mein

---

## 11. Restrictions (ye kabhi nahi karna) ⛔

### Kanooni
1. Kisi insaan, phone number, company, app ya website ko **"fraud" nahi bolna**. Sirf official source (police/RBI/sarkar) ne kaha ho toh, source link ke saath.
2. Victim ka naam, photo, number, pata **kabhi nahi**.
3. Koi sarkari logo, Ashoka emblem, police ka logo **nahi**. Har page par "Hum sarkari website nahi hain".
4. Copy-paste **nahi**: news, images, videos. Apne shabd, apni graphics, source ka link.
5. Investment/stock/fund ki **salah nahi** (SEBI).
6. Kanooni ya medical salah nahi. Sirf jagrukta ki jankari aur official process.
7. User submission form mein sirf message lena. Naam, number, bank details **nahi maangna** (DPDP Act).

### SEO (Google penalty se bachne ke liye)
8. Keyword stuffing nahi.
9. Bina check kiye bulk AI articles nahi. Roz 1 achha article > 10 bekaar.
10. Doosri site ka content copy ya "spin" karke nahi.
11. Links kharidna ya bechna nahi.
12. Clickbait ya jhootha title nahi.
13. Cloaking, hidden text, doorway pages nahi.

### Kaam ke tareeke
14. `main` branch par seedha push nahi. PR khud merge nahi.
15. Kisi account ka password ya login nahi lena, nahi maangna.
16. Social media par login karke scraping nahi.
17. Koi helpline number, link ya process **bina official source se mila ke** nahi likhna.
18. Shaq ho toh article mat likho, PR mein owner se poochho.

---

## 12. KPIs aur targets

| Samay | Articles (hi + en) | Daily visitors (andaaza) | Kaam |
|---|---|---|---|
| Mahina 1 | 20–25 | 0–50 | Site live, Search Console, WhatsApp channel |
| Mahina 3 | 60–70 | 100–500 | AdSense apply, affiliate links lagao |
| Mahina 6 | 120+ | 500–2,000 | Pehli kamai, top pages sudhaaro |
| Saal 1 | 250+ | 2,000–10,000 | Marathi/Bengali/Gujarati shuru |
| Saal 2+ | 500+ | 10,000+ | Sponsorship, team (sirf zaroorat par) |

> Ye andaaze hain, guarantee nahi. Asli traffic Search Console se dekhna.

---

## 13. Owner ki ek baar ki setup checklist

- [ ] Naam final karo
- [ ] Domain kharido (renewal price dekh ke)
- [x] GitHub repo: `saini-sol-k/bachkeraho` (public, Claude GitHub App installed)
- [ ] Cloudflare account → Pages → GitHub repo jodo → custom domain
- [ ] Cloudflare Email Routing: `contact@DOMAIN` → aapka Gmail
- [ ] Google Search Console + Bing Webmaster: site verify, sitemap submit
- [ ] Google Analytics (ya Cloudflare Web Analytics, free aur privacy friendly)
- [ ] WhatsApp Channel + Telegram Channel + YouTube + Instagram + Facebook page (same naam)
- [ ] 25–30 articles ke baad: Google AdSense apply
- [ ] EarnKaro / BankKaro / Cuelinks account (PAN + bank)
- [ ] Claude ke scheduled tasks A–G on karwao, **email notification on** ke saath
- [ ] GitHub → Settings → Notifications: email on (PR aur comments ke email ke liye)

---

## 14. Kharcha (yaad ke liye)

| Stage | Kharcha |
|---|---|
| Pehla saal | Domain ~₹500–1,300 + current Claude plan |
| Badhne par | ~₹1,000–3,000/mahina (CA, email, tools) |
| Badi site | ~₹30,000–1 lakh/mahina (editor, video, translators): **sirf kamai se** |

**Golden rule:** kharcha tabhi badhao jab kamai pehle aa chuki ho. Kamai ka max 20–30% kharche mein.

---

## 15. Self-improvement: Claude ka roz upgrade

Har run ke ant mein Claude sochega: **"Aaj kya seekha, aur kal behtar kaise karun?"** Jo zaroori lage, wo is file ya kisi skill mein jodega, aur Owner ko email par batayega.

### 15.1 Kab upgrade hoga
| Kab | Kya |
|---|---|
| **Har daily run ke ant mein** (scheduler A ka aakhri step) | Aaj ka chhota retro: kya atka, kya galat hua, kya naya seekha |
| **Har Somvaar** (scheduler C, weekly report ke saath) | Hafte bhar ke seekhe gaye points ko saaf karke rules mein badalna, purane bekaar rules hatana |

### 15.2 Kab naya rule ya skill jodna hai (trigger)
- Ek hi galti **2 baar** hui (jaise Owner ne PR mein same baat 2 baar sudhaari)
- Owner ne PR comment mein koi pasand/napasand batayi ("title chhote rakho", "Hinglish kam karo")
- Koi naya kaam baar-baar karna pad raha hai jiske liye skill nahi hai → **naya skill**
- Koi source band ho gaya / naya achha source mila
- Google, AdSense, SEBI, RBI ke kisi niyam mein badlav (official source ke saath)
- Kisi format ya topic ne numbers mein achha/bura kiya (analytics se)

### 15.3 Kaise jodna hai
1. Pehle `content/learnings.md` mein entry:
   ```
   ## 2026-12-09
   - Kya hua: Owner ne 2 PR mein FAQ ke sawaal lambe bataye
   - Seekh: FAQ ka sawaal 12 shabd se chhota
   - Badlav: skill 4.2 article-writer, FAQ rule joda
   ```
2. Phir `CLAUDE.md` ya `.claude/skills/<naam>/SKILL.md` mein asli badlav
3. `content/changelog-claude.md` mein ek line: tareekh | kya badla | kyun
4. Ye sab **alag PR** mein, title: `Claude upgrade: <chhota sa kaam>` (article wale PR se alag, taaki Owner aasani se dekh sake)

### 15.4 Owner ko email
- **Scheduled task ka email:** har run ke baad summary email (scheduled task ki email notification on hogi), jisme hoga:
  - aaj ka article (link)
  - **aaj Claude mein kya upgrade hua** (naya rule / naya skill / kuch nahi) aur kyun
  - Owner ko kya karna hai (PR approve, koi faisla)
- **GitHub ka email:** har naye PR (article aur "Claude upgrade" dono) ka email GitHub khud Owner ko bhejta hai
- Email mein kabhi password, token ya kisi ki personal jankari nahi

### 15.5 Upgrade ki seemayein (lock) 🔒
Claude apne aap ko behtar kar sakta hai, **par ye kabhi khud se nahi badlega:**
- Section 2 ke **roles** (Owner ka final approval, paise aur accounts ka hak)
- Section 11 ki **restrictions** ko dheela karna (sirf aur sakht kar sakta hai)
- Section 9 ki "kabhi promote nahi" list ko chhota karna
- `main` branch par seedha push na karne ka rule
- Section 15.5 khud

Inme badlav sirf Owner kar sakta hai. Claude ko lage ki badlav zaroori hai toh **sirf prastaav** likhega (weekly report mein), khud nahi badlega.

**Aur:**
- Har upgrade PR se jaata hai, yaani **Owner ke merge ke bina kuch lagoo nahi hota**
- Ek din mein max 3 chhote badlav. Zyada ho toh weekly mein
- File 1,500 line se lambi na ho. Purana/bekaar hatao, doharav milao
- Koi naya skill tabhi jab wo kaam kam se kam **3 baar** ho chuka ho
