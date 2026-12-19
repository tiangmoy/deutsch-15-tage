/* Deutsch in 15 Tagen – core: state, helpers, speech */
(function () {
  'use strict';
  const C = window.COURSE = window.COURSE || {};
  C.days = C.days || {};
  C.START = new Date(2026, 11, 20); // Sun 20 Dec 2026 (local time)

  /* ---------- course data registration ---------- */
  C.day = function (d) {
    d.words = parseVocab(d.vocab || '', d.n);
    C.days[d.n] = d;
  };
  function parseVocab(txt, n) {
    return txt.split('\n').map(s => s.trim()).filter(Boolean).map((line, i) => {
      const f = line.split('|').map(s => s.trim());
      const art = f[0];
      const noun = ['der', 'die', 'das', 'pl'].includes(art);
      return {
        id: (noun ? (art === 'pl' ? 'die' : art) + ' ' : '') + f[1],
        art: noun ? art : '', w: f[1], pl: f[2] || '', en: f[3] || '', ex: f[4] || '', exEn: f[5] || '', day: n, noun
      };
    });
  }
  C.full = w => w.noun ? (w.art === 'pl' ? 'die ' : w.art + ' ') + w.w : w.w;
  C.plural = w => {
    if (!w.noun) return w.pl;
    if (w.art === 'pl') return 'plural only';
    if (!w.pl || w.pl === '–' || w.pl === '-') return 'no plural';
    return 'die ' + w.pl;
  };
  C.dateOf = n => { const d = new Date(C.START); d.setDate(d.getDate() + n - 1); return d; };
  const WD = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  const WDEN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  C.fmtDate = (n, en) => { const d = C.dateOf(n); return (en ? WDEN : WD)[d.getDay()] + ' ' + d.getDate() + '.' + (d.getMonth() + 1) + '.'; };
  C.todayISO = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  C.todayDayNum = () => {
    const now = new Date(); now.setHours(12, 0, 0, 0);
    const s = new Date(C.START); s.setHours(12, 0, 0, 0);
    const diff = Math.round((now - s) / 86400000) + 1;
    return diff;
  };

  /* ---------- state ---------- */
  const KEY = 'deutsch15.v1';
  const blank = () => ({ blocks: {}, xp: 0, quiz: {}, mock: {}, cards: {}, activity: {}, minutes: {}, badges: {}, writing: {}, ex: {}, stats: { reviews: 0, sayGood: 0, genderBest: 0, correct: 0 }, settings: { theme: '', slow: false, voice: '' }, seen: {} });
  C.load = () => {
    try { const s = JSON.parse(localStorage.getItem(KEY)); if (s) return Object.assign(blank(), s, { stats: Object.assign(blank().stats, s.stats || {}), settings: Object.assign(blank().settings, s.settings || {}) }); } catch (e) { }
    return blank();
  };
  C.S = C.load();
  C.save = () => { try { localStorage.setItem(KEY, JSON.stringify(C.S)); } catch (e) { } };
  C.reset = () => { localStorage.removeItem(KEY); C.S = blank(); C.save(); };
  C.markActive = () => { C.S.activity[C.todayISO()] = (C.S.activity[C.todayISO()] || 0) + 1; };

  C.addXP = (n, el) => {
    if (!n) return;
    C.S.xp += n; C.markActive(); C.save();
    const x = document.getElementById('xpval'); if (x) x.textContent = C.S.xp;
    if (el && el.getBoundingClientRect) {
      const r = el.getBoundingClientRect(); const f = document.createElement('div');
      f.className = 'xpfly'; f.textContent = '+' + n + ' XP'; f.style.left = (r.left + r.width / 2 - 20) + 'px'; f.style.top = (r.top - 10) + 'px';
      document.body.appendChild(f); setTimeout(() => f.remove(), 1000);
    }
    C.checkBadges();
  };
  C.streak = () => {
    const days = new Set(Object.keys(C.S.activity));
    let n = 0; const d = new Date();
    const iso = x => x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0');
    if (!days.has(iso(d))) d.setDate(d.getDate() - 1); // streak still alive until end of today
    while (days.has(iso(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  };

  /* ---------- badges ---------- */
  C.BADGES = [
    ['first', '🚀', 'Los geht’s!', 'Finish your first block'],
    ['day1', '🥨', 'Tag 1 geschafft', 'Complete all blocks of a day'],
    ['streak3', '🔥', '3-Tage-Serie', '3-day streak'],
    ['streak7', '⚡', '7-Tage-Serie', '7-day streak'],
    ['xp500', '⭐', '500 XP', 'Earn 500 XP'],
    ['xp2000', '🌟', '2000 XP', 'Earn 2000 XP'],
    ['cards100', '🗂️', 'Kartenprofi', 'Review 100 flashcards'],
    ['cards500', '🧠', 'Gedächtnis-Meister', 'Review 500 flashcards'],
    ['gender15', '🎯', 'der-die-das-Ass', '15 genders right in a row'],
    ['perfect', '💯', 'Perfekt!', '100 % in a daily quiz'],
    ['speaker', '🎤', 'Sprechprofi', '10 “Say it” attempts with 80 %+'],
    ['xmas', '🎄', 'Frohe Weihnachten', 'Complete day 5 or 6'],
    ['nye', '🎆', 'Guten Rutsch', 'Complete day 12 or 13'],
    ['a1', '🏅', 'A1 geschafft', 'Score 60 %+ in the A1 mock test'],
    ['a2', '🏆', 'A2-Prüfung', 'Score 60 %+ in the A2 mock exam'],
    ['finish', '👑', 'Deutsch-Champion', 'Complete all 15 days']
  ];
  C.dayDone = n => { const d = C.days[n]; if (!d) return false; const b = C.S.blocks[n] || {}; return C.blocksOf(d).every(x => b[x.id]); };
  C.checkBadges = () => {
    const S = C.S, got = id => S.badges[id], give = id => { if (!got(id)) { S.badges[id] = C.todayISO(); const b = C.BADGES.find(x => x[0] === id); C.toast('🏅 Badge: ' + b[1] + ' ' + b[2]); } };
    const anyBlock = Object.values(S.blocks).some(o => Object.values(o).some(Boolean));
    if (anyBlock) give('first');
    const doneDays = Object.keys(C.days).filter(C.dayDone).map(Number);
    if (doneDays.length) give('day1');
    const st = C.streak(); if (st >= 3) give('streak3'); if (st >= 7) give('streak7');
    if (S.xp >= 500) give('xp500'); if (S.xp >= 2000) give('xp2000');
    if (S.stats.reviews >= 100) give('cards100'); if (S.stats.reviews >= 500) give('cards500');
    if (S.stats.genderBest >= 15) give('gender15');
    if (Object.values(S.quiz).some(q => q.best === 100)) give('perfect');
    if (S.stats.sayGood >= 10) give('speaker');
    if (doneDays.includes(5) || doneDays.includes(6)) give('xmas');
    if (doneDays.includes(12) || doneDays.includes(13)) give('nye');
    if (S.mock[8] && S.mock[8].pct >= 60) give('a1');
    if (S.mock[15] && S.mock[15].pct >= 60) give('a2');
    if (doneDays.length >= 15) give('finish');
    C.save();
  };

  /* ---------- blocks ---------- */
  C.DEFAULT_BLOCKS = [
    { id: 'warm', icon: '☀️', name: 'Warm-up & review', min: 15 },
    { id: 'vocab', icon: '📚', name: 'New vocabulary', min: 35 },
    { id: 'gram', icon: '🧩', name: 'Grammar', min: 40 },
    { id: 'listen', icon: '🎧', name: 'Listening & pronunciation', min: 30 },
    { id: 'read', icon: '📖', name: 'Reading', min: 25 },
    { id: 'write', icon: '✍️', name: 'Writing & speaking', min: 25 },
    { id: 'quiz', icon: '🏁', name: 'Daily quiz', min: 15 }
  ];
  C.blocksOf = d => {
    if (!d.blocks) return C.DEFAULT_BLOCKS;
    return d.blocks.map(b => Object.assign({}, C.DEFAULT_BLOCKS.find(x => x.id === b.id) || {}, b));
  };

  /* ---------- helpers ---------- */
  C.h = function (tag, attrs, ...kids) {
    const el = document.createElement(tag);
    if (attrs) for (const k in attrs) {
      const v = attrs[k];
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'html') el.innerHTML = v;
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else if (k === 'style') el.style.cssText = v;
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (const kid of kids.flat(9)) { if (kid == null || kid === false) continue; el.appendChild(kid.nodeType ? kid : document.createTextNode(String(kid))); }
    return el;
  };
  C.shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
  C.esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  C.toast = (msg) => { const t = document.getElementById('toast'); if (!t) return; t.textContent = msg; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 2600); };

  /* text normalisation for answer checking */
  const strip = s => String(s).toLowerCase().replace(/[.,!?;:„“"”'’‚‘()«»–—\-]/g, ' ').replace(/\s+/g, ' ').trim();
  const loose = s => strip(s).replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
  C.norm = strip;
  /* returns {ok, note} */
  C.compare = (given, answers) => {
    const list = Array.isArray(answers) ? answers : String(answers).split('/');
    const g = strip(given);
    if (!g) return { ok: false };
    for (const a of list) if (strip(a) === g) {
      const caseNote = a.trim() !== given.trim() && a.trim().toLowerCase() === given.trim().toLowerCase() && /[A-ZÄÖÜ]/.test(a) ? 'Watch the capital letters: ' + a.trim() : '';
      return { ok: true, note: caseNote, match: a };
    }
    for (const a of list) if (loose(a) === loose(given)) return { ok: true, note: 'Accepted – but write it with ä / ö / ü / ß: ' + a.trim(), match: a };
    return { ok: false };
  };
  /* word-level LCS diff: returns array of {w, ok} for target words */
  C.wordDiff = (target, said) => {
    const T = strip(target).split(' ').filter(Boolean), Sx = loose(said).split(' ').filter(Boolean);
    const TL = T.map(w => loose(w));
    const m = T.length, n = Sx.length, dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) dp[i][j] = TL[i] === Sx[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    const res = []; let i = 0, j = 0;
    while (i < m) {
      if (j < n && TL[i] === Sx[j]) { res.push({ w: T[i], ok: true }); i++; j++; }
      else if (j < n && dp[i][j + 1] >= dp[i + 1][j]) j++;
      else { res.push({ w: T[i], ok: false }); i++; }
    }
    const hit = res.filter(r => r.ok).length;
    const extra = Math.max(0, n - hit);
    const score = m ? Math.round(100 * hit / (m + extra * 0.5)) : 0;
    return { words: res, score: Math.min(100, score) };
  };

  /* ---------- speech synthesis ---------- */
  const TTS = C.TTS = { voices: [], ready: false };
  TTS.supported = 'speechSynthesis' in window;
  TTS.load = () => {
    if (!TTS.supported) return;
    const all = speechSynthesis.getVoices() || [];
    TTS.voices = all.filter(v => /^de(-|_|$)/i.test(v.lang));
    TTS.ready = true;
  };
  TTS.rank = v => {
    let s = 0; const n = v.name.toLowerCase();
    if (/natural|neural|online/.test(n)) s += 6;
    if (/google/.test(n)) s += 5;
    if (/premium|enhanced|siri/.test(n)) s += 5;
    if (/anna|petra|helena|katja|conrad|markus|yannick|amala|seraphina|florian|vicki|marlene|hans/.test(n)) s += 2;
    if (/de[-_]de/i.test(v.lang)) s += 2;
    if (/compact|espeak/.test(n)) s -= 4;
    return s;
  };
  TTS.pick = (gender) => {
    if (!TTS.ready) TTS.load();
    if (!TTS.voices.length) return null;
    const chosen = C.S.settings.voice && TTS.voices.find(v => v.voiceURI === C.S.settings.voice);
    if (chosen && !gender) return chosen;
    const sorted = TTS.voices.slice().sort((a, b) => TTS.rank(b) - TTS.rank(a));
    if (gender) {
      const male = /conrad|markus|yannick|hans|florian|killian|stefan|männlich|male|jonas|ralf|bernd|christoph/i;
      const female = /anna|petra|helena|katja|vicki|marlene|amala|seraphina|hedda|female|weiblich|gisela|elke|sabine|ingrid|google deutsch/i;
      const re = gender === 'm' ? male : female;
      const g = sorted.find(v => re.test(v.name) && !(gender === 'm' && female.test(v.name)));
      if (g) return g;
      if (chosen) return chosen;
    }
    return sorted[0];
  };
  TTS.speak = (text, opts = {}) => {
    if (!TTS.supported) { C.toast('Speech output is not supported in this browser.'); return Promise.resolve(); }
    return new Promise(res => {
      try {
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(String(text).replace(/[„“]/g, '"'));
        u.lang = 'de-DE';
        const v = TTS.pick(opts.gender); if (v) u.voice = v;
        const slow = opts.slow != null ? opts.slow : C.S.settings.slow;
        u.rate = opts.rate || (slow ? 0.68 : 0.92);
        if (opts.gender === 'm' && v && !/conrad|markus|yannick|hans|florian|stefan/i.test(v.name)) u.pitch = 0.75;
        if (opts.gender === 'f' && v && /conrad|markus|yannick|hans|florian|stefan/i.test(v.name)) u.pitch = 1.3;
        u.onend = u.onerror = () => res();
        speechSynthesis.speak(u);
        // Chrome safety: resolve eventually
        setTimeout(res, 2000 + text.length * 180);
      } catch (e) { res(); }
    });
  };
  if (TTS.supported) { TTS.load(); speechSynthesis.onvoiceschanged = TTS.load; }

  C.hearBtn = (text, opts) => C.h('button', { class: 'hear', title: 'Hear it', 'aria-label': 'Hear: ' + text, onclick: e => { e.stopPropagation(); TTS.speak(text, opts); } }, '🔊');

  /* ---------- speech recognition ("Say it") ---------- */
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  C.SR_OK = !!SR;
  C.listen = () => new Promise((res, rej) => {
    if (!SR) return rej(new Error('unsupported'));
    const r = new SR(); r.lang = 'de-DE'; r.interimResults = false; r.maxAlternatives = 4; r.continuous = false;
    let done = false;
    r.onresult = e => { done = true; const alts = []; const x = e.results[0]; for (let i = 0; i < x.length; i++) alts.push(x[i].transcript); res(alts); };
    r.onerror = e => { if (!done) { done = true; rej(new Error(e.error || 'error')); } };
    r.onend = () => { if (!done) { done = true; res([]); } };
    try { r.start(); } catch (e) { rej(e); }
    setTimeout(() => { try { r.stop(); } catch (e) { } }, 9000);
  });
  C.sayBtn = (target) => {
    const out = C.h('div', { class: 'sayres' });
    const b = C.h('button', { class: 'say', title: 'Say it (speech practice)', 'aria-label': 'Say it: ' + target }, '🎤');
    b.onclick = async (e) => {
      e.stopPropagation();
      const wrap = b.closest('.sayhost') || b.parentElement;
      if (!wrap.contains(out)) wrap.appendChild(out);
      if (!C.SR_OK) { out.innerHTML = '<span class="muted">🎤 Speech recognition is not available in this browser (works in Chrome, Edge and on Android). Tip: say it out loud anyway, then press 🔊 to compare.</span>'; return; }
      out.innerHTML = '<b>🎙️ Listening… say:</b> ' + C.esc(target);
      b.disabled = true;
      try {
        const alts = await C.listen();
        if (!alts.length) { out.innerHTML = '<span class="muted">I didn’t hear anything. Check the microphone permission and try again.</span>'; return; }
        let best = null;
        for (const a of alts) { const d = C.wordDiff(target, a); if (!best || d.score > best.score) best = Object.assign(d, { heard: a }); }
        const verdict = best.score >= 90 ? '🌟 Ausgezeichnet!' : best.score >= 75 ? '👍 Sehr gut!' : best.score >= 50 ? '🙂 Gut – try again' : '🔁 Nochmal!';
        out.innerHTML = `<div><b>${verdict} ${best.score}%</b> · heard: “${C.esc(best.heard)}”</div><div>${best.words.map(w => `<span class="diffw ${w.ok ? 'w-ok' : 'w-miss'}">${C.esc(w.w)}</span>`).join(' ')}</div>` +
          (best.score < 75 ? '<div class="muted small">Red words were not recognised. Listen again (🔊), then repeat slowly.</div>' : '');
        if (best.score >= 80) { C.S.stats.sayGood++; C.addXP(3, b); }
        C.save();
      } catch (err) {
        out.innerHTML = '<span class="muted">Microphone problem: ' + C.esc(err.message) + '. Allow microphone access (padlock icon in the address bar) and try again.</span>';
      } finally { b.disabled = false; }
    };
    return b;
  };

  /* small beep for timers */
  C.beep = () => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      [0, 0.25, 0.5].forEach((t, i) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = [660, 880, 1100][i]; o.connect(g); g.connect(ctx.destination); g.gain.setValueAtTime(0.2, ctx.currentTime + t); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + t + 0.22); o.start(ctx.currentTime + t); o.stop(ctx.currentTime + t + 0.25); });
    } catch (e) { }
  };

  /* gender rule hints */
  C.genderHint = (w) => {
    const x = w.w.toLowerCase(), a = w.art;
    const rules = [
      [/(ung|heit|keit|schaft|ion|tät|ei|ik|ur|enz|anz)$/, 'die', 'Nouns ending in -ung, -heit, -keit, -schaft, -ion, -tät, -ei, -ik are feminine (die).'],
      [/(chen|lein)$/, 'das', 'Nouns ending in -chen or -lein are always neuter (das).'],
      [/(um|ment|ma)$/, 'das', 'Many nouns ending in -um, -ment and -ma are neuter (das).'],
      [/(ling|ismus|ist|or)$/, 'der', 'Nouns ending in -ling, -ismus, -ist, -or are usually masculine (der).'],
      [/^(montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|januar|februar|märz|april|mai|juni|juli|august|september|oktober|november|dezember|frühling|sommer|herbst|winter|morgen|abend|nachmittag|vormittag|mittag)$/, 'der', 'Days, months, seasons and times of day are masculine (der).'],
      [/^ge/, 'das', 'Many nouns starting with Ge- are neuter (das) – but not all!'],
      [/e$/, 'die', 'About 90 % of nouns ending in -e are feminine (die) – but there are exceptions (der Junge, das Auge).']
    ];
    for (const [re, g, msg] of rules) if (re.test(x)) return g === a ? '✅ Rule: ' + msg : '⚠️ Exception! ' + msg + ' But it’s ' + a + ' ' + w.w + '.';
    if (/er$/.test(x) && a === 'der') return 'Tip: people/tools ending in -er are often masculine (der Lehrer, der Computer).';
    return 'No simple rule here – learn it as a pair: ' + a + ' ' + w.w + '. Picture it in ' + ({ der: 'blue', die: 'red', das: 'green' }[a]) + '!';
  };

  /* all words of days <= n (unlocked) */
  C.wordsUpTo = n => Object.values(C.days).filter(d => d.n <= n).flatMap(d => d.words);
  C.allWords = () => Object.values(C.days).sort((a, b) => a.n - b.n).flatMap(d => d.words);
  C.maxSeen = () => Math.max(0, ...Object.keys(C.S.seen).map(Number));
})();
