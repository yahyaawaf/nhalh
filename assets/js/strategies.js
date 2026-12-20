/* أدوات استراتيجيات التعلم النشط (تعمل محليًا وتحفظ على الجهاز) */
(function () {
  'use strict'; var ST = window.ST = window.ST || {};
  var TABS = [['tps', 'فكّر، زاوج، شارك'], ['kwl', 'جدول KWL'], ['cmap', 'خريطة المفاهيم'], ['frayer', 'نموذج فراير'], ['solve', 'حل المشكلات'], ['play', 'التعلم باللعب'], ['pbl', 'التعلم بالمشروعات'], ['exit', 'بطاقة الخروج']];
  ST.STRAT_TABS = TABS;
  function store(slug, id) { var k = 'strat.' + slug + '.' + id; return { get: function () { return ST.store.get(k, {}); }, set: function (o) { ST.store.set(k, o); } }; }
  function area(id, label, st, key, ph, rows) {
    var ta = ST.el('textarea', { class: 'inp', id: id, dir: 'auto', placeholder: ph || '', rows: rows || 4, 'aria-label': label }); var d = st.get(); ta.value = d[key] || '';
    var t; ta.addEventListener('input', function () { clearTimeout(t); t = setTimeout(function () { var o = st.get(); o[key] = ta.value; st.set(o); }, 300); });
    return ST.el('div', { class: 'field' }, ST.el('label', { for: id, text: label }), ta);
  }
  function frame(s, id, title, desc, body, extra) {
    var key = s.slug + ':' + id, box = ST.el('div', { class: 'glass card print-area-keep' });
    var badge = ST.el('span', { class: 'badge' }); var up = function () { var d = ST.progress.has(key); badge.className = 'badge ' + (d ? 'ok' : ''); badge.textContent = d ? 'مكتمل' : 'غير مكتمل'; };
    box.append(ST.el('div', { class: 'row between' }, ST.el('h3', { class: 'mt0', text: title }), badge), ST.el('p', { class: 'muted', text: desc }), body);
    var acts = ST.el('div', { class: 'row mt1 no-print' });
    var done = ST.el('button', { type: 'button', class: 'btn btn-primary btn-sm', onclick: function () { if (ST.progress.has(key)) { ST.progress.unmark(key); ST.toast('أُلغي تسجيل الإكمال.'); } else { ST.progress.mark(key); ST.toast('سُجّل إكمال النشاط على هذا الجهاز.', 'ok'); } up(); document.dispatchEvent(new CustomEvent('st:progress')); } }, 'سجّلي إكمال النشاط');
    acts.append(done, ST.el('button', { type: 'button', class: 'btn btn-sm', text: 'طباعة', onclick: function () { ST.printEl(box); } })); if (extra) acts.append(extra);
    box.appendChild(acts); up(); box.markUpdate = up; return box;
  }
  var T = {};
  T.tps = function (s) {
    var st = store(s.slug, 'tps'), c = s.concepts[0][0];
    var body = ST.el('div'); body.appendChild(ST.el('div', { class: 'notice', dir: 'auto', text: 'سؤال المناقشة: ما أهم ما تعلمتِه عن «' + s.lesson + '»؟ ثم اشرحي مفهوم «' + c + '» بمثال.' }));
    [['think', 'فكّري (دقيقة واحدة)', 60, 'اكتبي أفكارك الفردية…'], ['pair', 'زاوجي (دقيقتان)', 120, 'ملخّص ما اتفقتما عليه…'], ['share', 'شاركي (دقيقتان)', 120, 'ما الذي ستشاركينه مع الصف؟']].forEach(function (x) {
      var out = ST.el('span', { class: 'timer', 'aria-live': 'off', text: ST.fmtDur(x[2]) }), id;
      var go = ST.el('button', { type: 'button', class: 'btn btn-sm', text: 'ابدئي المؤقت', onclick: function () { clearInterval(id); var l = x[2]; out.textContent = ST.fmtDur(l); id = setInterval(function () { l--; out.textContent = ST.fmtDur(l); if (l <= 0) { clearInterval(id); ST.toast('انتهى وقت مرحلة «' + x[1].split(' ')[0] + '».'); } }, 1000); } });
      body.append(ST.el('div', { class: 'row between mt2' }, ST.el('b', { text: x[1] }), ST.el('div', { class: 'row' }, out, go)), area('tps-' + x[0], x[1], st, x[0], x[3], 3));
    });
    return frame(s, 'tps', 'فكّر، زاوج، شارك', 'استراتيجية تعاونية: تفكير فردي ثم حوار ثنائي ثم مشاركة مع الصف.', body);
  };
  T.kwl = function (s) {
    var st = store(s.slug, 'kwl'), g = ST.el('div', { class: 'kwl' });
    g.append(area('kwl-k', 'K — ماذا أعرف عن «' + s.lesson + '»؟', st, 'k', 'اكتبي ما تعرفينه…', 6), area('kwl-w', 'W — ماذا أريد أن أعرف؟', st, 'w', 'اكتبي أسئلتك…', 6), area('kwl-l', 'L — ماذا تعلّمت؟', st, 'l', 'اكتبي ما تعلمتِه بعد الدرس…', 6));
    return frame(s, 'kwl', 'جدول التعلم KWL', 'املئي العمودين الأولين قبل الدرس والثالث بعده.', g);
  };
  T.cmap = function (s) {
    var st = store(s.slug, 'cmap'), d = st.get(); if (!d.nodes) d.nodes = s.concepts.map(function (c) { return c[0]; }); if (!d.center) d.center = s.lesson;
    var body = ST.el('div'), svgHost = ST.el('div'), list = ST.el('div', { class: 'row mt1' });
    var cin = ST.el('input', { class: 'inp', id: 'cm-center', dir: 'auto', value: d.center, 'aria-label': 'المفهوم المركزي', maxlength: 40 });
    var nin = ST.el('input', { class: 'inp', id: 'cm-node', dir: 'auto', placeholder: 'أضيفي فرعًا (مفهومًا أو مثالًا)', 'aria-label': 'فرع جديد', maxlength: 30 });
    var add = ST.el('button', { type: 'button', class: 'btn btn-sm btn-gold', text: 'إضافة فرع' });
    function draw() {
      var ns = 'http://www.w3.org/2000/svg', W = 560, H = 360, cx = W / 2, cy = H / 2, n = d.nodes.length;
      var svg = document.createElementNS(ns, 'svg'); svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.setAttribute('class', 'cmap-svg'); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', 'خريطة مفاهيم: ' + d.center + ' وفروعها ' + d.nodes.join('، '));
      d.nodes.forEach(function (t, i) { var a = 2 * Math.PI * i / Math.max(n, 1) - Math.PI / 2, x = cx + 205 * Math.cos(a), y = cy + 125 * Math.sin(a);
        var l = document.createElementNS(ns, 'line'); l.setAttribute('x1', cx); l.setAttribute('y1', cy); l.setAttribute('x2', x); l.setAttribute('y2', y); l.setAttribute('stroke', '#D4AF37'); l.setAttribute('stroke-width', 2.5); svg.appendChild(l);
        var r = document.createElementNS(ns, 'rect'); r.setAttribute('x', x - 62); r.setAttribute('y', y - 20); r.setAttribute('width', 124); r.setAttribute('height', 40); r.setAttribute('rx', 14); r.setAttribute('fill', '#126B60'); r.setAttribute('fill-opacity', .85); svg.appendChild(r);
        var tx = document.createElementNS(ns, 'text'); tx.setAttribute('x', x); tx.setAttribute('y', y + 5); tx.setAttribute('style', 'fill:#fff;font-size:13px'); tx.textContent = t.length > 17 ? t.slice(0, 16) + '…' : t; svg.appendChild(tx); });
      var c = document.createElementNS(ns, 'ellipse'); c.setAttribute('cx', cx); c.setAttribute('cy', cy); c.setAttribute('rx', 80); c.setAttribute('ry', 38); c.setAttribute('fill', '#D4AF37'); svg.appendChild(c);
      var ct = document.createElementNS(ns, 'text'); ct.setAttribute('x', cx); ct.setAttribute('y', cy + 5); ct.setAttribute('style', 'fill:#241a00;font-size:15px'); ct.textContent = d.center.length > 20 ? d.center.slice(0, 19) + '…' : d.center; svg.appendChild(ct);
      svgHost.replaceChildren(svg); list.replaceChildren();
      d.nodes.forEach(function (t, i) { list.appendChild(ST.el('button', { type: 'button', class: 'chip', 'aria-label': 'حذف الفرع ' + t, onclick: function () { d.nodes.splice(i, 1); st.set(d); draw(); } }, t + ' ✕')); });
    }
    cin.addEventListener('input', function () { d.center = cin.value || s.lesson; st.set(d); draw(); });
    add.addEventListener('click', function () { var v = nin.value.trim(); if (!v) { ST.toast('اكتبي اسم الفرع أولًا.'); return; } if (d.nodes.length >= 8) { ST.toast('الحد الأقصى ٨ فروع.'); return; } d.nodes.push(v); nin.value = ''; st.set(d); draw(); });
    nin.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); add.click(); } });
    body.append(ST.el('div', { class: 'field' }, ST.el('label', { for: 'cm-center', text: 'المفهوم المركزي' }), cin), ST.el('div', { class: 'row' }, ST.el('div', { class: 'field', style: 'flex:1;min-width:200px;margin:0' }, nin), add), svgHost, ST.el('p', { class: 'muted mt1', text: 'اضغطي على الفرع لحذفه:' }), list);
    draw(); return frame(s, 'cmap', 'خريطة المفاهيم', 'اربطي المفهوم الرئيس بفروعه من مفاهيم وأمثلة.', body);
  };
  T.frayer = function (s) {
    var st = store(s.slug, 'frayer'), d = st.get(), body = ST.el('div'); var cur = d.term || s.concepts[0][0];
    var sel = ST.el('select', { class: 'inp', id: 'fr-term', 'aria-label': 'اختاري المصطلح' }); s.concepts.forEach(function (c) { sel.appendChild(ST.el('option', { value: c[0], text: c[0] })); }); sel.value = cur;
    var holder = ST.el('div', { class: 'frayer' });
    function draw() { var t = sel.value, st2 = store(s.slug, 'frayer.' + t); holder.replaceChildren(ST.el('div', { class: 'glass card flat mid' }, ST.el('b', { class: 'gold', text: 'المصطلح: ' + t, dir: 'auto' }), ST.el('p', { class: 'muted mb0', dir: 'auto', text: (s.concepts.filter(function (c) { return c[0] === t; })[0] || ['', ''])[1] })));
      holder.append(area('fr-d', 'التعريف بكلماتي', st2, 'd', '', 3), area('fr-c', 'الخصائص', st2, 'c', '', 3), area('fr-e', 'أمثلة', st2, 'e', '', 3), area('fr-n', 'ليست أمثلة', st2, 'n', '', 3)); }
    sel.addEventListener('change', function () { var o = st.get(); o.term = sel.value; st.set(o); draw(); });
    body.append(ST.el('div', { class: 'field', style: 'max-width:380px' }, ST.el('label', { for: 'fr-term', text: 'المصطلح' }), sel), holder); draw();
    return frame(s, 'frayer', 'نموذج فراير', 'عرّفي المصطلح، وحدّدي خصائصه، وأعطي أمثلة وما ليس مثالًا.', body);
  };
  T.solve = function (s) {
    var st = store(s.slug, 'solve'), body = ST.el('div'); body.appendChild(ST.el('div', { class: 'notice', dir: 'auto', text: 'المسألة: ' + s.activity.q }));
    [['u', '١. افهمي المسألة: ما المعطى؟ وما المطلوب؟'], ['p', '٢. خطّطي: ما الخطوات أو القاعدة التي ستستخدمينها؟'], ['d', '٣. نفّذي: اكتبي الحل بالتفصيل.'], ['r', '٤. راجعي: هل الجواب منطقي؟ كيف تتحققين؟']].forEach(function (x) { body.appendChild(area('sv-' + x[0], x[1], st, x[0], '', 3)); });
    return frame(s, 'solve', 'حل المشكلات', 'أربع خطوات: افهمي، خطّطي، نفّذي، راجعي.', body);
  };
  T.play = function (s) {
    var body = ST.el('div'); var key = s.slug + ':play';
    body.append(ST.el('p', { text: 'العبي لعبة واحدة على الأقل في هذا التخصص ليُسجَّل إكمال النشاط تلقائيًا.' }), ST.el('p', null, ST.el('span', { class: 'badge ' + (ST.progress.has(key) ? 'ok' : ''), text: ST.progress.has(key) ? 'لُعبت لعبة بالفعل' : 'لم تُلعب لعبة بعد' })), ST.el('a', { class: 'btn btn-gold', href: ST.url('sites/' + s.slug + '/games.html'), text: 'اذهبي إلى ألعاب التخصص' }));
    return frame(s, 'play', 'التعلم باللعب', 'ألعاب حقيقية مرتبطة بمفاهيم الدرس.', body);
  };
  T.pbl = function (s) {
    var st = store(s.slug, 'pbl'), d = st.get(), t = s.task, body = ST.el('div'), key = s.slug + ':pbl'; if (!d.steps) d.steps = []; if (!d.crit) d.crit = [];
    body.append(ST.el('h4', { class: 'mt0', dir: 'auto', text: t.t }), ST.el('p', { dir: 'auto', text: t.d }));
    var bar = ST.el('span'), bw = ST.el('div', { class: 'bar', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-label': 'تقدم المشروع' }, bar);
    var tot = t.steps.length + t.crit.length;
    function upd() { var n = d.steps.filter(Boolean).length + d.crit.filter(Boolean).length, pct = Math.round(100 * n / tot); bar.style.width = pct + '%'; bw.setAttribute('aria-valuenow', pct); if (n === tot) { ST.progress.mark(key); } else if (ST.progress.has(key) && n < tot) { ST.progress.unmark(key); } }
    var mk = function (arr, name, title) { var ul = ST.el('ul', { class: 'tasklist' }); arr.forEach(function (txt, i) { var cb = ST.el('input', { type: 'checkbox', id: name + i }); cb.checked = !!d[name][i]; cb.addEventListener('change', function () { d[name][i] = cb.checked; st.set(d); upd(); if (card && card.markUpdate) card.markUpdate(); }); ul.appendChild(ST.el('li', null, ST.el('label', { class: 'check', for: name + i }, cb, ST.el('span', { dir: 'auto', text: txt })))); }); body.append(ST.el('h4', { class: 'mt2', text: title }), ul); };
    mk(t.steps, 'steps', 'خطوات التنفيذ'); mk(t.crit, 'crit', 'معايير الجودة (قائمة تقييم ذاتي)'); body.append(ST.el('p', { class: 'muted mt1', text: 'عند إنجاز كل الخطوات والمعايير يُسجَّل النشاط مكتملًا تلقائيًا.' }), bw);
    var card = frame(s, 'pbl', 'التعلم القائم على المشروعات: ' + t.t, 'مهمة أدائية بمعايير واضحة.', body); upd(); return card;
  };
  T.exit = function (s) {
    var st = store(s.slug, 'exit'), body = ST.el('div'); s.exit.forEach(function (p, i) { body.appendChild(area('ex' + i, p, st, 'p' + i, '', 2)); });
    var sel = ST.el('select', { class: 'inp', id: 'ex-self', 'aria-label': 'تقييمي الذاتي' }, ST.el('option', { value: '', text: '— اختاري —' })); ['فهمت الدرس بوضوح', 'فهمت أغلب الدرس وأحتاج مراجعة بسيطة', 'أحتاج إلى مساعدة'].forEach(function (x) { sel.appendChild(ST.el('option', { value: x, text: x })); }); sel.value = st.get().self || '';
    sel.addEventListener('change', function () { var o = st.get(); o.self = sel.value; st.set(o); });
    body.appendChild(ST.el('div', { class: 'field' }, ST.el('label', { for: 'ex-self', text: 'تقييمي الذاتي لفهم الدرس' }), sel));
    return frame(s, 'exit', 'بطاقة الخروج', 'ثلاثة أسئلة قصيرة في نهاية الحصة.', body);
  };
  ST.strat = {
    mount: function (root, slug, onlyIds) {
      var s = ST.subject(slug); root.replaceChildren(); var tabs = ST.el('div', { class: 'tabs', role: 'tablist', 'aria-label': 'الاستراتيجيات' }), pane = ST.el('div', { role: 'tabpanel' });
      var list = TABS.filter(function (t) { return !onlyIds || onlyIds.indexOf(t[0]) > -1; }), btns = [];
      function sel(id) { btns.forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-id') === id ? 'true' : 'false'); b.tabIndex = b.getAttribute('data-id') === id ? 0 : -1; }); pane.replaceChildren(T[id](s)); }
      list.forEach(function (t, i) { var b = ST.el('button', { type: 'button', role: 'tab', 'data-id': t[0], text: t[1], id: 'tab-' + t[0] }); b.addEventListener('click', function () { sel(t[0]); }); b.addEventListener('keydown', function (e) { var d = e.key === 'ArrowLeft' ? 1 : e.key === 'ArrowRight' ? -1 : 0; if (d) { var n = btns[(i + d + btns.length) % btns.length]; n.focus(); n.click(); } }); btns.push(b); tabs.appendChild(b); });
      root.append(tabs, pane); sel(list[0][0]);
    }
  };
  document.addEventListener('st:ready', function () {
    var r = ST.$('#strat-root'); if (!r) return; var fixed = r.getAttribute('data-subject');
    if (fixed) { ST.strat.mount(r, fixed); return; }
    var qs = new URLSearchParams(location.search), slug = qs.get('s') && ST.subject(qs.get('s')) ? qs.get('s') : ST.store.get('act.sub', ST.subjects[0].slug); var host = ST.el('div');
    var sel = ST.el('select', { id: 'a-sub', class: 'inp', 'aria-label': 'اختيار التخصص' }); ST.subjects.forEach(function (s) { sel.appendChild(ST.el('option', { value: s.slug, text: s.name + ' — ' + s.lesson })); }); sel.value = slug;
    sel.addEventListener('change', function () { ST.store.set('act.sub', sel.value); ST.strat.mount(host, sel.value); });
    r.append(ST.el('div', { class: 'field', style: 'max-width:460px' }, ST.el('label', { for: 'a-sub', text: 'اختاري التخصص' }), sel), host); ST.strat.mount(host, slug);
  });
})();
