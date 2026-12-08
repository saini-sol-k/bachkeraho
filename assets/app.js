/* Site-wide script: font size, language memory, share buttons, scam checker, EMI calculator.
   Har hissa tabhi chalta hai jab page par uska element ho. */
{
  const $ = (id) => document.getElementById(id);
  const lang = document.documentElement.lang === 'en' ? 'en' : 'hi';
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* A+ / A- font size (bujurgon ke liye) */
  const sizes = [17, 19, 21];
  let si = Math.max(0, sizes.indexOf(+store.get('fs')));
  const applySize = () => document.documentElement.style.setProperty('--fs', sizes[si] + 'px');
  applySize();
  document.querySelectorAll('[data-font]').forEach((b) => b.addEventListener('click', () => {
    si = Math.min(sizes.length - 1, Math.max(0, si + (+b.dataset.font)));
    store.set('fs', sizes[si]); applySize();
  }));

  /* Phone par menu khol/band */
  const menuBtn = document.querySelector('.menu-btn');
  const nav = $('site-nav');
  if (menuBtn && nav) {
    const setMenu = (open) => { nav.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', String(open)); };
    menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menuBtn.focus(); } });
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  }

  /* Chuni bhasha yaad rakho */
  document.querySelectorAll('[data-lang]').forEach((a) => a.addEventListener('click', () => store.set('lang', a.dataset.lang)));

  /* Root page: pichhli chuni bhasha ya browser bhasha ko suggest karo (redirect nahi) */
  const suggest = $('lang-suggest');
  if (suggest) {
    const pref = store.get('lang') || ((navigator.language || '').toLowerCase().startsWith('hi') ? 'hi' : '');
    if (pref) { const a = document.querySelector('[data-lang="' + pref + '"]'); if (a) a.classList.add('btn-dark'); }
  }

  /* WhatsApp share: data-share="text" */
  document.querySelectorAll('[data-share]').forEach((a) => {
    const text = a.dataset.share + ' ' + location.href.split('#')[0];
    a.href = 'https://wa.me/?text=' + encodeURIComponent(text);
  });

  /* Scam checker */
  const msg = $('msg');
  if (msg && window.ScamRules) {
    const T = {
      hi: { empty: ['मैसेज डालें', 'ऊपर कोई मैसेज पेस्ट करें।'], danger: ['खतरा: ये फ्रॉड हो सकता है', ' चेतावनी के निशान मिले।'],
            caution: ['सावधान रहें', ' संदिग्ध निशान मिला।'], clear: ['कोई बड़ा निशान नहीं मिला', 'फिर भी अनजान लिंक या OTP से बचें।'],
            share: 'मैंने "बचके रहो" स्कैम चेकर पर एक मैसेज जाँचा। नतीजा: ' },
      en: { empty: ['Paste a message', 'Paste a message above to check it.'], danger: ['Danger: this may be a scam', ' warning signs found.'],
            caution: ['Be careful', ' suspicious sign found.'], clear: ['No major warning signs', 'Still, avoid unknown links and never share an OTP.'],
            share: 'I checked a message on the Bachke Raho scam checker. Result: ' }
    }[lang];
    const colors = { empty: '#8a8a8a', danger: '#c8201a', caution: '#e08a00', clear: '#0f7a43' };
    const samples = JSON.parse($('samples-data').textContent);
    const box = $('samples');
    samples.forEach((s, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'sample'; b.textContent = s[0]; b.dataset.i = i;
      box.appendChild(b);
    });
    const run = () => {
      const r = window.ScamRules.check(msg.value);
      const c = colors[r.level], t = T[r.level];
      $('vt').textContent = t[0]; $('vt').style.color = c;
      $('vs').textContent = (r.level === 'danger' || r.level === 'caution') ? r.hits.length + t[1] : t[1];
      $('tri').setAttribute('fill', c);
      $('bar').style.width = Math.min(100, r.score * 12) + '%'; $('bar').style.background = c;
      const ul = $('flags'); ul.textContent = '';
      r.hits.forEach((h) => {
        const li = document.createElement('li');
        const b = document.createElement('b'); b.textContent = '!';
        const s = document.createElement('span'); s.textContent = h[lang];
        li.append(b, s); ul.appendChild(li);
      });
      const share = $('ck-share');
      if (share) {
        share.hidden = r.level === 'empty';
        share.href = 'https://wa.me/?text=' + encodeURIComponent(T.share + t[0] + '. ' + location.href.split('#')[0]);
      }
    };
    $('ck-go').addEventListener('click', run);
    $('ck-clear').addEventListener('click', () => { msg.value = ''; run(); msg.focus(); });
    box.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; msg.value = samples[b.dataset.i][1]; run(); });
    run();
  }

  /* EMI calculator */
  const amt = $('amt');
  if (amt) {
    const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
    const yrWord = lang === 'en' ? ' yrs' : ' साल';
    const calc = () => {
      const P = +amt.value, R = +$('rate').value, Y = +$('yrs').value, r = R / 1200, n = Y * 12;
      const e = r === 0 ? P / n : P * r * (1 + r) ** n / ((1 + r) ** n - 1);
      const tot = e * n, int = tot - P;
      $('amtO').textContent = inr(P); $('rateO').textContent = R + '%'; $('yrsO').textContent = Y + yrWord;
      $('emi').textContent = inr(e);
      $('pBar').style.width = (P / tot * 100) + '%'; $('iBar').style.width = (int / tot * 100) + '%';
      $('pL').textContent = $('pL').dataset.l + ' ' + inr(P); $('iL').textContent = $('iL').dataset.l + ' ' + inr(int);
      $('totO').textContent = inr(tot);
      const tb = $('sched');
      if (tb) {
        let bal = P;
        const out = [];
        for (let y = 1; y <= Y; y++) {
          let pi = 0, ii = 0;
          for (let m = 0; m < 12; m++) { const im = bal * r; const pm = e - im; ii += im; pi += pm; bal -= pm; }
          out.push([y, pi, ii, Math.max(0, bal)]);
        }
        tb.textContent = '';
        out.forEach((o) => {
          const tr = document.createElement('tr');
          [o[0], inr(o[1]), inr(o[2]), inr(o[3])].forEach((v) => { const td = document.createElement('td'); td.textContent = v; tr.appendChild(td); });
          tb.appendChild(tr);
        });
      }
    };
    ['amt', 'rate', 'yrs'].forEach((id) => $(id).addEventListener('input', calc));
    calc();
  }
}
