/* لوحة البيانات، النتائج والتقارير، ولوحة تحكم المعلمة */
(function () {
  'use strict'; var ST = window.ST = window.ST || {};
  var MODE = { practice: 'تدريبي', final: 'نهائي', pre: 'قبلي' }, MODE_R = { 'تدريبي': 'practice', 'نهائي': 'final', 'قبلي': 'pre' };
  var COLS = ['المعرّف', 'التاريخ', 'الوقت', 'رمز التخصص', 'التخصص', 'عنوان الاختبار', 'النمط', 'الطالب', 'الصف', 'الشعبة', 'الدرجة الكلية', 'الدرجة المحققة', 'النسبة المئوية', 'الصحيحة', 'الخاطئة', 'بلا إجابة', 'المدة بالثواني', 'مستوى الإتقان', 'رقم المحاولة', 'مفاهيم المراجعة'];
  var DEMO_KEY = 'st.demo';
  var demoOn = function () { try { return window.sessionStorage.getItem(DEMO_KEY) === '1'; } catch (e) { return false; } };
  var setDemo = function (v) { try { window.sessionStorage.setItem(DEMO_KEY, v ? '1' : '0'); } catch (e) {} };
  var DEMO = null;
  function demoData() {
    if (DEMO) return DEMO; var seed = 7, rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }, out = [], names = ['طالبة تجريبية ١', 'طالبة تجريبية ٢', 'طالبة تجريبية ٣', 'طالبة تجريبية ٤', 'طالبة تجريبية ٥'], grades = ['الثالث الابتدائي', 'الأول المتوسط', 'الثاني الثانوي'];
    for (var i = 0; i < 36; i++) {
      var s = ST.subjects[Math.floor(rnd() * ST.subjects.length)], tot = [5, 10, 15][Math.floor(rnd() * 3)], sc = Math.min(tot, Math.max(0, Math.round(tot * (0.45 + rnd() * 0.55)))), pct = Math.round(100 * sc / tot), d = new Date(Date.now() - (36 - i) * 86400000 * 1.5), mode = ['practice', 'final', 'pre'][Math.floor(rnd() * 3)];
      out.push({ id: 'demo-' + i, ts: d.toISOString(), date: ST.fmtDate(d), time: '09:' + (10 + i % 40), subject: s.slug, subjectName: s.name, title: 'اختبار تجريبي: ' + s.lesson, mode: mode, learner: names[i % 5], grade: grades[i % 3], section: ['أ', 'ب'][i % 2], total: tot, score: sc, percent: pct, correct: sc, wrong: tot - sc, unanswered: 0, duration: 60 + Math.floor(rnd() * 400), mastery: ST.mastery(pct).label, attemptNo: 1 + Math.floor(i / 18), review: [s.concepts[0][0]], details: [], demo: true });
    }
    DEMO = out; return out;
  }
  function demoProgress() { var p = {}, seed = 3; ST.subjects.forEach(function (s, i) { var n = (i * 5 + 2) % 8; for (var k = 0; k < n; k++) p[s.slug + ':' + ST.ACTS[k]] = '2026-01-01'; }); return p; }
  function data() { return demoOn() ? demoData() : ST.attempts.list(); }
  function prog() { return demoOn() ? demoProgress() : ST.progress.all(); }
  function demoBar(host, rerender) {
    var bar = ST.el('div', { class: 'no-print mb0' }); host.insertBefore(bar, host.firstChild);
    function draw() { bar.replaceChildren(); var on = demoOn(); if (on) bar.appendChild(ST.el('div', { class: 'notice demo', role: 'status', text: 'وضع تجريبي: البيانات المعروضة أمثلة توضيحية وليست نتائج حقيقية، ولا تُحفظ ولا تختلط ببياناتك الفعلية.' })); bar.appendChild(ST.el('div', { class: 'row mt1 mb0' }, ST.el('button', { type: 'button', class: 'btn btn-sm ' + (on ? 'btn-gold' : ''), 'aria-pressed': on ? 'true' : 'false', text: on ? 'إيقاف الوضع التجريبي' : 'عرض بيانات تجريبية', onclick: function () { setDemo(!on); draw(); rerender(); } }))); }
    draw();
  }
  function kpis(host) {
    var at = data(), qn = ST.bank.all().length, avg = at.length ? Math.round(at.reduce(function (a, x) { return a + x.percent; }, 0) / at.length) : null, pr = prog(), done = 0; ST.subjects.forEach(function (s) { ST.ACTS.forEach(function (a) { if (pr[s.slug + ':' + a]) done++; }); });
    var tot = ST.subjects.length * ST.ACTS.length, items = [['إجمالي التخصصات', ST.subjects.length, '#D4AF37', ''], ['إجمالي الدروس', ST.subjects.length, '#126B60', 'درس لكل تخصص'], ['عدد الأنشطة', tot, '#3aa0d8', 'تسعة أنشطة لكل تخصص'], ['عدد الاختبارات', ST.subjects.length + 1, '#c9573f', 'اختبار لكل تخصص + اختبار شامل'], ['عدد الأسئلة', qn, '#7A5AC8', 'في بنك الأسئلة الحالي'], ['إجمالي المحاولات', at.length, '#2a9d8f', demoOn() ? 'تجريبية' : 'محفوظة على هذا الجهاز'], ['متوسط الدرجات', avg == null ? '—' : avg + '%', '#F4A261', avg == null ? 'لا توجد محاولات بعد' : ''], ['مستوى الإتقان', avg == null ? '—' : ST.mastery(avg).label, '#5fe0a8', 'بحسب المتوسط'], ['إكمال الأنشطة', Math.round(100 * done / tot) + '%', '#B9E2F5', done + ' من ' + tot + ' نشاطًا مسجّلًا']];
    host.replaceChildren(); items.forEach(function (k) { var c = ST.el('div', { class: 'glass kpi', style: '--kc:' + k[2] }, ST.el('span', { class: 'v', text: k[1] }), ST.el('span', { class: 'l', text: k[0] }), ST.el('span', { class: 's', text: k[3] })); host.appendChild(c); });
  }
  function charts(host) {
    var at = data(), pr = prog(); host.replaceChildren();
    var mk = function (t) { var d = ST.el('div'); host.appendChild(ST.el('div', { class: 'glass chartbox' }, ST.el('h3', { text: t }), d)); return d; };
    var empty = function (d) { d.appendChild(ST.el('div', { class: 'empty' }, ST.el('b', { text: 'لا توجد بيانات لعرضها' }), 'أكملي اختبارًا لتظهر الرسوم البيانية، أو فعّلي الوضع التجريبي للمعاينة.')); };
    var bySub = {}; at.forEach(function (a) { (bySub[a.subject] = bySub[a.subject] || []).push(a.percent); });
    var bd = mk('متوسط الدرجات حسب التخصص (أعمدة)'); var bars = Object.keys(bySub).map(function (k) { var s = ST.subject(k); return { l: s ? s.name : 'شامل', v: bySub[k].reduce(function (a, b) { return a + b; }, 0) / bySub[k].length, c: s ? s.accent : '#D4AF37' }; });
    if (bars.length) ST.charts.bar(bd, bars, 'متوسط الدرجات حسب التخصص'); else empty(bd);
    var ld = mk('تطور الدرجات عبر المحاولات (خطي)'); if (at.length) ST.charts.line(ld, at.slice().sort(function (a, b) { return a.ts < b.ts ? -1 : 1; }).slice(-20).map(function (a, i) { return { l: a.date.slice(5), v: a.percent }; }), 'تطور الدرجات'); else empty(ld);
    var dd = mk('توزيع مستويات الإتقان (حلقي)'); var cnt = { 'متقن': 0, 'متمكّن': 0, 'في طور التمكن': 0, 'يحتاج إلى دعم': 0 }; at.forEach(function (a) { cnt[ST.mastery(a.percent).label]++; });
    if (at.length) ST.charts.donut(dd, [{ l: 'متقن', v: cnt['متقن'], c: '#5fe0a8' }, { l: 'متمكّن', v: cnt['متمكّن'], c: '#3aa0d8' }, { l: 'في طور التمكن', v: cnt['في طور التمكن'], c: '#D4AF37' }, { l: 'يحتاج إلى دعم', v: cnt['يحتاج إلى دعم'], c: '#ff8a8a' }], 'توزيع مستويات الإتقان'); else empty(dd);
    var pd = mk('تقدّم إكمال الأنشطة لكل تخصص'); ST.charts.progress(pd, ST.subjects.map(function (s) { var n = 0; ST.ACTS.forEach(function (a) { if (pr[s.slug + ':' + a]) n++; }); return { l: s.name, v: n, max: ST.ACTS.length }; }), 'تقدم الأنشطة');
  }
  /* ---------- CSV ---------- */
  function safe(v) { v = v == null ? '' : String(v); if (/^[=+\-@\t\r]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; }
  ST.toCSV = function (rows) {
    var out = [COLS.map(safe).join(',')];
    rows.forEach(function (a) { out.push([a.id, a.date, a.time, a.subject, a.subjectName, a.title, MODE[a.mode] || a.mode, a.learner, a.grade, a.section, a.total, a.score, a.percent, a.correct, a.wrong, a.unanswered, a.duration, a.mastery, a.attemptNo, (a.review || []).join(' | ')].map(safe).join(',')); });
    return '\uFEFF' + out.join('\r\n');
  };
  ST.parseCSV = function (t) {
    t = t.replace(/^\uFEFF/, ''); var rows = [], row = [], f = '', q = false;
    for (var i = 0; i < t.length; i++) { var c = t[i];
      if (q) { if (c === '"') { if (t[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
      else if (c === '"') q = true; else if (c === ',') { row.push(f); f = ''; } else if (c === '\n') { row.push(f); rows.push(row); row = []; f = ''; } else if (c === '\r') { } else f += c; }
    if (f.length || row.length) { row.push(f); rows.push(row); } return rows.filter(function (r) { return r.some(function (x) { return x !== ''; }); });
  };
  ST.importCSV = function (text) {
    var rows = ST.parseCSV(text), res = { ok: [], errors: [], header: true };
    if (!rows.length) { res.header = false; res.errors.push('الملف فارغ'); return res; }
    var head = rows[0].map(function (h) { return h.trim(); }), idx = {}, miss = [];
    COLS.forEach(function (c) { var i = head.indexOf(c); if (i < 0) miss.push(c); else idx[c] = i; });
    if (miss.length) { res.header = false; res.errors.push('أعمدة ناقصة أو غير مطابقة: ' + miss.join('، ')); return res; }
    for (var r = 1; r < rows.length; r++) {
      var x = rows[r], g = function (c) { var v = (x[idx[c]] || '').trim(); return v.charAt(0) === "'" && /^'[=+\-@\t\r]/.test(v) ? v.slice(1) : v; }, er = [], ln = 'السطر ' + (r + 1) + ': ';
      if (x.length < COLS.length) er.push('عدد الأعمدة أقل من المطلوب');
      var tot = +g('الدرجة الكلية'), sc = +g('الدرجة المحققة'), sub = g('رمز التخصص');
      if (!/^\d{4}-\d{2}-\d{2}$/.test(g('التاريخ'))) er.push('تاريخ غير صالح (الصيغة YYYY-MM-DD)');
      if (sub !== 'all' && !ST.subject(sub)) er.push('رمز تخصص غير معروف: ' + sub);
      if (!(tot > 0) || tot !== Math.floor(tot)) er.push('الدرجة الكلية غير صالحة');
      if (isNaN(sc) || sc < 0 || sc > tot) er.push('الدرجة المحققة خارج المدى');
      var md = MODE_R[g('النمط')]; if (!md) er.push('نمط اختبار غير معروف');
      if (er.length) { res.errors.push(ln + er.join('، ')); continue; }
      var pct = Math.round(100 * sc / tot);
      res.ok.push({ id: g('المعرّف') || ST.uid(), ts: g('التاريخ') + 'T' + (g('الوقت') || '00:00') + ':00', date: g('التاريخ'), time: g('الوقت'), subject: sub, subjectName: sub === 'all' ? 'اختبار شامل' : ST.subject(sub).name, title: g('عنوان الاختبار') || 'اختبار', mode: md, learner: g('الطالب') || 'زائر', grade: g('الصف'), section: g('الشعبة'), total: tot, score: sc, percent: pct, correct: sc, wrong: Math.max(0, +g('الخاطئة') || 0), unanswered: Math.max(0, +g('بلا إجابة') || 0), duration: Math.max(0, +g('المدة بالثواني') || 0), mastery: ST.mastery(pct).label, attemptNo: +g('رقم المحاولة') || 1, review: g('مفاهيم المراجعة') ? g('مفاهيم المراجعة').split(' | ') : [], details: [], demo: false, imported: true });
    }
    return res;
  };
  function download(name, text, mime) { var b = new Blob([text], { type: mime + ';charset=utf-8' }), u = URL.createObjectURL(b), a = ST.el('a', { href: u, download: name }); document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 1500); }

  /* ---------- جدول النتائج ---------- */
  function results(host) {
    var S = { q: '', sub: '', grade: '', mode: '', from: '', to: '', k: 'ts', d: -1, p: 1 }, PER = 15;
    host.replaceChildren(); var bar = ST.el('div'), tools = ST.el('div', { class: 'glass card' }), tw = ST.el('div'), ctr = ST.el('div'); host.append(bar, tools, ST.el('div', { class: 'mt2 print-area-keep' }, ST.el('div', { class: 'print-only' }, ST.el('h2', { text: 'المعلمة الذكية | Smart Teacher — تقرير النتائج' }), ST.el('p', { text: 'إعداد المحتوى التدريبي: المدربة ' + ST.cfg.trainer + ' — تاريخ الطباعة: ' + ST.fmtDate() })), tw), ctr);
    function fl(label, node) { return ST.el('div', { class: 'field mb0' }, ST.el('label', { text: label }), node); }
    var iq = ST.el('input', { class: 'inp', type: 'search', placeholder: 'بحث بالاسم أو العنوان…', 'aria-label': 'بحث في النتائج' }), is = ST.el('select', { class: 'inp', 'aria-label': 'التخصص' }), ig = ST.el('select', { class: 'inp', 'aria-label': 'الصف' }), im = ST.el('select', { class: 'inp', 'aria-label': 'النمط' }), d1 = ST.el('input', { class: 'inp', type: 'date', 'aria-label': 'من تاريخ' }), d2 = ST.el('input', { class: 'inp', type: 'date', 'aria-label': 'إلى تاريخ' });
    is.appendChild(ST.el('option', { value: '', text: 'كل التخصصات' })); is.appendChild(ST.el('option', { value: 'all', text: 'اختبار شامل' })); ST.subjects.forEach(function (s) { is.appendChild(ST.el('option', { value: s.slug, text: s.name })); });
    ig.appendChild(ST.el('option', { value: '', text: 'كل الصفوف' })); ST.GRADES.forEach(function (g) { ig.appendChild(ST.el('option', { value: g, text: g })); });
    [['', 'كل الأنماط'], ['practice', 'تدريبي'], ['final', 'نهائي'], ['pre', 'قبلي']].forEach(function (m) { im.appendChild(ST.el('option', { value: m[0], text: m[1] })); });
    var fg = ST.el('div', { class: 'fgrid' }, fl('بحث', iq), fl('التخصص', is), fl('الصف', ig), fl('النمط', im), fl('من تاريخ', d1), fl('إلى تاريخ', d2)); tools.appendChild(fg);
    var csvIn = ST.el('input', { type: 'file', accept: '.csv,text/csv', class: 'sr-only', id: 'csv-in', 'aria-label': 'استيراد ملف CSV' });
    var act = ST.el('div', { class: 'row mt1 no-print' }, ST.el('button', { type: 'button', class: 'btn btn-sm', text: 'تصدير CSV (متوافق مع Excel)', onclick: function () { var l = filtered(); if (!l.length) { ST.toast('لا توجد نتائج للتصدير.', 'bad'); return; } download('smart-teacher-results-' + ST.fmtDate() + '.csv', ST.toCSV(l), 'text/csv'); } }), ST.el('label', { class: 'btn btn-sm', for: 'csv-in', tabindex: 0, role: 'button', text: 'استيراد CSV', onkeydown: function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); csvIn.click(); } } }), csvIn, ST.el('button', { type: 'button', class: 'btn btn-sm btn-gold', text: 'طباعة التقرير', onclick: function () { ST.printEl(ST.$('.print-area-keep', host)); } }), ST.el('button', { type: 'button', class: 'btn btn-sm btn-ghost', text: 'مسح عوامل التصفية', onclick: function () { iq.value = is.value = ig.value = im.value = d1.value = d2.value = ''; sync(); } }));
    tools.appendChild(act);
    csvIn.addEventListener('change', function () {
      var f = csvIn.files[0]; if (!f) return; if (demoOn()) { ST.toast('أوقفي الوضع التجريبي قبل الاستيراد.', 'bad'); csvIn.value = ''; return; }
      if (f.size > 5 * 1024 * 1024) { ST.toast('الملف كبير جدًا (الحد ٥ ميغابايت).', 'bad'); csvIn.value = ''; return; }
      var rd = new FileReader(); rd.onload = function () {
        var r = ST.importCSV(String(rd.result)), msg = ST.el('div');
        if (!r.header) { msg.append(ST.el('p', { class: 'fb bad', text: 'تعذّر الاستيراد: ' + r.errors.join(' ') }), ST.el('p', { class: 'muted', text: 'استخدمي ملفًا مُصدَّرًا من هذه المنصة دون تعديل رؤوس الأعمدة.' })); ST.modal({ title: 'فشل التحقق من الملف', body: msg }); csvIn.value = ''; return; }
        msg.append(ST.el('p', { text: 'صفوف صالحة: ' + r.ok.length + ' — صفوف بها أخطاء: ' + r.errors.length + '.' })); if (r.errors.length) { var u = ST.el('ul'); r.errors.slice(0, 6).forEach(function (e) { u.appendChild(ST.el('li', { text: e })); }); if (r.errors.length > 6) u.appendChild(ST.el('li', { text: '… و' + (r.errors.length - 6) + ' أخطاء أخرى' })); msg.appendChild(u); }
        if (!r.ok.length) { ST.modal({ title: 'لا توجد صفوف صالحة', body: msg }); csvIn.value = ''; return; }
        msg.appendChild(ST.el('p', { class: 'muted', text: 'ستُضاف الصفوف الصالحة إلى سجلك المحلي، وتُتجاهل الصفوف المكررة (بالمعرّف نفسه).' }));
        ST.modal({ title: 'تأكيد الاستيراد', body: msg, actions: [{ label: 'إلغاء', value: false, cls: 'btn-ghost' }, { label: 'استيراد الصفوف الصالحة', value: true, cls: 'btn-primary' }] }).then(function (y) { if (y) { var m = ST.attempts.merge(r.ok); ST.toast('أُضيف ' + m.added + ' صفًا وتُجوهل ' + m.skipped + ' مكررًا.', 'ok'); render(); document.dispatchEvent(new CustomEvent('st:progress')); } csvIn.value = ''; });
      }; rd.readAsText(f, 'utf-8');
    });
    function filtered() {
      var q = ST.norm(S.q), l = data().filter(function (a) { return (!q || ST.norm([a.learner, a.title, a.subjectName, a.grade, a.section].join(' ')).indexOf(q) > -1) && (!S.sub || a.subject === S.sub) && (!S.grade || a.grade === S.grade) && (!S.mode || a.mode === S.mode) && (!S.from || a.date >= S.from) && (!S.to || a.date <= S.to); });
      var k = S.k; l.sort(function (a, b) { var x = a[k], y = b[k]; if (typeof x === 'string') { x = x.toLowerCase(); y = String(y).toLowerCase(); } return (x < y ? -1 : x > y ? 1 : 0) * S.d; }); return l;
    }
    function sync() { S.q = iq.value; S.sub = is.value; S.grade = ig.value; S.mode = im.value; S.from = d1.value; S.to = d2.value; S.p = 1; render(); }
    [iq, is, ig, im, d1, d2].forEach(function (x) { x.addEventListener('input', sync); x.addEventListener('change', sync); });
    function render() {
      var l = filtered(), pages = Math.max(1, Math.ceil(l.length / PER)); if (S.p > pages) S.p = pages; tw.replaceChildren(); ctr.replaceChildren();
      if (!data().length) { tw.appendChild(ST.el('div', { class: 'empty' }, ST.el('b', { text: 'لا توجد نتائج محفوظة بعد' }), 'ستظهر هنا نتائج الاختبارات التي تُنجَز على هذا الجهاز. يمكنك أيضًا استيراد ملف CSV أو معاينة الوضع التجريبي.', ST.el('div', { class: 'mt1' }, ST.el('a', { class: 'btn btn-gold', href: ST.url('pages/quizzes.html'), text: 'ابدئي اختبارًا' })))); return; }
      if (!l.length) { tw.appendChild(ST.el('div', { class: 'empty' }, ST.el('b', { text: 'لا توجد نتائج مطابقة' }), 'جرّبي تغيير عوامل التصفية أو البحث.')); return; }
      var th = ST.el('tr'); [['ts', 'التاريخ'], ['learner', 'الطالبة'], ['grade', 'الصف / الشعبة'], ['subjectName', 'التخصص'], ['title', 'الاختبار'], ['mode', 'النمط'], ['score', 'الدرجة'], ['percent', 'النسبة'], ['mastery', 'المستوى'], ['duration', 'المدة'], ['attemptNo', 'محاولة']].forEach(function (c) { var ar = S.k === c[0] ? (S.d === 1 ? ' ▲' : ' ▼') : ''; th.appendChild(ST.el('th', { scope: 'col', 'aria-sort': S.k === c[0] ? (S.d === 1 ? 'ascending' : 'descending') : 'none' }, ST.el('button', { type: 'button', text: c[1] + ar, onclick: function () { if (S.k === c[0]) S.d *= -1; else { S.k = c[0]; S.d = 1; } render(); } }))); }); th.appendChild(ST.el('th', { class: 'no-print', text: 'تفاصيل' }));
      var tb = ST.el('tbody'); l.slice((S.p - 1) * PER, S.p * PER).forEach(function (a) {
        tb.appendChild(ST.el('tr', null, ST.el('td', { text: a.date + ' ' + (a.time || '') }), ST.el('td', { dir: 'auto', text: a.learner }), ST.el('td', { text: (a.grade || '—') + (a.section ? ' / ' + a.section : '') }), ST.el('td', { text: a.subjectName }), ST.el('td', { dir: 'auto', text: a.title }), ST.el('td', { text: MODE[a.mode] || a.mode }), ST.el('td', { text: a.score + '/' + a.total }), ST.el('td', null, ST.el('b', { text: a.percent + '%' })), ST.el('td', null, ST.el('span', { class: 'badge ' + ST.mastery(a.percent).cls, text: a.mastery })), ST.el('td', { text: ST.fmtDur(a.duration) }), ST.el('td', { text: a.attemptNo }), ST.el('td', { class: 'no-print' }, ST.el('button', { type: 'button', class: 'btn btn-sm', text: 'عرض', 'aria-label': 'تفاصيل محاولة ' + a.learner, onclick: function () { details(a); } }))));
      });
      tw.appendChild(ST.el('div', { class: 'tbl-wrap' }, ST.el('table', { class: 'tbl' }, ST.el('caption', { class: 'sr-only', text: 'جدول نتائج الاختبارات' }), ST.el('thead', null, th), tb)));
      ctr.appendChild(ST.el('p', { class: 'muted center mt1', role: 'status', text: 'عدد النتائج: ' + l.length }));
      if (pages > 1) ctr.appendChild(ST.el('div', { class: 'pager no-print' }, ST.el('button', { type: 'button', class: 'btn btn-sm', text: 'السابق', disabled: S.p === 1, onclick: function () { S.p--; render(); } }), ST.el('span', { text: 'صفحة ' + S.p + ' من ' + pages }), ST.el('button', { type: 'button', class: 'btn btn-sm', text: 'التالي', disabled: S.p === pages, onclick: function () { S.p++; render(); } })));
    }
    function details(a) {
      var b = ST.el('div'); b.append(ST.el('div', { class: 'statrow' }, [['الدرجة', a.score + '/' + a.total], ['النسبة', a.percent + '%'], ['الصحيحة', a.correct], ['الخاطئة', a.wrong], ['بلا إجابة', a.unanswered], ['المدة', ST.fmtDur(a.duration)]].map(function (x) { return ST.el('div', { class: 'stat' }, ST.el('b', { text: x[1] }), x[0]); })),
        ST.el('p', { class: 'mt1' }, ST.el('b', { text: 'الطالبة: ' }), a.learner, ' · ', ST.el('b', { text: 'التخصص: ' }), a.subjectName, ' · ', ST.el('b', { text: 'المستوى: ' }), a.mastery, ' · ', ST.el('b', { text: 'المحاولة: ' }), a.attemptNo), ST.el('h4', { text: 'مفاهيم تحتاج إلى مراجعة' }), a.review && a.review.length ? ST.el('ul', null, a.review.map(function (x) { return ST.el('li', { text: x }); })) : ST.el('p', { text: 'لا توجد مفاهيم مسجّلة للمراجعة.' }));
      if (a.details && a.details.length) { b.appendChild(ST.el('h4', { text: 'الإجابات' })); a.details.forEach(function (d, i) { b.appendChild(ST.el('div', { class: 'rev ' + (d.ok ? 'ok' : 'bad') }, ST.el('b', { dir: 'auto', text: (i + 1) + '. ' + d.q }), ST.el('p', { class: 'mb0', dir: 'auto', text: 'إجابتها: ' + d.you }), d.ok ? null : ST.el('p', { class: 'mb0', dir: 'auto', text: 'الصحيح: ' + d.right }))); }); }
      else b.appendChild(ST.el('p', { class: 'muted', text: 'لا تتوفر تفاصيل الأسئلة لهذه المحاولة (مستوردة أو تجريبية).' }));
      var acts = [{ label: 'إغلاق', value: null }]; if (!a.demo && a.percent >= ST.cfg.certMin) acts.unshift({ label: 'شهادة الإنجاز', value: 'cert', cls: 'btn-primary' }); if (!a.demo) acts.unshift({ label: 'حذف المحاولة', value: 'del', cls: 'btn-danger' });
      ST.modal({ title: 'تفاصيل المحاولة — ' + a.title, body: b, wide: true, actions: acts }).then(function (v) { if (v === 'cert') location.href = ST.url('pages/certificates.html?a=' + a.id); if (v === 'del') ST.confirm('حذف هذه المحاولة نهائيًا من سجلك المحلي؟').then(function (y) { if (y) { ST.attempts.replaceAll(ST.attempts.list().filter(function (x) { return x.id !== a.id; })); render(); ST.toast('حُذفت المحاولة.'); } }); });
    }
    ctr.setAttribute('role', 'status'); demoBar(bar, render); render(); host._render = render;
  }
  /* ---------- لوحة المعلمة ---------- */
  function teacher(host) {
    host.replaceChildren(); var bar = ST.el('div'), k = ST.el('div', { class: 'grid g4' }); host.append(bar, k);
    var rec = ST.el('div', { class: 'glass card mt2' }); host.appendChild(rec);
    function drawRecent() { rec.replaceChildren(ST.el('h3', { text: 'آخر المحاولات' })); var l = data().slice().sort(function (a, b) { return a.ts < b.ts ? 1 : -1; }).slice(0, 5); if (!l.length) rec.appendChild(ST.el('div', { class: 'empty' }, ST.el('b', { text: 'لا توجد محاولات بعد' }), 'ستظهر هنا أحدث نتائج الاختبارات.')); else l.forEach(function (a) { rec.appendChild(ST.el('p', { class: 'mb0' }, ST.el('b', { dir: 'auto', text: a.learner }), ' — ', a.subjectName, ' — ', a.percent + '% (' + a.mastery + ') · ' + a.date)); }); rec.appendChild(ST.el('p', { class: 'mt1 mb0' }, ST.el('a', { class: 'btn btn-sm', href: ST.url('pages/results.html'), text: 'كل النتائج والتقارير' }), ' ', ST.el('a', { class: 'btn btn-sm', href: ST.url('pages/dashboard.html'), text: 'الرسوم البيانية' }))); }
    function all() { kpis(k); drawRecent(); } demoBar(bar, all); all();
    // جرد المحتوى
    var inv = ST.el('div', { class: 'glass card mt2' }, ST.el('h3', { text: 'جرد المحتوى وفحص سلامة بنك الأسئلة' })), tb = ST.el('tbody'), bad = 0;
    var t = ST.el('table', { class: 'tbl' }, ST.el('thead', null, ST.el('tr', null, ['التخصص', 'الدرس', 'الأسئلة', 'الأنواع', 'الحالة'].map(function (h) { return ST.el('th', { text: h }); }))), tb);
    ST.subjects.forEach(function (s) { var qs = ST.bank.bySubject(s.slug), errs = 0, types = {}; qs.forEach(function (q) { types[q.type] = 1; if (ST.validateQuestion(q).length) errs++; }); bad += errs; tb.appendChild(ST.el('tr', null, ST.el('td', { text: s.name }), ST.el('td', { dir: 'auto', text: s.lesson }), ST.el('td', { text: qs.length + (qs.length < 15 ? ' (أقل من ١٥!)' : '') }), ST.el('td', { text: Object.keys(types).length + ' أنواع' }), ST.el('td', null, ST.el('span', { class: 'badge ' + (errs || qs.length < 15 ? 'bad' : 'ok'), text: errs ? errs + ' أسئلة بها مشكلات' : qs.length < 15 ? 'عدد غير كافٍ' : 'سليم' })))); });
    inv.append(ST.el('p', { class: bad ? 'fb bad' : 'fb ok', role: 'status', text: bad ? 'تم اكتشاف ' + bad + ' سؤالًا يحتاج إلى مراجعة. افتحي بنك الأسئلة لتصحيحها.' : 'اجتاز بنك الأسئلة كل فحوص السلامة: لا أسئلة بلا إجابة صحيحة ولا خيارات مكررة.' }), ST.el('div', { class: 'tbl-wrap mt1' }, t)); host.appendChild(inv);
    // إدارة البيانات
    var dm = ST.el('div', { class: 'glass card mt2' }, ST.el('h3', { text: 'إدارة البيانات المحلية' }), ST.el('p', { class: 'muted', text: 'كل البيانات (النتائج، التقدم، تعديلات بنك الأسئلة، المصادر) محفوظة في متصفح هذا الجهاز فقط ولا تُرسل إلى أي خادم. لا يعدّل التصدير ملفات GitHub تلقائيًا.' }));
    var row = ST.el('div', { class: 'row' }); dm.appendChild(row);
    var wipe = function (label, keys0, prefixes) { return ST.el('button', { type: 'button', class: 'btn btn-sm btn-danger', text: label, onclick: function () { ST.confirm('هل تريدين ' + label + '؟ لا يمكن التراجع عن هذا الإجراء.').then(function (y) { if (!y) return; var keys = typeof keys0 === 'function' ? keys0() : keys0; ST.store.keys().forEach(function (kk) { if (keys.indexOf(kk) > -1 || (prefixes || []).some(function (p) { return kk.indexOf(p) === 0; })) ST.store.del(kk); }); ST.toast('تم الحذف.', 'ok'); all(); }); } }, label); };
    row.append(ST.el('button', { type: 'button', class: 'btn btn-sm', text: 'نسخة احتياطية (JSON)', onclick: function () { var o = {}; ST.store.keys().forEach(function (kk) { o[kk] = ST.store.get(kk); }); download('smart-teacher-backup-' + ST.fmtDate() + '.json', JSON.stringify({ app: 'smart-teacher', v: 1, data: o }, null, 1), 'application/json'); } }));
    var rin = ST.el('input', { type: 'file', accept: '.json,application/json', class: 'sr-only', id: 'restore-in', 'aria-label': 'استعادة نسخة احتياطية' });
    row.append(ST.el('label', { class: 'btn btn-sm', for: 'restore-in', role: 'button', tabindex: 0, text: 'استعادة نسخة احتياطية', onkeydown: function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); rin.click(); } } }), rin);
    rin.addEventListener('change', function () { var f = rin.files[0]; if (!f) return; var rd = new FileReader(); rd.onload = function () { try { var j = JSON.parse(rd.result); if (!j || j.app !== 'smart-teacher' || typeof j.data !== 'object') throw 0; var n = Object.keys(j.data).length; ST.confirm('سيتم دمج ' + n + ' عنصرًا من النسخة الاحتياطية فوق بياناتك الحالية. متابعة؟', { ok: 'استعادة', danger: false }).then(function (y) { if (y) { Object.keys(j.data).forEach(function (kk) { if (/^[a-z0-9._-]+$/i.test(kk)) ST.store.set(kk, j.data[kk]); }); ST.toast('تمت الاستعادة.', 'ok'); all(); } }); } catch (e) { ST.toast('الملف ليس نسخة احتياطية صالحة من المنصة.', 'bad'); } rin.value = ''; }; rd.readAsText(f, 'utf-8'); });
    row.append(wipe('حذف النتائج والمحاولات', ['attempts']), wipe('حذف بيانات المتعلمة', ['profile', 'quiz.cfg']), wipe('حذف تقدم الأنشطة', ['progress'], ['strat.', 'obj.', 'journey.', 'games']), wipe('حذف تعديلات بنك الأسئلة', ['qb.overlay']), wipe('حذف كل البيانات', function () { return ST.store.keys(); }));
    host.appendChild(dm);
    host.appendChild(ST.el('div', { class: 'notice warn mt2', role: 'note' }, ST.el('b', { text: 'ملاحظة أمان: ' }), 'هذه اللوحة غير محمية بكلمة مرور ولا يوجد تسجيل دخول، لأن المنصة موقع ثابت بلا خادم. أي شخص يفتح الصفحة على جهازك يرى بياناتك المحلية. لا تعتمدي عليها لحماية بيانات حساسة.'));
  }
  document.addEventListener('st:ready', function () {
    var k = ST.$('#kpi-root'), c = ST.$('#charts-root'), r = ST.$('#results-root'), t = ST.$('#teacher-root');
    if (k && c) { var bar = ST.$('#dash-demo'); var all = function () { kpis(k); charts(c); }; demoBar(bar, all); all(); }
    if (r) results(r);
    if (t) teacher(t);
    var mq = ST.$('#mini-stats'); if (mq) { var at = ST.attempts.list(), pr = ST.progress; mq.replaceChildren(); var avg = at.length ? Math.round(at.reduce(function (a, x) { return a + x.percent; }, 0) / at.length) : null; var items = [['محاولاتك', at.length], ['متوسط درجاتك', avg == null ? '—' : avg + '%'], ['أنشطة مكتملة', pr.done() + ' / ' + pr.total()]]; items.forEach(function (x) { mq.appendChild(ST.el('div', { class: 'stat' }, ST.el('b', { text: x[1] }), x[0])); }); var b = ST.$('#mini-bar'); if (b) b.style.width = Math.round(100 * pr.done() / pr.total()) + '%'; var em = ST.$('#mini-empty'); if (em) em.hidden = at.length > 0; }
  });
})();
