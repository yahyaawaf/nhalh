/* الألعاب التعليمية التفاعلية: ثماني ألعاب تعمل بالكامل داخل الصفحة */
(function () {
  'use strict'; var ST = window.ST = window.ST || {}; var Q = ST.Q;
  var GAMES = [
    ['wheel', 'عجلة الاختيار العشوائي', 'أدِيري العجلة لتحصلي على مفهوم للشرح أو سؤال سريع.', 'M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8'],
    ['memory', 'بطاقات الذاكرة', 'اقلبي البطاقات واعثري على كل مفهوم مع ما يناسبه.', 'M4 6h7v12H4zM13 6h7v12h-7z'],
    ['boxes', 'تحدي الصناديق', 'افتحي الصناديق، وكل صندوق يخبّئ سؤالًا.', 'M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8'],
    ['order', 'ترتيب الإجابات', 'رتّبي الخطوات بالترتيب الصحيح.', 'M8 6h12M8 12h12M8 18h12M3 6h.01M3 12h.01M3 18h.01'],
    ['match', 'لعبة المطابقة', 'اضغطي على عنصر ثم على ما يطابقه.', 'M4 7h6M14 7h6M4 17h6M14 17h6M10 7l4 10M10 17l4-10'],
    ['time', 'تحدي الوقت', 'أجيبي عن أكبر عدد من الأسئلة خلال ٦٠ ثانية.', 'M12 7v5l3 2M12 3a9 9 0 100 18 9 9 0 000-18'],
    ['pick', 'اختيار البطاقة الصحيحة', 'اختاري البطاقة الصحيحة؛ لديك ثلاث فرص.', 'M5 4h10a2 2 0 012 2v12a2 2 0 01-2 2H5zM9 9l2 2 4-4'],
    ['journey', 'رحلة التحديات التعليمية', 'اجتازي ست محطات من السهل إلى الصعب.', 'M5 19a2 2 0 100-4 2 2 0 000 4zM19 9a2 2 0 100-4 2 2 0 000 4zM7 17c4-2 2-6 6-6s2-4 4-4']
  ];
  var good = function (q) { return !ST.validateQuestion(q).length; };
  function pool(slug) { return ST.bank.bySubject(slug).filter(good); }
  function choices(slug) { return pool(slug).filter(function (q) { return Q.isChoice(q.type); }); }
  function pairsFor(slug) {
    var s = ST.subject(slug), P = [];
    pool(slug).filter(function (q) { return q.type === 'match'; }).forEach(function (q) { q.pairs.forEach(function (p) { P.push(p); }); });
    s.concepts.forEach(function (c) { if (c[1].length <= 64 && P.length < 8) P.push([c[0], c[1]]); });
    return P.slice(0, 6);
  }
  function record(slug, game, score, total) {
    var g = ST.store.get('games', {}); var k = slug + ':' + game; if (!g[k] || score > g[k].s) g[k] = { s: score, t: total, d: ST.fmtDate() }; ST.store.set('games', g);
    ST.progress.mark(slug + ':play');
  }
  function ask(host, q, done, opt) {
    host.replaceChildren(); var fin = false, ctl;
    var box = ST.el('div'); host.appendChild(box);
    var auto = Q.isChoice(q.type), btn = ST.el('button', { type: 'button', class: 'btn btn-gold mt1', text: 'تحقّقي', disabled: true });
    function after() { if (fin) return; fin = true; btn.hidden = true; var ok = Q.isCorrect(q, ctl.get()); var nx = ST.el('button', { type: 'button', class: 'btn btn-primary mt1', text: (opt && opt.next) || 'متابعة', onclick: function () { done(ok); } }); host.appendChild(nx); nx.focus(); }
    ctl = Q.render(box, q, { autoCheck: auto, onChange: function () { btn.disabled = !ctl.answered(); }, onCheck: after });
    if (!auto) { btn.addEventListener('click', function () { ctl.check(); after(); }); host.appendChild(btn); }
    ctl.focus(); return ctl;
  }
  function wheel(host, ctx) {
    var s = ST.subject(ctx.slug), n = 6, segs = [], cs = s.concepts;
    for (var i = 0; i < n; i++) segs.push(i % 2 === 0 ? { k: 'c', c: cs[(i / 2) % cs.length] } : { k: 'q' });
    var ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg'); svg.setAttribute('viewBox', '-110 -110 220 220'); svg.setAttribute('class', 'wheel'); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', 'عجلة اختيار عشوائي');
    var cols = ['#126B60', '#D4AF37', '#3aa0d8', '#c9573f', '#7A5AC8', '#2a9d8f'];
    segs.forEach(function (sg, i) {
      var a0 = (i * 60 - 90) * Math.PI / 180, a1 = ((i + 1) * 60 - 90) * Math.PI / 180, R = 104;
      var p = document.createElementNS(ns, 'path'); p.setAttribute('d', 'M0 0L' + R * Math.cos(a0) + ' ' + R * Math.sin(a0) + 'A' + R + ' ' + R + ' 0 0 1 ' + R * Math.cos(a1) + ' ' + R * Math.sin(a1) + 'z'); p.setAttribute('fill', cols[i]); p.setAttribute('stroke', '#fff'); p.setAttribute('stroke-width', 2); svg.appendChild(p);
      var t = document.createElementNS(ns, 'text'); var am = (i * 60 + 30 - 90); t.setAttribute('transform', 'rotate(' + (am + 90) + ') translate(0,-62)'); t.setAttribute('text-anchor', 'middle'); t.setAttribute('font-size', 12); t.setAttribute('font-weight', 700); t.setAttribute('fill', i % 2 === 0 && i === 2 ? '#241a00' : '#fff'); if (i === 2) t.setAttribute('fill', '#241a00'); var lbl = sg.k === 'q' ? 'سؤال' : (sg.c[0].length > 11 ? sg.c[0].slice(0, 10) + '…' : sg.c[0]); t.textContent = lbl; svg.appendChild(t);
    });
    var hub = document.createElementNS(ns, 'circle'); hub.setAttribute('r', 14); hub.setAttribute('fill', '#081426'); hub.setAttribute('stroke', '#D4AF37'); hub.setAttribute('stroke-width', 3); svg.appendChild(hub);
    var spins = 0, rot = 0, busy = false, out = ST.el('div', { class: 'glass card flat', 'aria-live': 'polite' }, 'اضغطي «أدِيري العجلة» للبدء.');
    var go = ST.el('button', { type: 'button', class: 'btn btn-gold btn-lg', text: 'أدِيري العجلة' });
    var hud = ST.el('div', { class: 'hud' }); var cnt = ST.el('span', { class: 'badge', text: 'الدورات: 0' }); hud.appendChild(cnt);
    go.addEventListener('click', function () {
      if (busy) return; busy = true; go.disabled = true; var i = Math.floor(Math.random() * n); rot = (Math.floor(rot / 360) + 6) * 360 - (i * 60 + 30);
      svg.style.transform = 'rotate(' + rot + 'deg)'; if (ST.reduced()) svg.style.transition = 'none'; else svg.style.transition = '';
      var fin = function () { spins++; cnt.textContent = 'الدورات: ' + spins; busy = false; go.disabled = false; show(segs[i]); if (spins >= 3) record(ctx.slug, 'wheel', spins, spins); };
      if (ST.reduced()) fin(); else setTimeout(fin, 4100);
    });
    function show(sg) {
      out.replaceChildren();
      if (sg.k === 'c') { var rv = ST.el('button', { type: 'button', class: 'btn', text: 'اكشفي التعريف' }); var df = ST.el('p', { class: 'mt1', hidden: true, text: sg.c[1], dir: 'auto' }); rv.addEventListener('click', function () { df.hidden = false; rv.hidden = true; }); out.append(ST.el('h3', { text: 'المفهوم: ' + sg.c[0], dir: 'auto' }), ST.el('p', { text: 'اشرحي هذا المفهوم بكلماتك أو لزميلتك، ثم تحقّقي من التعريف.' }), rv, df); }
      else { var qs = pool(ctx.slug).filter(function (q) { return Q.isChoice(q.type) || q.type === 'fill'; }); ask(out, ST.pick(qs), function () { out.replaceChildren(ST.el('p', { text: 'أدِيري العجلة مرة أخرى!' })); }, { next: 'تم' }); }
    }
    host.append(hud, ST.el('div', { class: 'wheelwrap' }, ST.el('div', { class: 'wheel-pt' }), svg, go), ST.el('div', { class: 'mt2' }, out));
  }
  function memory(host, ctx) {
    var P = pairsFor(ctx.slug), cards = [];
    P.forEach(function (p, i) { cards.push({ k: i, t: p[0] }); cards.push({ k: i, t: p[1] }); }); cards = ST.shuffle(cards);
    var open = [], moves = 0, found = 0, lock = false, t0 = Date.now();
    var hud = ST.el('div', { class: 'hud' }), mv = ST.el('span', { class: 'badge', text: 'المحاولات: 0' }), fd = ST.el('span', { class: 'badge', text: 'الأزواج: 0 / ' + P.length }); hud.append(mv, fd);
    var grid = ST.el('div', { class: 'memgrid' });
    cards.forEach(function (c, idx) {
      var b = ST.el('button', { type: 'button', 'aria-label': 'بطاقة ' + (idx + 1) + ' مقلوبة' }, ST.el('span', { class: 'f', 'aria-hidden': 'true', text: '؟' }), ST.el('span', { class: 'b', dir: 'auto', text: c.t })); var w = ST.el('div', { class: 'mem' }, b); c.w = w;
      b.addEventListener('click', function () {
        if (lock || w.classList.contains('open') || w.classList.contains('done')) return; w.classList.add('open'); b.setAttribute('aria-label', c.t); open.push(c);
        if (open.length === 2) { moves++; mv.textContent = 'المحاولات: ' + moves; lock = true; var a = open[0], z = open[1];
          if (a.k === z.k) { a.w.classList.add('done'); z.w.classList.add('done'); found++; fd.textContent = 'الأزواج: ' + found + ' / ' + P.length; open = []; lock = false; if (found === P.length) { var sc = Math.max(0, 100 - Math.max(0, moves - P.length) * 8); record(ctx.slug, 'memory', sc, 100); host.appendChild(ST.el('div', { class: 'fb ok mt2', role: 'status' }, 'أحسنتِ! أكملتِ اللعبة في ' + moves + ' محاولة وزمن ' + ST.fmtDur((Date.now() - t0) / 1000) + '.')); ST.confetti(); } }
          else setTimeout(function () { a.w.classList.remove('open'); z.w.classList.remove('open'); open = []; lock = false; }, ST.reduced() ? 400 : 900); }
      }); grid.appendChild(w);
    });
    host.append(hud, grid);
  }
  function boxes(host, ctx) {
    var qs = ST.shuffle(choices(ctx.slug).concat(pool(ctx.slug).filter(function (q) { return q.type === 'fill'; }))).slice(0, 6), score = 0, opened = 0;
    var hud = ST.el('div', { class: 'hud' }), sc = ST.el('span', { class: 'badge', text: 'النقاط: 0' }); hud.appendChild(sc);
    var grid = ST.el('div', { class: 'boxes' }), area = ST.el('div', { class: 'glass card flat mt2', 'aria-live': 'polite' });
    qs.forEach(function (q, i) {
      var b = ST.el('button', { type: 'button', class: 'gbox', 'aria-label': 'الصندوق ' + (i + 1), text: i + 1 });
      b.addEventListener('click', function () { grid.querySelectorAll('.gbox').forEach(function (x) { x.disabled = true; });
        ask(area, q, function (ok) { opened++; b.classList.add(ok ? 'won' : 'lost'); b.textContent = ok ? '★' : '✕'; if (ok) score += 10; sc.textContent = 'النقاط: ' + score; area.replaceChildren();
          grid.querySelectorAll('.gbox').forEach(function (x) { if (!x.classList.contains('won') && !x.classList.contains('lost')) x.disabled = false; else x.disabled = true; });
          if (opened === qs.length) { record(ctx.slug, 'boxes', score, qs.length * 10); area.appendChild(ST.el('div', { class: 'fb ok', role: 'status' }, 'انتهى التحدي! نقاطك ' + score + ' من ' + qs.length * 10 + '.')); if (score >= qs.length * 7) ST.confetti(); } }, { next: 'إغلاق الصندوق' }); });
      grid.appendChild(b);
    });
    host.append(hud, grid, area);
  }
  function orderGame(host, ctx) {
    var s = ST.subject(ctx.slug), rounds = pool(ctx.slug).filter(function (q) { return q.type === 'order'; }).slice(0, 2);
    rounds.push({ id: 'steps', subject: ctx.slug, type: 'order', diff: 'easy', concept: '', q: 'رتّبي خطوات المهمة الأدائية: ' + s.task.t, items: s.task.steps, explain: 'هذا هو الترتيب المنطقي لخطوات المهمة.' });
    var i = 0, score = 0, area = ST.el('div'); host.appendChild(area);
    (function next() { if (i >= rounds.length) { record(ctx.slug, 'order', score, rounds.length); area.replaceChildren(ST.el('div', { class: 'fb ok', role: 'status' }, 'أنهيتِ اللعبة: ' + score + ' من ' + rounds.length + ' ترتيب صحيح.')); if (score === rounds.length) ST.confetti(); return; }
      area.replaceChildren(); var h = ST.el('div', { class: 'hud' }, ST.el('span', { class: 'badge', text: 'الجولة ' + (i + 1) + ' / ' + rounds.length }), ST.el('span', { class: 'badge', text: 'الصحيح: ' + score })); var b = ST.el('div'); area.append(h, b);
      ask(b, rounds[i], function (ok) { if (ok) score++; i++; next(); }); })();
  }
  function matchGame(host, ctx) {
    var P = pairsFor(ctx.slug).slice(0, 5), L = P.map(function (p, i) { return { i: i, t: p[0] }; }), R = ST.shuffle(P.map(function (p, i) { return { i: i, t: p[1] }; })), selL = null, done = 0, err = 0;
    var hud = ST.el('div', { class: 'hud' }), st = ST.el('span', { class: 'badge', text: 'المطابقات: 0 / ' + P.length }), er = ST.el('span', { class: 'badge', text: 'الأخطاء: 0' }); hud.append(st, er);
    var g = ST.el('div', { class: 'mtgame' }), cl = ST.el('div', { class: 'grid' }), cr = ST.el('div', { class: 'grid' }); g.append(cl, cr);
    var mk = function (it, side) { var b = ST.el('button', { type: 'button', dir: 'auto', text: it.t, 'data-i': it.i, 'data-s': side }); b.addEventListener('click', function () {
      if (b.classList.contains('done')) return;
      if (side === 'l') { cl.querySelectorAll('button').forEach(function (x) { x.classList.remove('sel'); }); b.classList.add('sel'); selL = it.i; return; }
      if (selL == null) { ST.toast('اختاري عنصرًا من العمود الأول أولًا.'); return; }
      if (selL === it.i) { b.classList.add('done'); var lb = cl.querySelector('[data-i="' + selL + '"]'); lb.classList.remove('sel'); lb.classList.add('done'); done++; selL = null; st.textContent = 'المطابقات: ' + done + ' / ' + P.length; if (done === P.length) { var sc = Math.max(0, P.length - err); record(ctx.slug, 'match', sc, P.length); host.appendChild(ST.el('div', { class: 'fb ok mt2', role: 'status' }, 'أحسنتِ! أنهيتِ المطابقة بـ ' + err + ' أخطاء.')); if (!err) ST.confetti(); } }
      else { err++; er.textContent = 'الأخطاء: ' + err; b.classList.add('shake'); setTimeout(function () { b.classList.remove('shake'); }, 400); }
    }); return b; };
    L.forEach(function (x) { cl.appendChild(mk(x, 'l')); }); R.forEach(function (x) { cr.appendChild(mk(x, 'r')); });
    host.append(hud, ST.el('p', { class: 'muted', text: 'اضغطي على عنصر من العمود الأول ثم على ما يطابقه من العمود الثاني.' }), g);
  }
  function timeGame(host, ctx) {
    var qs = ST.shuffle(choices(ctx.slug)), i = 0, score = 0, tot = 0, left = 60, over = false, streak = 0;
    var hud = ST.el('div', { class: 'hud' }), tm = ST.el('span', { class: 'badge', role: 'timer', text: 'الوقت: 60' }), sc = ST.el('span', { class: 'badge', text: 'النقاط: 0' }), sk = ST.el('span', { class: 'badge', text: 'التتابع: 0' }); hud.append(tm, sc, sk);
    var area = ST.el('div'); host.append(hud, area);
    var id = setInterval(function () { if (!document.body.contains(host)) { clearInterval(id); return; } left--; tm.textContent = 'الوقت: ' + left; if (left <= 0) { clearInterval(id); end(); } }, 1000);
    function end() { over = true; record(ctx.slug, 'time', score, tot || 1); area.replaceChildren(ST.el('div', { class: 'fb ok', role: 'status' }, 'انتهى الوقت! أجبتِ إجابات صحيحة: ' + score + ' من ' + tot + ' محاولة.')); if (score >= 5) ST.confetti(); }
    (function next() { if (over) return; if (i >= qs.length) { qs = ST.shuffle(qs); i = 0; } var q = qs[i++], box = ST.el('div'); area.replaceChildren(box);
      var ctl = Q.render(box, q, { autoCheck: true, onCheck: function (c) { if (over) return; tot++; var ok = Q.isCorrect(q, c.get()); if (ok) { score++; streak++; if (streak >= 3) score++; } else streak = 0; sc.textContent = 'النقاط: ' + score; sk.textContent = 'التتابع: ' + streak; setTimeout(next, ST.reduced() ? 600 : 800); } }); })();
  }
  function pickGame(host, ctx) {
    var qs = ST.shuffle(choices(ctx.slug)).slice(0, 5), i = 0, lives = 3, score = 0;
    var area = ST.el('div'); host.appendChild(area);
    (function next() {
      if (lives <= 0 || i >= qs.length) { record(ctx.slug, 'pick', score, qs.length); area.replaceChildren(ST.el('div', { class: 'fb ' + (lives > 0 ? 'ok' : 'bad'), role: 'status' }, lives > 0 ? 'رائع! أنهيتِ كل الجولات بنتيجة ' + score + ' من ' + qs.length + '.' : 'انتهت الفرص. نتيجتك ' + score + ' من ' + qs.length + ' — حاولي مرة أخرى!')); if (lives > 0 && score === qs.length) ST.confetti(); return; }
      area.replaceChildren(); var h = ST.el('div', { class: 'hud' }, ST.el('span', { class: 'badge', text: 'الجولة ' + (i + 1) + ' / ' + qs.length }), ST.el('span', { class: 'badge', text: 'الفرص: ' + '♥'.repeat(lives) }), ST.el('span', { class: 'badge', text: 'النقاط: ' + score })); var b = ST.el('div', { class: 'bigcards' }); area.append(h, b);
      ask(b, qs[i], function (ok) { if (ok) score++; else lives--; i++; next(); });
    })();
  }
  function journey(host, ctx) {
    var qs = choices(ctx.slug).sort(function (a, b) { var o = { easy: 0, medium: 1, hard: 2 }; return o[a.diff] - o[b.diff]; }), N = 6, pick = [];
    for (var k = 0; k < N; k++) pick.push(qs[Math.floor(k * (qs.length - 1) / (N - 1))]);
    var key = 'journey.' + ctx.slug, prog = Math.min(N, ST.store.get(key, 0)), row = ST.el('div', { class: 'journey', role: 'list' }), area = ST.el('div', { class: 'glass card flat mt2', 'aria-live': 'polite' });
    function draw() { row.replaceChildren(); for (var k = 0; k < N; k++) (function (k) { var cls = 'stn ' + (k < prog ? 'done' : k === prog ? 'cur' : 'lock'); var b = ST.el('button', { type: 'button', class: cls, role: 'listitem', 'aria-label': 'المحطة ' + (k + 1) + (k < prog ? ' (أُنجزت)' : k === prog ? ' (الحالية)' : ' (مقفلة)'), text: k < prog ? '✓' : k + 1, disabled: k > prog }); b.style.border = ''; b.addEventListener('click', function () { if (k !== prog) return; ask(area, pick[k], function (ok) { if (ok) { prog++; ST.store.set(key, prog); area.replaceChildren(); draw(); if (prog >= N) { record(ctx.slug, 'journey', N, N); area.appendChild(ST.el('div', { class: 'fb ok', role: 'status' }, 'مبروك! أكملتِ رحلة التحديات كاملة.')); ST.confetti(); } else area.appendChild(ST.el('p', { text: 'أحسنتِ! المحطة التالية مفتوحة.' })); } else { area.replaceChildren(ST.el('p', { class: 'fb bad' }, 'لم تُجتَز المحطة. راجعي التفسير وحاولي مرة أخرى.'), ST.el('button', { type: 'button', class: 'btn mt1', text: 'إعادة المحاولة', onclick: function () { area.replaceChildren(); b.click(); } })); } }, { next: ' متابعة' }); }); row.appendChild(b); })(k); }
    var reset = ST.el('button', { type: 'button', class: 'btn btn-sm btn-ghost', text: 'إعادة الرحلة من البداية', onclick: function () { prog = 0; ST.store.del(key); area.replaceChildren(); draw(); } });
    host.append(ST.el('p', { class: 'muted', text: 'ست محطات من السهل إلى الصعب. يُحفظ تقدمك على هذا الجهاز.' }), row, area, ST.el('div', { class: 'mt1' }, reset)); draw();
  }
  var RUN = { wheel: wheel, memory: memory, boxes: boxes, order: orderGame, match: matchGame, time: timeGame, pick: pickGame, journey: journey };

  function mount(root) {
    var fixed = root.getAttribute('data-subject') || '', slug = fixed || ST.store.get('games.sub', '') || ST.subjects[0].slug;
    var qs = new URLSearchParams(location.search); if (!fixed && qs.get('s') && ST.subject(qs.get('s'))) slug = qs.get('s');
    var head = ST.el('div'), stage = ST.el('div', { class: 'glass stage', hidden: true }), list = ST.el('div', { class: 'gamegrid' });
    root.append(head, list, stage);
    if (!fixed) {
      var sel = ST.el('select', { id: 'g-sub', class: 'inp', 'aria-label': 'اختيار التخصص' }); ST.subjects.forEach(function (s) { sel.appendChild(ST.el('option', { value: s.slug, text: s.name + ' — ' + s.lesson })); }); sel.value = slug;
      sel.addEventListener('change', function () { slug = sel.value; ST.store.set('games.sub', slug); back(); });
      head.appendChild(ST.el('div', { class: 'field', style: 'max-width:460px' }, ST.el('label', { for: 'g-sub', text: 'اختاري التخصص' }), sel));
    }
    GAMES.forEach(function (g) {
      var best = function () { var b = ST.store.get('games', {})[slug + ':' + g[0]]; return b ? 'أفضل نتيجة: ' + b.s + ' / ' + b.t : 'لم تُلعب بعد'; };
      var b = ST.el('button', { type: 'button', class: 'gbtn', 'data-game': g[0] }, ST.el('span', { html: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + g[3] + '"/></svg>' }), ST.el('b', { text: g[1] }), ST.el('span', { text: g[2] }), ST.el('small', { class: 'muted best', text: best() }));
      b.addEventListener('click', function () { play(g); }); list.appendChild(b);
    });
    function refreshBest() { ST.$$('.gbtn', list).forEach(function (b) { var k = b.getAttribute('data-game'), x = ST.store.get('games', {})[slug + ':' + k]; ST.$('.best', b).textContent = x ? 'أفضل نتيجة: ' + x.s + ' / ' + x.t : 'لم تُلعب بعد'; }); }
    function back() { stage.hidden = true; list.hidden = false; stage.replaceChildren(); refreshBest(); }
    function play(g) {
      var s = ST.subject(slug); if (choices(slug).length < 3) { ST.toast('لا توجد أسئلة كافية لهذا التخصص في بنك الأسئلة الحالي.', 'bad'); return; }
      list.hidden = true; stage.hidden = false; stage.replaceChildren();
      stage.appendChild(ST.el('div', { class: 'row between' }, ST.el('h2', { class: 'mt0', text: g[1] + ' — ' + s.name }), ST.el('div', { class: 'row' }, ST.el('button', { type: 'button', class: 'btn btn-sm', text: 'إعادة اللعبة', onclick: function () { play(g); } }), ST.el('button', { type: 'button', class: 'btn btn-sm btn-ghost', text: 'قائمة الألعاب', onclick: back }))));
      var host = ST.el('div', { class: 'mt1' }); stage.appendChild(host); RUN[g[0]](host, { slug: slug });
      stage.scrollIntoView({ behavior: ST.reduced() ? 'auto' : 'smooth', block: 'start' });
    }
    ST.gamesTest = { play: function (id, sl) { slug = sl || slug; play(GAMES.filter(function (g) { return g[0] === id; })[0]); } };
  }
  document.addEventListener('st:ready', function () { var r = ST.$('#games-root'); if (r) mount(r); });
})();
