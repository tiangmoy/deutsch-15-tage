/* Deutsch in 15 Tagen – views & router */
(function () {
  'use strict';
  const C = window.COURSE, h = C.h, X = C.X;
  const main = () => document.getElementById('main');

  /* ---------- theme ---------- */
  const applyTheme = () => {
    const t = C.S.settings.theme || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', t);
    const b = document.getElementById('themeBtn'); if (b) b.textContent = t === 'dark' ? '☀️' : '🌙';
  };
  const slowBtnUpd = () => { const b = document.getElementById('slowBtn'); if (b) { b.textContent = C.S.settings.slow ? '🐢' : '🐇'; b.title = C.S.settings.slow ? 'Slow speech ON' : 'Normal speech speed'; } };

  /* ---------- timer (pomodoro-style block timer) ---------- */
  const T = { on: false, day: 0, block: null, left: 0, paused: false, h: null };
  const timerEl = () => document.getElementById('timer');
  const fmt = s => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  C.startTimer = (day, b) => {
    T.on = true; T.day = day; T.block = b; T.left = b.min * 60; T.paused = false;
    clearInterval(T.h); T.h = setInterval(tick, 1000); renderTimer();
    C.toast('⏱ ' + b.name + ' – ' + b.min + ' minutes. Los geht’s!');
  };
  function tick() {
    if (!T.on || T.paused) return;
    T.left--;
    C.S.minutes[T.day] = (C.S.minutes[T.day] || 0) + 1 / 60;
    if (T.left % 30 === 0) { C.markActive(); C.save(); }
    if (T.left <= 0) {
      clearInterval(T.h); T.on = false; C.beep(); C.save();
      C.toast('⏰ Time’s up! Tick the block as done and take a 5-minute break.');
      renderTimer(true); return;
    }
    renderTimer();
  }
  function renderTimer(finished) {
    const el = timerEl(); if (!el) return;
    if (!T.on && !finished) { el.classList.remove('on'); return; }
    el.classList.add('on'); el.innerHTML = '';
    if (finished) {
      el.append(h('span', null, '⏰'), h('span', { class: 'tn' }, 'Done: ' + T.block.name), h('button', { onclick: () => { C.setBlock(T.day, T.block.id, true); el.classList.remove('on'); } }, '✓ Mark done'), h('button', { onclick: () => el.classList.remove('on') }, '✕'));
      return;
    }
    el.append(h('span', { class: 'tt' }, fmt(T.left)), h('span', { class: 'tn' }, 'Tag ' + T.day + ' · ' + T.block.name),
      h('button', { title: T.paused ? 'Resume' : 'Pause', onclick: () => { T.paused = !T.paused; renderTimer(); } }, T.paused ? '▶' : '⏸'),
      h('button', { title: 'Stop timer', onclick: () => { T.on = false; clearInterval(T.h); renderTimer(); } }, '✕'));
  }

  C.setBlock = (n, id, val) => {
    const b = C.S.blocks[n] = C.S.blocks[n] || {};
    const was = !!b[id]; b[id] = val; C.markActive(); C.save();
    if (val && !was) {
      C.addXP(10, document.querySelector('[data-block="' + id + '"]'));
      if (C.dayDone(n)) { C.addXP(25); C.toast('🎉 Tag ' + n + ' geschafft! +25 XP bonus'); }
    }
    C.checkBadges();
    const card = document.querySelector('[data-block="' + id + '"]');
    if (card) { card.classList.toggle('isdone', val); const cb = card.querySelector('input.donecb'); if (cb) cb.checked = val; }
    const p = document.getElementById('dayprog'); if (p) { const d = C.days[n]; const bl = C.blocksOf(d); const k = bl.filter(x => (C.S.blocks[n] || {})[x.id]).length; p.querySelector('i').style.width = (100 * k / bl.length) + '%'; document.getElementById('dayprogtxt').textContent = k + ' / ' + bl.length + ' blocks'; }
  };

  /* ---------- header / nav ---------- */
  function chrome(active) {
    const tabs = [['#/', 'Dashboard'], ['#/day/' + currentDay(), 'Today'], ['#/practice', 'Practice'], ['#/words', 'Words'], ['#/parent', 'Parents'], ['#/settings', 'Settings']];
    document.getElementById('nav').innerHTML = '';
    tabs.forEach(([href, label]) => document.getElementById('nav').append(h('a', { href, class: active === label ? 'on' : '' }, label)));
    document.getElementById('xpval').textContent = C.S.xp;
    document.getElementById('streakval').textContent = C.streak();
  }
  const currentDay = () => { const n = C.todayDayNum(); return Math.min(15, Math.max(1, n)); };

  /* ---------- dashboard ---------- */
  function dashboard() {
    chrome('Dashboard');
    const m = main(); m.innerHTML = '';
    const tn = C.todayDayNum(); const cd = currentDay(); const d = C.days[cd];
    const totalBlocks = Object.values(C.days).reduce((a, d) => a + C.blocksOf(d).length, 0);
    const doneBlocks = Object.values(C.days).reduce((a, d) => a + C.blocksOf(d).filter(b => (C.S.blocks[d.n] || {})[b.id]).length, 0);
    const pct = Math.round(100 * doneBlocks / totalBlocks);
    const due = X.dueCards().length;
    let heroTxt = tn < 1 ? 'The course starts on Sunday 20 December – ' + (1 - tn) + ' day(s) to go. You can already take a look at Day 1!' : tn > 15 ? 'The 15 days are over – keep reviewing your flashcards to keep your German fresh!' : 'Heute ist Tag ' + cd + ' von 15.';
    m.append(h('div', { class: 'card hero' },
      h('div', { class: 'muted small' }, 'Deutsch in 15 Tagen · 20.12.2026 – 3.1.2027'),
      h('h1', null, tn >= 1 && tn <= 15 ? 'Hallo! 👋 ' + d.de : 'Hallo! 👋'),
      h('p', null, heroTxt),
      h('p', null, h('b', null, 'Tag ' + cd + ': ' + d.title), ' · ', d.grammarFocus),
      h('div', { class: 'row' }, h('a', { class: 'btn', href: '#/day/' + cd }, '▶ Start Tag ' + cd), h('a', { class: 'btn', href: '#/practice' }, '🗂️ Review cards (' + due + ' due)'))));
    m.append(h('div', { class: 'card' },
      h('div', { class: 'row' }, h('h2', { style: 'margin:0' }, 'Your progress'), h('span', { class: 'spacer' }), h('b', null, pct + '%')),
      h('div', { class: 'bar', style: 'margin:10px 0' }, h('i', { style: 'width:' + pct + '%' })),
      h('div', { class: 'stats' },
        h('div', { class: 'stat' }, h('b', null, C.S.xp), h('span', null, 'XP points')),
        h('div', { class: 'stat' }, h('b', null, C.streak() + ' 🔥'), h('span', null, 'day streak')),
        h('div', { class: 'stat' }, h('b', null, Object.keys(C.S.cards).length), h('span', null, 'words unlocked')),
        h('div', { class: 'stat' }, h('b', null, Object.keys(C.S.badges).length + '/' + C.BADGES.length), h('span', null, 'badges')))));
    const cal = h('div', { class: 'cal' });
    for (let n = 1; n <= 15; n++) {
      const dd = C.days[n]; if (!dd) continue;
      const bl = C.blocksOf(dd); const k = bl.filter(b => (C.S.blocks[n] || {})[b.id]).length;
      const q = C.S.quiz[n];
      cal.append(h('a', { href: '#/day/' + n, class: 'dayc' + (n === tn ? ' today' : '') + (k === bl.length ? ' done' : '') },
        dd.icon ? h('span', { class: 'fest' }, dd.icon) : null,
        h('span', { class: 'd' }, 'Tag ' + n + ' · ' + C.fmtDate(n)),
        h('span', { class: 't' }, dd.title),
        h('span', { class: 's' }, dd.grammarFocus.split(';')[0]),
        h('span', { class: 's' }, k === bl.length ? '✅ done' : k + '/' + bl.length + ' blocks', q ? ' · quiz ' + q.best + '%' : ''),
        h('span', { class: 'mini' }, h('i', { style: 'width:' + (100 * k / bl.length) + '%' }))));
    }
    m.append(h('div', { class: 'card' }, h('h2', null, '📅 Your 15 days'), h('p', { class: 'muted small' }, 'About 3 hours a day in 7 blocks. Do the blocks in order, use the ⏱ timer, and take a 5-minute break between blocks.'), cal));
    m.append(h('div', { class: 'card' }, h('h2', null, '🏅 Badges'), h('div', { class: 'badges' }, C.BADGES.map(([id, e, n, desc]) => h('div', { class: 'badge' + (C.S.badges[id] ? ' got' : ''), title: desc }, h('span', { class: 'e' }, e), h('div', null, h('b', null, n), h('div', { class: 'small muted' }, desc)))))));
  }

  /* ---------- day page ---------- */
  function dayPage(n) {
    const d = C.days[n]; if (!d) return dashboard();
    chrome(n === currentDay() ? 'Today' : '');
    C.S.seen[n] = 1; C.save();
    X.unlockDay(n);
    const m = main(); m.innerHTML = '';
    const bl = C.blocksOf(d); const total = bl.reduce((a, b) => a + b.min, 0);
    const k = bl.filter(b => (C.S.blocks[n] || {})[b.id]).length;
    m.append(h('div', { class: 'card' },
      h('div', { class: 'row' }, n > 1 ? h('a', { class: 'btn sm', href: '#/day/' + (n - 1) }, '← Tag ' + (n - 1)) : null, h('span', { class: 'spacer' }), n < 15 ? h('a', { class: 'btn sm', href: '#/day/' + (n + 1) }, 'Tag ' + (n + 1) + ' →') : null),
      h('div', { class: 'muted small', style: 'margin-top:8px' }, 'Tag ' + n + ' · ' + C.fmtDate(n) + '2026'.replace('2026', C.dateOf(n).getFullYear()) + ' · ≈ ' + Math.round(total / 6) / 10 + ' h (' + total + ' min)'),
      h('h1', null, (d.icon ? d.icon + ' ' : '') + d.title),
      h('div', null, h('span', { class: 'tag' }, '🗣 ' + d.theme), h('span', { class: 'tag' }, '🧩 ' + d.grammarFocus)),
      h('div', { class: 'ex' }, h('b', null, '🎯 By the end of today you can…'), h('ul', { style: 'margin:6px 0' }, d.cando.map(c => h('li', null, c)))),
      h('div', { class: 'row' }, h('div', { id: 'dayprog', class: 'bar', style: 'flex:1' }, h('i', { style: 'width:' + (100 * k / bl.length) + '%' })), h('span', { id: 'dayprogtxt', class: 'small muted' }, k + ' / ' + bl.length + ' blocks'))));
    let opened = false;
    bl.forEach((b, i) => {
      const done = !!(C.S.blocks[n] || {})[b.id];
      const body = h('div', { class: 'bb' });
      const card = h('div', { class: 'card block' + (done ? ' isdone' : ''), 'data-block': b.id });
      const cb = h('input', { type: 'checkbox', class: 'donecb', style: 'width:26px;height:26px', 'aria-label': 'Block done' }); cb.checked = done;
      cb.onclick = e => e.stopPropagation();
      cb.onchange = () => C.setBlock(n, b.id, cb.checked);
      const head = h('div', { class: 'bh' }, h('span', { class: 'num' }, i + 1), h('div', null, h('div', { class: 'nm' }, b.icon + ' ' + b.name), h('div', { class: 'mins' }, b.min + ' min')), h('span', { class: 'chev' }, '›'));
      let built = false;
      const build = () => {
        if (built) return; built = true;
        body.append(h('div', { class: 'blockbar' },
          h('button', { class: 'btn sm primary', onclick: () => C.startTimer(n, b) }, '⏱ Start block (' + b.min + ' min)'),
          h('label', { class: 'row', style: 'gap:8px;font-weight:700' }, cb, 'Done')));
        try { body.append(SECTIONS[b.id](d, n, b)); body.querySelectorAll('[data-say]').forEach(el => el.prepend(C.hearBtn(el.getAttribute('data-say')), ' ')); } catch (err) { console.error(err); body.append(h('p', null, 'Error: ' + err.message)); }
        body.append(h('div', { class: 'row', style: 'margin-top:14px' }, h('button', {
          class: 'btn good', onclick: () => {
            C.setBlock(n, b.id, true); card.classList.remove('open');
            const nxt = card.nextElementSibling; if (nxt && nxt.classList.contains('block')) { nxt.querySelector('.bh').click(); setTimeout(() => nxt.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50); }
          }
        }, '✓ Block finished – next')));
      };
      head.onclick = () => { build(); card.classList.toggle('open'); };
      card.append(head, body);
      if (!done && !opened) { opened = true; build(); card.classList.add('open'); }
      m.append(card);
    });
  }

  /* ---------- day sections ---------- */
  const sub = (t) => h('div', { class: 'sub' }, t);
  const SECTIONS = {
    warm(d, n) {
      const w = h('div');
      w.append(h('div', { html: d.warmup || '' }));
      if (d.fact) w.append(h('div', { class: 'fact', html: '<b>🇩🇪🇦🇹🇨🇭 Wusstest du? </b>' + d.fact }));
      if (n > 1) {
        const due = X.dueCards().filter(x => x.day < n);
        w.append(sub('🗂️ Spaced-repetition review (' + due.length + ' cards due)'));
        w.append(h('p', { class: 'muted small' }, 'Words from earlier days come back in Leitner boxes: Box 1 every day, Box 2 every 2 days, Box 3 every 4 days, Box 4 weekly, Box 5 = mastered.'));
        w.append(X.flashcards(due, { max: 25, empty: 'No old cards due – excellent! Do the warm-up task above instead.' }));
        const prev = C.days[n - 1];
        if (prev && prev.say && prev.say.length) {
          w.append(sub('🔁 Yesterday in 60 seconds – say these aloud'));
          prev.say.slice(0, 4).forEach(s => w.append(h('div', { class: 'ex row sayhost' }, C.hearBtn(s), C.sayBtn(s), h('span', null, s))));
        }
      }
      return w;
    },
    vocab(d, n) {
      const w = h('div');
      const nouns = d.words.filter(x => x.noun);
      w.append(h('div', { class: 'tip small', html: '<b>How to learn:</b> 1) Read & hear each word (🔊), say it (🎤). 2) Always learn nouns <i>with</i> their colour: <span class="art-der">der = blue</span>, <span class="art-die">die = red</span>, <span class="art-das">das = green</span>, <span class="art-pl">plural-only = purple</span>. 3) Then play the games below.' }));
      if (d.vocabNote) w.append(h('div', { class: 'tip', html: d.vocabNote }));
      w.append(sub('📚 ' + d.words.length + ' new words'));
      const groups = d.vocabGroups || null;
      const list = h('div', { class: 'vlist' }); d.words.forEach(x => list.append(X.wordItem(x)));
      w.append(list);
      w.append(sub('🗂️ Flashcards – today’s words'), X.flashcards(d.words, { max: 60 }));
      if (nouns.length) w.append(sub('🎯 der, die oder das?'), X.genderGame(nouns));
      w.append(sub('🔗 Matching'), X.matching(n + ':match', d.words, 6));
      return w;
    },
    gram(d, n) {
      const w = h('div');
      (d.grammar || []).forEach((g, i) => { w.append(sub('🧩 ' + g.title)); w.append(h('div', { html: g.html })); });
      if (d.conj && d.conj.length) { w.append(sub('✏️ Conjugation drill'), h('p', { class: 'muted small' }, 'Fill in every form, then press Check. Say the forms out loud as you type.'), X.umlauts(X.lastInput)); d.conj.forEach((v, i) => w.append(X.conj(n + ':conj:' + i, v))); }
      if (d.fill && d.fill.length) w.append(sub('🔤 Fill in the gap'), X.fillSet(n, d.fill, 'fill'));
      if (d.order && d.order.length) { w.append(sub('🧱 Sentence builder (word order)')); d.order.forEach((o, i) => w.append(X.order(n + ':ord:' + i, o))); }
      return w;
    },
    listen(d, n) {
      const w = h('div');
      const D = window.DIALOGUES && window.DIALOGUES[n];
      if (d.pron) {
        w.append(sub('👄 Pronunciation: ' + d.pron.title), h('div', { html: d.pron.html }));
        if (d.pron.words) { const g = h('div', { class: 'grid g2' }); d.pron.words.forEach(s => g.append(h('div', { class: 'ex row sayhost', style: 'margin:0' }, C.hearBtn(s), C.sayBtn(s), h('b', null, s)))); w.append(g); }
        if (!C.SR_OK) w.append(h('p', { class: 'muted small' }, 'ℹ️ 🎤 “Say it” needs Chrome, Edge or an Android phone. In this browser: listen with 🔊, repeat aloud, and record yourself with your phone’s voice recorder to compare.'));
      }
      if (D) {
        w.append(sub('🎧 Dialogue: ' + D.title), X.dialogue(n, D));
        w.append(sub('❓ Did you understand?'));
        D.qs.forEach((q, i) => w.append(X.mcq(n + ':dq:' + i, q[0], q[1], q[2], q[3])));
        const idx = d.dict || D.lines.map((l, i) => [i, l[1].split(' ').length]).filter(x => x[1] >= 4 && x[1] <= 10).slice(0, 4).map(x => x[0]);
        w.append(sub('⌨️ Dictation – type what you hear'), X.dictation(n, D, idx));
      }
      return w;
    },
    read(d, n) {
      const w = h('div');
      const r = d.reading; if (!r) return w;
      w.append(sub('📖 ' + r.title));
      if (r.intro) w.append(h('p', { class: 'muted small' }, r.intro));
      const txt = h('div', { class: 'card soft reading' });
      r.text.split('\n\n').forEach(p => txt.append(h('p', { class: 'row', style: 'align-items:flex-start;flex-wrap:nowrap' }, C.hearBtn(p.replace(/<[^>]+>/g, '')), h('span', { html: p.replace(/\n/g, '<br>') }))));
      w.append(txt);
      if (r.glossary) w.append(h('div', { class: 'muted small' }, '📝 ' + r.glossary));
      w.append(sub('❓ Questions'));
      r.qs.forEach((q, i) => w.append(X.mcq(n + ':rq:' + i, q[0], q[1], q[2], q[3])));
      if (d.fact2) w.append(h('div', { class: 'fact', html: '<b>Wusstest du? </b>' + d.fact2 }));
      return w;
    },
    write(d, n) {
      const w = h('div');
      if (d.writing) w.append(sub('✍️ Writing'), X.writing(n + ':w', d.writing));
      if (d.speaking && d.speaking.length) {
        w.append(sub('🗣️ Speaking – answer out loud'), h('p', { class: 'muted small' }, 'Read the question, answer aloud in a full sentence, then compare with the example (🔊) and practise it with 🎤.'));
        d.speaking.forEach(([q, a]) => w.append(h('div', { class: 'ex sayhost' }, h('div', { class: 'q' }, q), h('details', null, h('summary', null, 'Example answer'), h('div', { class: 'row' }, C.hearBtn(a), C.sayBtn(a), h('span', null, a))))));
      }
      if (d.say && d.say.length) {
        w.append(sub('🎤 Say-it challenge'), h('p', { class: 'muted small' }, 'Press 🔊 to hear the sentence, then 🎤 and say it. 80 %+ earns XP.'));
        d.say.forEach(s => w.append(h('div', { class: 'ex row sayhost' }, C.hearBtn(s), C.sayBtn(s), h('span', null, s))));
      }
      return w;
    },
    quiz(d, n) {
      const items = (d.quiz || []).slice();
      const nouns = C.shuffle(d.words.filter(x => x.noun && x.art !== 'pl')).slice(0, 2);
      nouns.forEach(x => items.push(['Which article? ___ ' + x.w + ' (' + x.en + ')', ['der', 'die', 'das'], ['der', 'die', 'das'].indexOf(x.art), C.genderHint(x)]));
      const ws = C.shuffle(d.words).slice(0, 2);
      ws.forEach(x => { const others = C.shuffle(d.words.filter(y => y.en !== x.en)).slice(0, 2).map(y => y.en); items.push(['What does „' + C.full(x) + '“ mean?', [x.en].concat(others), 0, C.full(x) + ' = ' + x.en + (x.ex ? ' · ' + x.ex : '')]); });
      return h('div', null, h('p', { class: 'muted small' }, 'Answer without looking back. Every wrong answer comes with an explanation at the end. Retake it until you get 90 %+!'), X.quiz(n, items));
    },
    mock(d, n) { return C.mockView(d, n); }
  };

  /* ---------- mock exam ---------- */
  C.mockView = (d, n) => {
    const M = d.mock; const w = h('div');
    w.append(h('div', { class: 'tip', html: M.intro }));
    const res = { lesen: [0, 0], hoeren: [0, 0], schreiben: [0, 0], sprechen: [0, 0] };
    const total = h('div', { class: 'ex' });
    const updTotal = () => {
      const got = res.lesen[0] + res.hoeren[0] + res.schreiben[0] + res.sprechen[0];
      const max = M.lesen.reduce((a, t) => a + t.qs.length, 0) + M.hoeren.reduce((a, t) => a + t.qs.length, 0) + M.schreiben.points.length * 2 + M.sprechen.length * 2;
      const pct = Math.round(100 * got / max);
      total.innerHTML = `<b>Score so far:</b> ${got} / ${max} points (${pct} %). <span class="muted">Pass mark: 60 %.</span>`;
      const prev = C.S.mock[n] || {};
      C.S.mock[n] = { pct: Math.max(prev.pct || 0, pct), last: pct, parts: JSON.parse(JSON.stringify(res)), date: C.todayISO() };
      C.save(); C.checkBadges();
    };
    const part = (title, mins, desc) => { w.append(sub(title + ' · ' + mins + ' min')); if (desc) w.append(h('p', { class: 'muted small' }, desc)); };
    part('Teil 1 – Lesen (Reading)', M.lesenMin || 20, 'Read the texts and answer. One point per correct answer.');
    M.lesen.forEach((t, ti) => {
      w.append(h('div', { class: 'card soft reading' }, h('b', null, t.title), h('div', { html: t.text })));
      t.qs.forEach((q, qi) => { res.lesen[1]++; w.append(X.mcq(n + ':ml:' + ti + ':' + qi, q[0], q[1], q[2], q[3], ok => { if (ok) res.lesen[0]++; updTotal(); })); });
    });
    part('Teil 2 – Hören (Listening)', M.hoerenMin || 20, 'Each text plays with the browser’s German voice. You may listen twice (like the real exam). Don’t read the transcript until you’ve answered!');
    M.hoeren.forEach((t, ti) => {
      let plays = 0;
      const btn = h('button', { class: 'btn primary', onclick: async () => { if (plays >= 2) { C.toast('Only 2 plays in the exam!'); return; } plays++; btn.textContent = '▶ Play (' + (2 - plays) + ' left)'; for (const [g, s] of t.lines) await C.TTS.speak(s, { gender: g, slow: false }); } }, '▶ Play (2 left)');
      w.append(h('div', { class: 'ex' }, h('b', null, 'Text ' + (ti + 1) + ': ' + t.title), h('div', { class: 'row', style: 'margin:6px 0' }, btn),
        h('details', null, h('summary', null, 'Transcript (after answering)'), h('div', null, t.lines.map(([g, s]) => h('p', null, s))))));
      t.qs.forEach((q, qi) => { res.hoeren[1]++; w.append(X.mcq(n + ':mh:' + ti + ':' + qi, q[0], q[1], q[2], q[3], ok => { if (ok) res.hoeren[0]++; updTotal(); })); });
    });
    part('Teil 3 – Schreiben (Writing)', M.schreibenMin || 20, 'Write your text, then mark yourself honestly with the checklist (or ask a parent/teacher to mark it). 2 points per content point.');
    w.append(X.writing(n + ':mock', { task: M.schreiben.task, model: M.schreiben.model, words: M.schreiben.words }));
    const sc = h('div', { class: 'ex' }, h('b', null, 'Marking: for each point choose 0 (missing), 1 (there, but with mistakes that make it hard to understand), 2 (clear).'));
    M.schreiben.points.forEach((p, i) => {
      const sel = h('select', { class: 'txt', style: 'max-width:120px' }, [0, 1, 2].map(v => h('option', { value: v }, v)));
      sel.onchange = () => { res.schreiben[0] = [...sc.querySelectorAll('select')].reduce((a, s) => a + (+s.value), 0); updTotal(); };
      sc.append(h('div', { class: 'row', style: 'margin:6px 0' }, sel, h('span', null, p)));
    });
    w.append(sc);
    part('Teil 4 – Sprechen (Speaking)', M.sprechenMin || 15, 'Answer aloud. Use 🎤 if your browser supports it, or ask someone to listen. Then give yourself 0–2 points per task.');
    M.sprechen.forEach(([task, model], i) => {
      const sel = h('select', { class: 'txt', style: 'max-width:120px' }, [0, 1, 2].map(v => h('option', { value: v }, v)));
      sel.onchange = () => { res.sprechen[0] = [...w.querySelectorAll('select.sp')].reduce((a, s) => a + (+s.value), 0); updTotal(); };
      sel.classList.add('sp');
      w.append(h('div', { class: 'ex sayhost' }, h('div', { class: 'q', html: (i + 1) + '. ' + task }), h('details', null, h('summary', null, 'Example answer'), h('div', { class: 'row' }, C.hearBtn(model), C.sayBtn(model), h('span', null, model))), h('div', { class: 'row', style: 'margin-top:6px' }, h('span', null, 'My points:'), sel)));
    });
    w.append(sub('📊 Result'), total);
    const prev = C.S.mock[n]; total.innerHTML = prev ? '<b>Best so far: ' + prev.pct + ' %</b>. Answer the questions above to update.' : 'Your score appears here as you answer.';
    return w;
  };

  /* ---------- practice hub ---------- */
  function practice(tab) {
    chrome('Practice');
    const m = main(); m.innerHTML = '';
    const maxDay = Math.max(1, C.maxSeen());
    const unlocked = C.wordsUpTo(maxDay).filter(w => C.S.cards[w.id]);
    const pool = unlocked.length ? unlocked : C.days[1].words;
    const due = X.dueCards();
    m.append(h('div', { class: 'card' }, h('h1', null, '🎮 Practice zone'), h('p', { class: 'muted' }, 'Everything here uses the words you have unlocked so far (' + pool.length + ' words from days 1–' + maxDay + '). Words unlock when you open a day.')));
    m.append(h('div', { class: 'card' }, h('h2', null, '🗂️ Spaced repetition – ' + due.length + ' cards due'), X.flashcards(due, { max: 40 })));
    m.append(h('div', { class: 'card' }, h('h2', null, '🎯 der-die-das Arena'), h('p', { class: 'muted small' }, 'Personal record: ' + C.S.stats.genderBest + ' in a row.'), X.genderGame(pool, { timed: true })));
    m.append(h('div', { class: 'card' }, h('h2', null, '🔗 Matching – mixed words'), X.matching('p:match', pool, 8)));
    const verbs = Object.values(C.days).filter(d => d.n <= maxDay).flatMap(d => d.conj || []);
    if (verbs.length) {
      const box = h('div');
      const pick = () => { box.innerHTML = ''; X.umlauts(X.lastInput); box.append(X.umlauts(X.lastInput), X.conj('p:conj:' + Math.random(), C.shuffle(verbs)[0]), h('button', { class: 'btn sm', onclick: pick }, '🎲 Another verb')); };
      pick();
      m.append(h('div', { class: 'card' }, h('h2', null, '✏️ Random verb drill'), box));
    }
    const all = h('div'); m.append(h('div', { class: 'card' }, h('h2', null, '🗂️ Practise all unlocked words (not only due ones)'), all));
    all.append(h('button', { class: 'btn', onclick: () => { all.innerHTML = ''; all.append(X.flashcards(pool, { max: 30 })); } }, 'Start 30 random cards'));
  }

  /* ---------- glossary ---------- */
  function words() {
    chrome('Words');
    const m = main(); m.innerHTML = '';
    const all = C.allWords();
    const q = h('input', { class: 'txt', placeholder: '🔍 Search German or English…', autocomplete: 'off' });
    const sel = h('select', { class: 'txt', style: 'max-width:180px' }, h('option', { value: '' }, 'All days'), Object.keys(C.days).map(n => h('option', { value: n }, 'Tag ' + n)));
    const list = h('div', { class: 'vlist' });
    const upd = () => {
      list.innerHTML = '';
      const s = C.norm(q.value); const dn = +sel.value;
      const res = all.filter(w => (!dn || w.day === dn) && (!s || C.norm(C.full(w) + ' ' + w.en + ' ' + w.pl).includes(s)));
      res.slice(0, 120).forEach(w => list.append(X.wordItem(w)));
      cnt.textContent = res.length + ' words' + (res.length > 120 ? ' (showing 120)' : '');
    };
    const cnt = h('div', { class: 'muted small' });
    q.oninput = upd; sel.onchange = upd;
    m.append(h('div', { class: 'card' }, h('h1', null, '📚 All words (' + all.length + ')'), h('div', { class: 'row' }, h('div', { style: 'flex:1;min-width:200px' }, q), sel), cnt), list);
    upd();
  }

  /* ---------- parents ---------- */
  function parent() {
    chrome('Parents');
    const m = main(); m.innerHTML = '';
    const days = Object.values(C.days).sort((a, b) => a.n - b.n);
    const mins = n => Math.round(C.S.minutes[n] || 0);
    const totalWords = C.allWords().length;
    m.append(h('div', { class: 'card' },
      h('h1', null, '👨‍👩‍👦 Parent view'),
      h('p', null, 'This 15-day plan (20 Dec 2026 – 3 Jan 2027, about 3 hours a day) takes a Grade 8 / MYP learner from a shaky A1 to a solid A1 by Day 8 and into A2 by Day 15. Each day has 7 timed blocks: warm-up & spaced review, vocabulary, grammar, listening & pronunciation, reading, writing & speaking, and a quiz. Day 8 includes an A1 mock test; Day 15 an A2-style mock exam (Lesen, Hören, Schreiben, Sprechen).'),
      h('p', { class: 'muted small' }, 'Progress is stored only in this browser (localStorage) – check on the device your child uses. ' + totalWords + ' words in total. Use Settings → Export to back up progress.'),
      h('div', { class: 'row noprint' }, h('button', { class: 'btn primary', onclick: () => { document.body.classList.add('printing'); window.print(); } }, '🖨️ Print one-page overview'))));
    const stats = h('div', { class: 'stats' },
      h('div', { class: 'stat' }, h('b', null, days.filter(d => C.dayDone(d.n)).length + '/15'), h('span', null, 'days completed')),
      h('div', { class: 'stat' }, h('b', null, Math.round(Object.values(C.S.minutes).reduce((a, b) => a + b, 0) / 6) / 10 + ' h'), h('span', null, 'timed study')),
      h('div', { class: 'stat' }, h('b', null, C.S.xp), h('span', null, 'XP')),
      h('div', { class: 'stat' }, h('b', null, C.S.stats.reviews), h('span', null, 'flashcard reviews')));
    m.append(h('div', { class: 'card noprint' }, h('h2', null, 'At a glance'), stats,
      h('p', null, 'A1 mock (Day 8): ', h('b', null, C.S.mock[8] ? C.S.mock[8].pct + ' %' : 'not taken yet'), ' · A2 mock (Day 15): ', h('b', null, C.S.mock[15] ? C.S.mock[15].pct + ' %' : 'not taken yet'), h('span', { class: 'muted small' }, ' (pass mark 60 %)'))));
    const rows = days.map(d => {
      const bl = C.blocksOf(d); const k = bl.filter(b => (C.S.blocks[d.n] || {})[b.id]).length; const q = C.S.quiz[d.n];
      return h('tr', null, h('td', null, h('b', null, d.n), ' ', C.fmtDate(d.n, true)), h('td', null, h('b', null, d.title), h('div', { class: 'small muted' }, d.theme)), h('td', { class: 'small' }, d.grammarFocus), h('td', null, d.words.length), h('td', null, k + '/' + bl.length + (mins(d.n) ? ' · ' + mins(d.n) + ' min' : '')), h('td', null, q ? q.best + '%' : '–'), h('td', { class: 'print-only' }, '☐'));
    });
    m.append(h('div', { class: 'card' }, h('h2', null, 'Day-by-day plan & results'), h('div', { class: 'print-only small' }, 'Deutsch in 15 Tagen – 20.12.2026 → 3.1.2027 · ≈3 h/day · Target: strong A1 by Day 8, A2 by Day 15 · ' + totalWords + ' words'),
      h('div', { class: 'tablewrap' }, h('table', null, h('tr', null, ['Day', 'Topic', 'Grammar', 'Words', 'Blocks', 'Quiz best', ''].map((t, i) => h('th', { class: i === 6 ? 'print-only' : '' }, t || '✓'))), rows))));
    m.append(h('div', { class: 'card' }, h('h2', null, '🎯 CEFR “can-do” targets'),
      h('p', { class: 'muted small' }, 'Ask your child to show you one can-do from each finished day – in German!'),
      days.map(d => h('details', { class: 'ex' }, h('summary', null, 'Tag ' + d.n + ' – ' + d.title), h('ul', null, d.cando.map(c => h('li', null, c)))))));
    m.append(h('div', { class: 'card noprint' }, h('h2', null, '🏅 Badges earned'), h('div', { class: 'badges' }, C.BADGES.filter(b => C.S.badges[b[0]]).map(([id, e, n]) => h('div', { class: 'badge got' }, h('span', { class: 'e' }, e), n + ' (' + C.S.badges[id] + ')'))), Object.keys(C.S.badges).length ? null : h('p', { class: 'muted' }, 'None yet.')));
  }

  /* ---------- settings ---------- */
  function settings() {
    chrome('Settings');
    const m = main(); m.innerHTML = '';
    C.TTS.load();
    const vs = h('select', { class: 'txt' }, h('option', { value: '' }, 'Automatic (best German voice)'), C.TTS.voices.map(v => h('option', { value: v.voiceURI, selected: v.voiceURI === C.S.settings.voice }, v.name + ' (' + v.lang + ')')));
    vs.onchange = () => { C.S.settings.voice = vs.value; C.save(); C.TTS.speak('Hallo! Ich bin deine deutsche Stimme.'); };
    const best = C.TTS.pick();
    m.append(h('div', { class: 'card' }, h('h1', null, '⚙️ Settings'),
      h('h2', null, '🔊 German voice'),
      C.TTS.supported ? (C.TTS.voices.length ? h('div', null, vs, h('p', { class: 'muted small' }, 'Found ' + C.TTS.voices.length + ' German voice(s). Automatic choice: ' + (best ? best.name : '–') + '. Voices called “Google”, “Natural”, “Online” or “Premium/Enhanced” usually sound best.')) : h('p', null, '⚠️ No German voice found. On Windows: Settings → Time & Language → Speech → Add voices → Deutsch. On iPhone/iPad: Settings → Accessibility → Spoken Content → Voices → German. On Android: install Google “Speech Services” and German voice data. Chrome on desktop includes “Google Deutsch”.')) : h('p', null, '⚠️ This browser has no speech output.'),
      h('div', { class: 'row' }, h('button', { class: 'btn', onclick: () => C.TTS.speak('Guten Tag! Wie geht es dir? Ich heiße Anna und ich wohne in München.') }, '▶ Test voice'),
        h('button', { class: 'btn', onclick: () => { C.S.settings.slow = !C.S.settings.slow; C.save(); slowBtnUpd(); settings(); } }, C.S.settings.slow ? '🐢 Slow speed is ON' : '🐇 Normal speed (tap for slow)')),
      h('h2', null, '🎤 Speech recognition (“Say it”)'),
      h('p', null, C.SR_OK ? '✅ Supported in this browser. The first time you press 🎤 the browser asks for microphone permission. (Recognition is processed by the browser’s speech service.)' : '❌ Not supported in this browser. Use Chrome or Edge on a computer, or Chrome on Android. Everything else in the course works without it.'),
      h('h2', null, '🎨 Appearance'),
      h('div', { class: 'row' }, ['light', 'dark', ''].map(t => h('button', { class: 'btn' + (C.S.settings.theme === t ? ' violet' : ''), onclick: () => { C.S.settings.theme = t; C.save(); applyTheme(); settings(); } }, t === 'light' ? '☀️ Light' : t === 'dark' ? '🌙 Dark' : '🖥️ Like my device'))),
      h('h2', null, '💾 Progress backup'),
      h('p', { class: 'muted small' }, 'Progress is saved in this browser only. Export it to move to another device.'),
      h('div', { class: 'row' },
        h('button', { class: 'btn', onclick: () => { const b = new Blob([JSON.stringify(C.S)], { type: 'application/json' }); const a = h('a', { href: URL.createObjectURL(b), download: 'deutsch15-progress.json' }); document.body.append(a); a.click(); a.remove(); } }, '⬇️ Export'),
        h('label', { class: 'btn' }, '⬆️ Import', h('input', { type: 'file', accept: '.json,application/json', style: 'display:none', onchange: e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { try { const s = JSON.parse(t); localStorage.setItem('deutsch15.v1', JSON.stringify(s)); C.S = C.load(); C.toast('Progress imported ✔'); route(); } catch (err) { C.toast('That file is not a valid backup.'); } }); } })),
        h('button', { class: 'btn bad', onclick: () => { if (confirm('Delete ALL progress (XP, badges, cards, scores)? This cannot be undone.')) { C.reset(); C.toast('Progress reset.'); route(); } } }, '🗑️ Reset progress')),
      h('h2', null, '📴 Offline'),
      h('p', { class: 'muted small' }, 'After the first visit the whole course (including audio) is stored for offline use. ' + ('serviceWorker' in navigator ? 'Offline cache: ' + (navigator.serviceWorker.controller ? '✅ active' : '⏳ setting up (reload once)') : 'Not available in this browser.'))));
  }

  /* ---------- router ---------- */
  function route() {
    X.stopAudio();
    const hs = location.hash || '#/';
    let mm;
    if ((mm = hs.match(/^#\/day\/(\d+)/))) dayPage(+mm[1]);
    else if (hs.startsWith('#/practice')) practice();
    else if (hs.startsWith('#/words')) words();
    else if (hs.startsWith('#/parent')) parent();
    else if (hs.startsWith('#/settings')) settings();
    else dashboard();
    window.scrollTo(0, 0);
  }
  C.route = route;
  window.addEventListener('hashchange', route);
  window.addEventListener('DOMContentLoaded', () => {
    applyTheme(); slowBtnUpd();
    document.getElementById('themeBtn').onclick = () => { const cur = document.documentElement.getAttribute('data-theme'); C.S.settings.theme = cur === 'dark' ? 'light' : 'dark'; C.save(); applyTheme(); };
    document.getElementById('slowBtn').onclick = () => { C.S.settings.slow = !C.S.settings.slow; C.save(); slowBtnUpd(); C.toast(C.S.settings.slow ? '🐢 Slow speech on' : '🐇 Normal speech speed'); };
    route();
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => { });
  });
})();
