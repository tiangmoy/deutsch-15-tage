/* Deutsch in 15 Tagen – exercise components */
(function () {
  'use strict';
  const C = window.COURSE, h = C.h;
  const X = C.X = {};

  /* award XP once per exercise id */
  X.award = (id, n, el) => { if (C.S.ex[id]) return; C.S.ex[id] = 1; C.S.stats.correct++; C.addXP(n, el); };

  X.umlauts = (getInput) => h('div', { class: 'umlauts' }, ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'].map(c => h('button', {
    type: 'button', onmousedown: e => e.preventDefault(), onclick: () => {
      const i = getInput(); if (!i) return; const s = i.selectionStart ?? i.value.length, e = i.selectionEnd ?? i.value.length;
      i.value = i.value.slice(0, s) + c + i.value.slice(e); i.focus(); i.setSelectionRange(s + 1, s + 1);
    }
  }, c)));
  let lastInput = null;
  document.addEventListener('focusin', e => { if (e.target.matches && e.target.matches('input.txt,textarea.txt')) lastInput = e.target; });
  X.lastInput = () => lastInput;

  /* ---------- multiple choice ---------- */
  X.mcq = (id, q, opts, correct, expl, onDone) => {
    const fb = h('div', { class: 'fb' });
    let answered = false;
    const box = h('div', { class: 'ex' });
    const btns = opts.map((o, i) => h('button', {
      class: 'opt', onclick: () => {
        if (answered) return; answered = true;
        btns.forEach((b, j) => { if (j === correct) b.classList.add('right'); });
        const ok = i === correct;
        if (!ok) btns[i].classList.add('wrong');
        fb.className = 'fb show ' + (ok ? 'ok' : 'no');
        fb.innerHTML = (ok ? '✅ <b>Richtig!</b> ' : '❌ <b>Not quite.</b> Correct: <b>' + C.esc(opts[correct]) + '</b>. ') + (expl ? C.esc(expl) : '');
        if (ok) X.award(id, 2, btns[i]);
        onDone && onDone(ok);
      }
    }, o));
    box.append(h('div', { class: 'q' }, q), h('div', { class: 'opts' }, btns), fb);
    return box;
  };

  /* ---------- fill in the blank ---------- */
  // item: [sentence with ___, answers "a/b", explanation, hint?]
  X.fill = (id, item) => {
    const [sent, ans, expl, hint] = item;
    const parts = sent.split('___');
    const inp = h('input', { class: 'txt inl', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-label': 'answer' });
    const fb = h('div', { class: 'fb' });
    const check = () => {
      const r = C.compare(inp.value, ans);
      inp.classList.toggle('right', r.ok); inp.classList.toggle('wrong', !r.ok);
      fb.className = 'fb show ' + (r.ok ? (r.note ? 'meh' : 'ok') : 'no');
      const full = parts[0] + (r.ok ? r.match : ans.split('/')[0]) + (parts[1] || '');
      fb.innerHTML = r.ok ? '✅ <b>Richtig!</b> ' + (r.note ? C.esc(r.note) + ' ' : '') + '<span class="muted">' + C.esc(expl || '') + '</span>'
        : '❌ Answer: <b>' + C.esc(ans.split('/').join(' / ')) + '</b>. ' + C.esc(expl || '');
      fb.appendChild(C.hearBtn(full.replace(/\s+/g, ' ')));
      if (r.ok) X.award(id, 2, inp);
    };
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
    return h('div', { class: 'ex' },
      h('div', { style: 'font-size:1.05rem;line-height:2.2' }, parts[0], inp, parts[1] || ''),
      hint ? h('div', { class: 'muted small' }, '💡 ' + hint) : null,
      h('div', { class: 'row', style: 'margin-top:6px' }, h('button', { class: 'btn sm violet', onclick: check }, 'Check')),
      fb);
  };
  X.fillSet = (day, items, key) => {
    const wrap = h('div');
    wrap.append(X.umlauts(X.lastInput));
    items.forEach((it, i) => wrap.append(X.fill(day + ':' + key + ':' + i, it)));
    return wrap;
  };

  /* ---------- conjugation drill ---------- */
  const PRON = ['ich', 'du', 'er/sie/es', 'wir', 'ihr', 'sie/Sie'];
  // v: [infinitive, english, "f1|f2|f3|f4|f5|f6", note]
  X.conj = (id, v) => {
    const [inf, en, forms, note] = v;
    const F = forms.split('|');
    const inputs = F.map(() => h('input', { class: 'txt', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false' }));
    const fb = h('div', { class: 'fb' });
    const rows = PRON.map((p, i) => F[i] === '-' ? null : h('tr', null, h('td', { style: 'width:34%' }, h('b', null, p)), h('td', null, inputs[i])));
    const check = () => {
      let wrong = [];
      F.forEach((f, i) => {
        if (f === '-') return;
        const r = C.compare(inputs[i].value, f);
        inputs[i].classList.toggle('right', r.ok); inputs[i].classList.toggle('wrong', !r.ok);
        if (!r.ok) wrong.push(PRON[i] + ' → <b>' + C.esc(f) + '</b>');
      });
      fb.className = 'fb show ' + (wrong.length ? 'no' : 'ok');
      fb.innerHTML = wrong.length ? '❌ Check these: ' + wrong.join(', ') + (note ? '<br>💡 ' + C.esc(note) : '') : '✅ <b>Perfekt!</b> All forms correct.' + (note ? ' <span class="muted">' + C.esc(note) + '</span>' : '');
      if (!wrong.length) X.award(id, 5, fb);
    };
    const show = () => { F.forEach((f, i) => { if (f !== '-') inputs[i].value = f; }); fb.className = 'fb show meh'; fb.innerHTML = 'Answers shown – read them aloud, then cover and try again tomorrow.'; };
    const hearAll = () => C.TTS.speak(F.map((f, i) => f === '-' ? '' : PRON[i].replace('er/sie/es', 'er').replace('sie/Sie', 'sie') + ' ' + f).filter(Boolean).join(', '), { slow: true });
    return h('div', { class: 'ex' },
      h('div', { class: 'row' }, h('h3', { style: 'margin:0' }, inf), h('span', { class: 'muted' }, '– ' + en), C.hearBtn(inf)),
      h('div', { class: 'tablewrap' }, h('table', { class: 'conj' }, rows)),
      h('div', { class: 'row' }, h('button', { class: 'btn sm violet', onclick: check }, 'Check'), h('button', { class: 'btn sm', onclick: show }, 'Show answers'), h('button', { class: 'btn sm', onclick: hearAll }, '🔊 Hear all')),
      fb);
  };

  /* ---------- sentence builder (drag or tap) ---------- */
  // item: ["Am Samstag|spiele|ich|Fußball.", "explanation", ["alt sentence", ...]]
  X.order = (id, item) => {
    const [src, expl, alts] = item;
    const m = src.match(/[.?!]$/); const punct = m ? m[0] : '';
    const toks = src.replace(/[.?!]$/, '').split('|').map(s => s.trim());
    const display = toks.map((t, i) => {
      if (i === 0) { if (t.startsWith('^')) return t.slice(1); return t.charAt(0).toLowerCase() + t.slice(1); }
      return t.replace(/^\^/, '');
    });
    const target = toks.map(t => t.replace(/^\^/, '')).join(' ') + punct;
    const ans = h('div', { class: 'sb-ans', 'aria-label': 'your sentence' });
    const pool = h('div', { class: 'sb-pool' });
    const fb = h('div', { class: 'fb' });
    let order = C.shuffle(display.map((t, i) => i));
    if (order.every((x, i) => x === i) && order.length > 1) order.reverse();
    const chips = display.map((t, i) => { const c = h('span', { class: 'chip', 'data-i': i }, t); attachDrag(c); return c; });
    order.forEach(i => pool.appendChild(chips[i]));
    function attachDrag(c) {
      let sx, sy, moved = false, ghost = null;
      c.addEventListener('pointerdown', e => {
        if (e.button !== 0) return;
        sx = e.clientX; sy = e.clientY; moved = false;
        c.setPointerCapture(e.pointerId);
      });
      c.addEventListener('pointermove', e => {
        if (sx == null) return;
        if (!moved && Math.hypot(e.clientX - sx, e.clientY - sy) > 8) {
          moved = true; ghost = c.cloneNode(true); ghost.classList.add('ghost'); document.body.appendChild(ghost); c.classList.add('drag');
        }
        if (moved) { ghost.style.left = (e.clientX - 30) + 'px'; ghost.style.top = (e.clientY - 22) + 'px'; }
      });
      const end = e => {
        if (sx == null) return; sx = null;
        if (!moved) { // tap
          (c.parentElement === pool ? ans : pool).appendChild(c); fb.className = 'fb'; return;
        }
        ghost && ghost.remove(); c.classList.remove('drag');
        const el = document.elementFromPoint(e.clientX, e.clientY);
        const zone = el && el.closest ? (el.closest('.sb-ans') === ans ? ans : el.closest('.sb-pool') === pool ? pool : null) : null;
        if (!zone) return;
        const over = el.closest('.chip');
        if (over && over !== c && over.parentElement === zone) {
          const r = over.getBoundingClientRect();
          zone.insertBefore(c, e.clientX > r.left + r.width / 2 ? over.nextSibling : over);
        } else zone.appendChild(c);
        fb.className = 'fb';
      };
      c.addEventListener('pointerup', end);
      c.addEventListener('pointercancel', () => { sx = null; ghost && ghost.remove(); c.classList.remove('drag'); });
    }
    const check = () => {
      const used = [...ans.children].map(c => +c.dataset.i);
      if (used.length < toks.length) { fb.className = 'fb show meh'; fb.textContent = 'Use all the words first (tap or drag them into the box).'; return; }
      const built = used.map(i => toks[i].replace(/^\^/, '')).join(' ');
      const okList = [target].concat(alts || []);
      const ok = okList.some(a => C.norm(a) === C.norm(built));
      fb.className = 'fb show ' + (ok ? 'ok' : 'no');
      fb.innerHTML = ok ? '✅ <b>Richtig!</b> ' + C.esc(expl || '') : '❌ Not yet. Correct: <b>' + C.esc(target) + '</b><br>' + C.esc(expl || '');
      fb.appendChild(C.hearBtn(target));
      if (ok) { X.award(id, 3, ans); [...ans.children].forEach(c => c.classList.add('vpos')); }
    };
    const reset = () => { order.forEach(i => pool.appendChild(chips[i])); fb.className = 'fb'; };
    return h('div', { class: 'ex' },
      h('div', { class: 'muted small' }, 'Tap or drag the words into the right order' + (punct ? ' (ends with “' + punct + '”)' : '') + '.'),
      ans, pool,
      h('div', { class: 'row' }, h('button', { class: 'btn sm violet', onclick: check }, 'Check'), h('button', { class: 'btn sm', onclick: reset }, '↺ Reset')),
      fb);
  };

  /* ---------- word list ---------- */
  X.wordItem = (w) => {
    const artCls = w.noun ? (w.art === 'pl' ? 'pl' : w.art) : 'x';
    const head = w.noun ? h('span', { class: 'w' }, h('span', { class: 'art-' + artCls }, w.art === 'pl' ? 'die' : w.art), ' ' + w.w) : h('span', { class: 'w' }, w.w);
    return h('div', { class: 'vitem sayhost bd-' + artCls },
      h('div', { class: 'btns' }, C.hearBtn(C.full(w)), C.sayBtn(C.full(w))),
      h('div', { style: 'flex:1;min-width:0' },
        h('div', null, head, ' ', h('span', { class: 'pl' }, w.noun ? '· ' + C.plural(w) : (w.pl ? '· ' + w.pl : ''))),
        h('div', null, h('b', null, w.en)),
        w.ex ? h('div', { class: 'ex', style: 'background:none;padding:2px 0;margin:2px 0' }, h('span', { class: 'ex' }, w.ex), ' ', C.hearBtn(w.ex), h('div', { class: 'exen' }, w.exEn)) : null));
  };

  /* ---------- flashcards with Leitner boxes ---------- */
  const INTERVAL = [0, 1, 2, 4, 7, 14]; // days per box
  const addDays = (iso, n) => { const d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
  X.unlockDay = (n) => {
    const d = C.days[n]; if (!d) return;
    const t = C.todayISO();
    d.words.forEach(w => { if (!C.S.cards[w.id]) C.S.cards[w.id] = { b: 1, due: t, d: n }; });
    C.save();
  };
  X.dueCards = (filterDay) => {
    const t = C.todayISO();
    const byId = {}; C.allWords().forEach(w => byId[w.id] = w);
    return Object.entries(C.S.cards).filter(([id, c]) => byId[id] && c.due <= t && (!filterDay || c.d === filterDay)).map(([id]) => byId[id]);
  };
  X.boxCounts = () => { const n = [0, 0, 0, 0, 0, 0]; Object.values(C.S.cards).forEach(c => n[c.b]++); return n; };
  X.flashcards = (words, opts = {}) => {
    const wrap = h('div');
    let queue = C.shuffle(words).slice(0, opts.max || 999), i = 0, dir = 'de', right = 0;
    const counts = h('div', { class: 'boxes' });
    const upd = () => { const n = X.boxCounts(); counts.innerHTML = n.slice(1).map((x, k) => `<span title="Box ${k + 1}">Box ${k + 1}: ${x}</span>`).join(''); };
    const stage = h('div');
    const dirSel = h('div', { class: 'row', style: 'justify-content:center;margin:6px 0' },
      h('button', { class: 'btn sm', onclick: () => { dir = dir === 'de' ? 'en' : 'de'; show(); } }, '⇄ Switch direction'));
    function show() {
      stage.innerHTML = '';
      if (!queue.length) { stage.append(h('p', { class: 'center muted' }, opts.empty || 'No cards due right now – great job! Come back tomorrow, or practise today’s words.')); return; }
      if (i >= queue.length) {
        stage.append(h('div', { class: 'center' }, h('div', { class: 'score' }, right + ' / ' + queue.length), h('p', null, 'Round finished! Cards you knew moved up a box (you’ll see them less often). Missed ones go back to Box 1.'),
          h('button', { class: 'btn violet', onclick: () => { queue = C.shuffle(queue); i = 0; right = 0; show(); } }, '↻ Practise again')));
        opts.onFinish && opts.onFinish(right, queue.length);
        return;
      }
      const w = queue[i];
      const artCls = w.noun ? (w.art === 'pl' ? 'pl' : w.art) : '';
      const de = h('div', { class: 'big' }, w.noun ? h('span', { class: 'art-' + artCls }, w.art === 'pl' ? 'die' : w.art) : '', w.noun ? ' ' + w.w : w.w);
      const front = dir === 'de' ? [de, h('div', { class: 'muted small' }, 'Tap to flip')] : [h('div', { class: 'big', style: 'font-size:1.6rem' }, w.en), h('div', { class: 'muted small' }, w.noun ? 'Say it in German – with der/die/das!' : 'Say it in German'), h('div', { class: 'muted small' }, 'Tap to flip')];
      const back = [dir === 'de' ? h('div', { class: 'big', style: 'font-size:1.5rem' }, w.en) : de,
      h('div', { class: 'muted' }, w.noun ? 'Plural: ' + C.plural(w) : w.pl),
      w.ex ? h('div', { style: 'margin-top:8px' }, w.ex) : null, w.exEn ? h('div', { class: 'muted small' }, w.exEn) : null];
      const card = h('div', { class: 'fc' }, h('div', { class: 'fc-in' }, h('div', { class: 'fc-f' }, front), h('div', { class: 'fc-b' }, back)));
      card.onclick = () => { card.classList.toggle('flip'); if (card.classList.contains('flip')) C.TTS.speak(C.full(w)); };
      const grade = ok => {
        const c = C.S.cards[w.id] || (C.S.cards[w.id] = { b: 1, due: C.todayISO(), d: w.day });
        c.b = ok ? Math.min(5, c.b + 1) : 1;
        c.due = addDays(C.todayISO(), ok ? INTERVAL[c.b] : 0);
        if (!ok) c.due = addDays(C.todayISO(), 1);
        C.S.stats.reviews++; if (ok) right++;
        C.addXP(ok ? 1 : 0); C.markActive(); C.save(); C.checkBadges(); upd();
        i++; show();
      };
      stage.append(h('div', { class: 'center muted small' }, 'Card ' + (i + 1) + ' of ' + queue.length),
        card,
        h('div', { class: 'row', style: 'justify-content:center' }, C.hearBtn(C.full(w)), w.ex ? C.hearBtn(w.ex) : null),
        h('div', { class: 'row', style: 'justify-content:center;margin-top:8px' },
          h('button', { class: 'btn bad', onclick: () => grade(false) }, '✗ Not yet'),
          h('button', { class: 'btn good', onclick: () => grade(true) }, '✓ I knew it')));
    }
    upd(); show();
    wrap.append(counts, dirSel, stage);
    return wrap;
  };

  /* ---------- der/die/das game ---------- */
  X.genderGame = (nouns, opts = {}) => {
    const pool = nouns.filter(w => w.noun && w.art !== 'pl');
    const wrap = h('div');
    if (!pool.length) { wrap.append(h('p', { class: 'muted' }, 'No nouns yet.')); return wrap; }
    let streak = 0, score = 0, total = 0, queue = C.shuffle(pool), qi = 0, timeLeft = 0, tmr = null;
    const info = h('div', { class: 'row' }, h('span', { class: 'pill' }, '🔥 Streak: ', h('b', { class: 'gs' }, '0')), h('span', { class: 'pill' }, '✔ ', h('b', { class: 'gc' }, '0')), h('span', { class: 'pill tl', style: 'display:none' }, '⏱ ', h('b', { class: 'gt' }, '60')));
    const word = h('div', { class: 'gg-word' });
    const fb = h('div', { class: 'fb' });
    const btns = h('div', { class: 'gg-btns' }, ['der', 'die', 'das'].map(a => h('button', { class: 'gg-' + a, onclick: () => answer(a) }, a)));
    const next = () => { if (qi >= queue.length) { queue = C.shuffle(pool); qi = 0; } const w = queue[qi]; word.innerHTML = ''; word.append(w.w, h('div', { class: 'muted', style: 'font-size:1rem;font-weight:500' }, w.en)); };
    function answer(a) {
      if (opts.timed && timeLeft <= 0) return;
      const w = queue[qi]; total++;
      const ok = a === w.art;
      if (ok) { streak++; score++; X.award('g:' + w.id, 1, word); } else streak = 0;
      if (streak > C.S.stats.genderBest) { C.S.stats.genderBest = streak; C.save(); C.checkBadges(); }
      wrap.querySelector('.gs').textContent = streak; wrap.querySelector('.gc').textContent = score + '/' + total;
      fb.className = 'fb show ' + (ok ? 'ok' : 'no');
      fb.innerHTML = (ok ? '✅ ' : '❌ ') + '<b class="art-' + w.art + '">' + w.art + '</b> ' + C.esc(w.w) + ' · plural: ' + C.esc(C.plural(w)) + '<br><span class="small">' + C.esc(C.genderHint(w)) + '</span>';
      C.TTS.speak(w.art + ' ' + w.w);
      qi++; next();
    }
    const startTimed = () => {
      streak = score = total = 0; timeLeft = 60; wrap.querySelector('.tl').style.display = ''; queue = C.shuffle(pool); qi = 0; next();
      clearInterval(tmr); tmr = setInterval(() => {
        timeLeft--; const g = wrap.querySelector('.gt'); if (g) g.textContent = timeLeft;
        if (!document.body.contains(wrap)) clearInterval(tmr);
        if (timeLeft <= 0) { clearInterval(tmr); fb.className = 'fb show ok'; fb.innerHTML = '⏱ Time! You got <b>' + score + '</b> right out of ' + total + '. Beat your record!'; C.addXP(score, word); }
      }, 1000);
    };
    next();
    wrap.append(info, word, btns, fb);
    if (opts.timed) wrap.append(h('div', { class: 'row', style: 'margin-top:8px' }, h('button', { class: 'btn primary', onclick: startTimed }, '⏱ 60-second challenge')));
    return wrap;
  };

  /* ---------- matching ---------- */
  X.matching = (id, words, n = 6) => {
    const wrap = h('div');
    const round = () => {
      wrap.innerHTML = '';
      const set = C.shuffle(words).slice(0, n);
      let sel = null, left = set.length, errors = 0;
      const L = C.shuffle(set).map(w => h('button', { 'data-id': w.id }, C.full(w)));
      const R = C.shuffle(set).map(w => h('button', { 'data-id': w.id }, w.en));
      const click = (b, side) => {
        if (!sel || sel.side === side) { if (sel) sel.b.classList.remove('sel'); sel = { b, side }; b.classList.add('sel'); if (side === 'L') C.TTS.speak(b.textContent); return; }
        if (sel.b.dataset.id === b.dataset.id) { sel.b.classList.add('gone'); b.classList.add('gone'); left--; if (!left) { done(); } }
        else { errors++; [sel.b, b].forEach(x => { x.classList.add('shake'); setTimeout(() => x.classList.remove('shake'), 400); }); }
        sel.b.classList.remove('sel'); sel = null;
      };
      L.forEach(b => b.onclick = () => click(b, 'L')); R.forEach(b => b.onclick = () => click(b, 'R'));
      const grid = h('div', { class: 'match' }); for (let i = 0; i < set.length; i++) grid.append(L[i], R[i]);
      const done = () => { wrap.append(h('div', { class: 'fb show ok' }, '🎉 All matched with ' + errors + ' mistake(s)! ', h('button', { class: 'btn sm', onclick: round }, 'New round'))); X.award(id + ':' + C.todayISO() + ':' + Math.random().toString(36).slice(2, 5), Math.max(2, 6 - errors), grid); };
      wrap.append(grid);
    };
    round();
    return wrap;
  };

  /* ---------- dialogue player ---------- */
  X.audioPath = (day, i) => 'audio/d' + String(day).padStart(2, '0') + '_' + String(i + 1).padStart(2, '0') + '.mp3';
  let currentAudio = null;
  X.stopAudio = () => { if (currentAudio) { currentAudio.pause(); currentAudio = null; } try { speechSynthesis.cancel(); } catch (e) { } };
  X.playLine = (day, i, line, gender) => new Promise(res => {
    X.stopAudio();
    if (!(window.AUDIO_DAYS && window.AUDIO_DAYS[day])) { C.TTS.speak(line, { gender }).then(res); return; }
    const a = new Audio(X.audioPath(day, i));
    a.playbackRate = C.S.settings.slow ? 0.8 : 1;
    currentAudio = a;
    let fell = false;
    const fallback = () => { if (fell) return; fell = true; C.TTS.speak(line, { gender }).then(res); };
    a.onended = () => res();
    a.onerror = fallback;
    a.play().catch(fallback);
  });
  X.dialogue = (day, D) => {
    const lines = D.lines;
    const box = h('div', { class: 'dl hide-en' });
    let stop = false;
    const rows = lines.map((l, i) => {
      const [code, de, en] = l; const [name, g] = D.cast[code];
      return h('div', { class: 'dline sayhost' },
        h('button', { class: 'hear', title: 'Play line', onclick: () => X.playLine(day, i, de, g) }, '▶'),
        h('div', { style: 'flex:1' }, h('div', null, h('span', { class: 'sp sp-' + g }, name + ': '), h('span', { class: 'de' }, de)), h('div', { class: 'en' }, en)),
        C.sayBtn(de));
    });
    rows.forEach(r => box.append(r));
    const playAll = async () => {
      stop = false;
      for (let i = 0; i < lines.length && !stop; i++) {
        rows.forEach(r => r.classList.remove('now')); rows[i].classList.add('now');
        await X.playLine(day, i, lines[i][1], D.cast[lines[i][0]][1]);
        await new Promise(r => setTimeout(r, 350));
      }
      rows.forEach(r => r.classList.remove('now'));
    };
    const tDe = h('button', { class: 'btn sm', onclick: () => { box.classList.toggle('hide-de'); tDe.textContent = box.classList.contains('hide-de') ? '👁 Show German text' : '🙈 Hide German text'; } }, '🙈 Hide German text');
    const tEn = h('button', { class: 'btn sm', onclick: () => { box.classList.toggle('hide-en'); tEn.textContent = box.classList.contains('hide-en') ? '🇬🇧 Show English' : '🇬🇧 Hide English'; } }, '🇬🇧 Show English');
    return h('div', null,
      h('div', { class: 'muted small' }, '📍 ' + D.place + ' · ' + (window.AUDIO_DAYS && window.AUDIO_DAYS[day] ? '🎙️ Recorded audio (two voices)' : '🔊 Read by your browser’s German voice')),
      h('div', { class: 'row', style: 'margin:8px 0' }, h('button', { class: 'btn primary', onclick: playAll }, '▶ Play dialogue'), h('button', { class: 'btn sm', onclick: () => { stop = true; X.stopAudio(); } }, '■ Stop'), tDe, tEn),
      h('div', { class: 'tip small' }, 'Step 1: hide the German text and listen twice. Step 2: answer the questions. Step 3: show the text, listen again and shadow each line (▶ then 🎤).'),
      box);
  };

  /* ---------- dictation ---------- */
  X.dictation = (day, D, idxs) => {
    const wrap = h('div');
    wrap.append(h('div', { class: 'muted small' }, 'Listen (as often as you like), then type exactly what you hear. Punctuation doesn’t matter; spelling and umlauts do.'), X.umlauts(X.lastInput));
    idxs.forEach((li, k) => {
      const [code, de] = D.lines[li]; const g = D.cast[code][1];
      const inp = h('input', { class: 'txt', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', placeholder: 'Type what you hear…' });
      const fb = h('div', { class: 'fb' });
      const check = () => {
        const r = C.compare(inp.value, de);
        const d = C.wordDiff(de, inp.value);
        fb.className = 'fb show ' + (r.ok ? (r.note ? 'meh' : 'ok') : 'no');
        fb.innerHTML = r.ok ? '✅ <b>Perfekt!</b> ' + C.esc(r.note || '') : '❌ ' + d.score + '% · Correct text: <b>' + C.esc(de) + '</b><br>' + d.words.map(w => `<span class="diffw ${w.ok ? 'w-ok' : 'w-miss'}">${C.esc(w.w)}</span>`).join(' ') + '<div class="small muted">Red words were missing or misspelled. Remember: all nouns start with a capital letter.</div>';
        if (r.ok) X.award(day + ':dict:' + li, 4, inp);
      };
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
      wrap.append(h('div', { class: 'ex' }, h('div', { class: 'row' }, h('b', null, 'Satz ' + (k + 1)),
        h('button', { class: 'btn sm', onclick: () => X.playLine(day, li, de, g) }, '▶ Play'),
        h('button', { class: 'btn sm', onclick: () => C.TTS.speak(de, { slow: true, gender: g }) }, '🐢 Slow (browser voice)')), inp,
        h('div', { class: 'row', style: 'margin-top:6px' }, h('button', { class: 'btn sm violet', onclick: check }, 'Check')), fb));
    });
    return wrap;
  };

  /* ---------- quiz ---------- */
  // items: [q, opts, correctIdx, expl]
  X.quiz = (day, items, opts = {}) => {
    const wrap = h('div');
    const start = () => {
      wrap.innerHTML = '';
      let idx = 0, score = 0; const wrongs = [];
      const qs = opts.noShuffle ? items : C.shuffle(items);
      const bar = h('div', { class: 'bar' }, h('i', { style: 'width:0%' }));
      const stage = h('div');
      const show = () => {
        bar.firstChild.style.width = (100 * idx / qs.length) + '%';
        stage.innerHTML = '';
        if (idx >= qs.length) {
          const pct = Math.round(100 * score / qs.length);
          const key = opts.key || day;
          const prev = C.S.quiz[key] || {};
          C.S.quiz[key] = { best: Math.max(prev.best || 0, pct), last: pct, date: C.todayISO(), tries: (prev.tries || 0) + 1 };
          C.save(); C.addXP(score * 2 + (pct === 100 ? 20 : 0), stage); C.checkBadges();
          stage.append(h('div', { class: 'score' }, pct + '%'), h('p', { class: 'center' }, score + ' / ' + qs.length + ' correct · ' + (pct >= 90 ? 'Hervorragend! 🌟' : pct >= 70 ? 'Gut gemacht! 👍' : pct >= 50 ? 'Nicht schlecht – review the red ones.' : 'Review today’s grammar and try again.')),
            wrongs.length ? h('div', null, h('h3', null, 'Learn from your mistakes'), wrongs.map(w => h('div', { class: 'fb show no' }, h('b', null, w[0]), h('br'), 'Correct: ', h('b', null, w[1][w[2]]), ' – ', w[3] || ''))) : h('p', { class: 'center' }, 'No mistakes! 💯'),
            h('div', { class: 'row', style: 'justify-content:center' }, h('button', { class: 'btn violet', onclick: start }, '↻ Retake quiz')));
          opts.onFinish && opts.onFinish(pct);
          return;
        }
        const q = qs[idx];
        const order = q[1].map((o, i) => i); const sh = opts.noShuffleOpts ? order : C.shuffle(order);
        const ex = X.mcq('q:' + day + ':' + C.norm(q[0]).slice(0, 40), (idx + 1) + '. ' + q[0], sh.map(i => q[1][i]), sh.indexOf(q[2]), q[3], ok => {
          if (ok) score++; else wrongs.push(q);
          stage.append(h('div', { class: 'row', style: 'margin-top:8px' }, h('button', { class: 'btn primary', onclick: () => { idx++; show(); } }, idx + 1 < qs.length ? 'Next →' : 'See result')));
        });
        stage.append(ex);
        if (q[4]) ex.insertBefore(h('div', { class: 'row' }, C.hearBtn(q[4]), h('span', { class: 'muted small' }, 'Listen first')), ex.firstChild);
      };
      wrap.append(bar, stage); show();
    };
    const prev = C.S.quiz[opts.key || day];
    wrap.append(h('div', { class: 'center' }, prev ? h('p', { class: 'muted' }, 'Best score: ' + prev.best + '% · last: ' + prev.last + '%') : null, h('button', { class: 'btn primary', onclick: start }, '🏁 Start the ' + (opts.label || 'quiz') + ' (' + items.length + ' questions)')));
    return wrap;
  };

  /* ---------- writing box ---------- */
  X.writing = (key, w) => {
    const ta = h('textarea', { class: 'txt', rows: 7, placeholder: 'Schreib hier… (write here)' });
    ta.value = C.S.writing[key] || '';
    const wc = h('div', { class: 'wc' });
    const upd = () => { const n = (ta.value.trim().match(/\S+/g) || []).length; wc.textContent = n + ' words' + (w.words ? ' (target: ' + w.words + ')' : ''); };
    ta.addEventListener('input', () => { C.S.writing[key] = ta.value; C.save(); upd(); });
    upd();
    const checks = (w.checklist || []).map((c, i) => h('label', { class: 'row', style: 'gap:10px;min-height:40px' }, h('input', { type: 'checkbox', style: 'width:22px;height:22px' }), c));
    return h('div', null,
      h('div', { class: 'tip', html: w.task }),
      X.umlauts(() => ta), ta, wc,
      checks.length ? h('div', { class: 'ex' }, h('b', null, 'Self-check before you finish:'), checks) : null,
      w.model ? h('details', { class: 'ex' }, h('summary', null, '👀 Show a model answer (after you wrote yours!)'), h('div', { class: 'reading', html: w.model.replace(/\n/g, '<br>') }), C.hearBtn(w.model.replace(/<[^>]+>/g, ' '))) : null);
  };
})();
