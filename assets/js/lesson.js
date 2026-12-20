/* تفاعلات صفحات التخصص: الدرس، المصادر، النتائج الخاصة بالتخصص */
(function () {
  'use strict'; var ST = window.ST = window.ST || {}; var Q = ST.Q;
  function actQ(s) { return { id: s.slug + '-act', subject: s.slug, type: 'mcq', diff: 'easy', concept: '', q: s.activity.q, options: s.activity.options, answer: s.activity.answer, explain: s.activity.explain }; }
  function mini(host, qs, onDone, key) {
    var i = 0, ok = 0; host.replaceChildren();
    (function next() {
      if (i >= qs.length) { host.replaceChildren(ST.el('div', { class: 'fb ok', role: 'status' }, 'نتيجتك: ' + ok + ' من ' + qs.length + '.', ST.el('span', { text: ok === qs.length ? 'ممتاز! أنتِ جاهزة للتقدم.' : 'جيد! تابعي الدرس وسيتضح الباقي.' })), ST.el('button', { type: 'button', class: 'btn btn-sm mt1', text: 'إعادة', onclick: function () { mini(host, qs, onDone, key); } })); if (onDone) onDone(ok, qs.length); return; }
      var box = ST.el('div'); host.replaceChildren(ST.el('p', { class: 'muted', text: 'سؤال ' + (i + 1) + ' من ' + qs.length }), box);
      var ctl = Q.render(box, qs[i], { autoCheck: Q.isChoice(qs[i].type), onChange: function () { b.disabled = !ctl.answered(); }, onCheck: fin }), done = false;
      var b = ST.el('button', { type: 'button', class: 'btn btn-gold btn-sm mt1', text: 'تحقّقي', disabled: true }); function fin() { if (done) return; done = true; b.remove(); if (Q.isCorrect(qs[i], ctl.get())) ok++; var nx = ST.el('button', { type: 'button', class: 'btn btn-primary btn-sm mt1', text: i < qs.length - 1 ? 'التالي' : 'عرض النتيجة', onclick: function () { i++; next(); } }); host.appendChild(nx); nx.focus(); }
      if (!Q.isChoice(qs[i].type)) { b.addEventListener('click', function () { ctl.check(); fin(); }); host.appendChild(b); }
    })();
  }
  ST.mini = mini;
  function lesson(root) {
    var s = ST.subject(root.getAttribute('data-subject')); if (!s) return;
    // بطاقات المفاهيم
    ST.$$('.flip').forEach(function (f) { var b = ST.$('button', f); b.setAttribute('aria-pressed', 'false'); b.addEventListener('click', function () { var on = f.getAttribute('data-on') === '1'; f.setAttribute('data-on', on ? '0' : '1'); b.setAttribute('aria-pressed', on ? 'false' : 'true'); }); });
    // الأهداف
    var og = ST.store.get('obj.' + s.slug, {});
    ST.$$('input[data-obj]').forEach(function (cb) { var i = cb.getAttribute('data-obj'); cb.checked = !!og[i]; cb.addEventListener('change', function () { og[i] = cb.checked; ST.store.set('obj.' + s.slug, og); }); });
    // الشرح التفاعلي
    var sp = ST.$('#stepper');
    if (sp) {
      var steps = s.concepts.map(function (c) { return { t: c[0], b: c[1] }; }); steps.push({ t: 'مثال تطبيقي', b: s.example }); var cur = 0;
      var nav = ST.el('div', { class: 'steps', role: 'tablist', 'aria-label': 'خطوات الشرح' }), pane = ST.el('div', { class: 'pane', role: 'tabpanel', 'aria-live': 'polite' }), pn = ST.el('div', { class: 'row mt1' });
      var draw = function () { ST.$$('button', nav).forEach(function (b, i) { b.setAttribute('aria-selected', i === cur ? 'true' : 'false'); }); pane.replaceChildren(ST.el('h3', { dir: 'auto', text: steps[cur].t }), ST.el('p', { class: 'mb0', dir: 'auto', text: steps[cur].b })); prev.disabled = cur === 0; nextb.disabled = cur === steps.length - 1; };
      steps.forEach(function (x, i) { nav.appendChild(ST.el('button', { type: 'button', role: 'tab', 'aria-label': 'الخطوة ' + (i + 1) + ': ' + x.t, text: i + 1, onclick: function () { cur = i; draw(); } })); });
      var prev = ST.el('button', { type: 'button', class: 'btn btn-sm', text: 'السابق', onclick: function () { cur--; draw(); } }), nextb = ST.el('button', { type: 'button', class: 'btn btn-sm btn-primary', text: 'التالي', onclick: function () { cur++; draw(); } });
      pn.append(prev, nextb); sp.append(nav, pane, pn); draw();
    }
    // التقويم القبلي والبنائي
    var good = function (q) { return !ST.validateQuestion(q).length; };
    var pre = ST.$('#pre-box'); if (pre) { var cand = ST.bank.bySubject(s.slug).filter(function (q) { return good(q) && q.diff === 'easy' && Q.isChoice(q.type); }); mini(pre, ST.shuffle(cand).slice(0, 3)); }
    var fm = ST.$('#form-box'); if (fm) mini(fm, [actQ(s)], function (ok) { if (ok) { ST.progress.mark(s.slug + ':practice'); } });
    var pbl = ST.$('#pbl-box'); if (pbl) { ST.strat.mount(pbl, s.slug, ['pbl']); ST.$('[role=tablist]', pbl).hidden = true; }
    var ex = ST.$('#exit-box'); if (ex) { ST.strat.mount(ex, s.slug, ['exit']); ST.$('[role=tablist]', ex).hidden = true; }
    var pr = ST.$('#print-summary'); if (pr) pr.addEventListener('click', function () { ST.printEl(ST.$('#lesson-root')); });
  }
  function practicePage(root) { // صفحة أنشطة التخصص: التطبيق الموجه
    var s = ST.subject(root.getAttribute('data-subject')); var h = ST.$('#guided-box'); if (h) mini(h, [actQ(s)], function (ok) { if (ok) { ST.progress.mark(s.slug + ':practice'); ST.toast('سُجّل إكمال التطبيق الموجّه.', 'ok'); } });
  }
  function resources(root) {
    var s = ST.subject(root.getAttribute('data-subject')), key = 'res.' + s.slug, list = ST.$('#res-list'), form = ST.$('#res-form');
    function draw() {
      var items = ST.store.get(key, []); list.replaceChildren();
      if (!items.length) list.appendChild(ST.el('div', { class: 'empty' }, ST.el('b', { text: 'لا توجد مصادر مضافة بعد' }), 'أضيفي مصدرًا من النموذج أعلاه، وسيُحفظ على هذا الجهاز.'));
      items.forEach(function (r, i) { var link = /^https?:\/\//i.test(r.link) ? ST.el('a', { href: r.link, target: '_blank', rel: 'noopener noreferrer', text: 'فتح الرابط', class: 'btn btn-sm' }) : null; list.appendChild(ST.el('div', { class: 'glass card flat mt1' }, ST.el('div', { class: 'row between' }, ST.el('b', { dir: 'auto', text: r.title }), ST.el('span', { class: 'badge info', text: r.kind })), r.note ? ST.el('p', { class: 'mb0 muted', dir: 'auto', text: r.note }) : null, ST.el('div', { class: 'row mt1' }, link, ST.el('button', { type: 'button', class: 'btn btn-sm btn-danger', text: 'حذف', onclick: function () { ST.confirm('حذف المصدر «' + r.title + '»؟').then(function (y) { if (y) { items.splice(i, 1); ST.store.set(key, items); draw(); } }); } })))); });
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault(); var t = form.title.value.trim(), l = form.link.value.trim(), n = form.note.value.trim();
      if (!t) { ST.toast('اكتبي عنوان المصدر.', 'bad'); return; }
      if (l && !/^https?:\/\//i.test(l)) { ST.toast('الرابط يجب أن يبدأ بـ https:// أو http://', 'bad'); return; }
      var items = ST.store.get(key, []); items.push({ title: t, link: l, note: n, kind: form.kind.value }); ST.store.set(key, items); form.reset(); draw(); ST.toast('أُضيف المصدر.', 'ok');
    });
    draw();
  }
  function subjectResults(root) {
    var s = ST.subject(root.getAttribute('data-subject')), at = ST.attempts.list().filter(function (a) { return a.subject === s.slug; });
    var host = ST.$('#sr-body'); host.replaceChildren();
    if (!at.length) { host.appendChild(ST.el('div', { class: 'empty' }, ST.el('b', { text: 'لا توجد نتائج لهذا التخصص بعد' }), 'ابدئي اختبارًا من صفحة الاختبار لتظهر نتائجك هنا.', ST.el('div', { class: 'mt1' }, ST.el('a', { class: 'btn btn-gold', href: 'quiz.html', text: 'اذهبي إلى الاختبار' })))); return; }
    var avg = Math.round(at.reduce(function (a, x) { return a + x.percent; }, 0) / at.length), best = Math.max.apply(null, at.map(function (x) { return x.percent; }));
    host.appendChild(ST.el('div', { class: 'grid g4' }, [['المحاولات', at.length], ['المتوسط', avg + '%'], ['أفضل نتيجة', best + '%'], ['المستوى', ST.mastery(avg).label]].map(function (x) { return ST.el('div', { class: 'glass kpi' }, ST.el('span', { class: 'v', text: x[1] }), ST.el('span', { class: 'l', text: x[0] })); })));
    var ch = ST.el('div', { class: 'glass chartbox mt2' }, ST.el('h3', { text: 'تطور النتائج' })), cb = ST.el('div'); ch.appendChild(cb); host.appendChild(ch); ST.charts.line(cb, at.slice(-15).map(function (a, i) { return { l: a.date.slice(5), v: a.percent }; }), 'تطور نتائج ' + s.name);
    var t = ST.el('table', { class: 'tbl' }, ST.el('thead', null, ST.el('tr', null, ['التاريخ', 'الاختبار', 'النمط', 'الدرجة', 'النسبة', 'المستوى'].map(function (h) { return ST.el('th', { text: h }); })))), tb = ST.el('tbody'); var M = { practice: 'تدريبي', final: 'نهائي', pre: 'قبلي' };
    at.slice().reverse().forEach(function (a) { tb.appendChild(ST.el('tr', null, ST.el('td', { text: a.date + ' ' + a.time }), ST.el('td', { dir: 'auto', text: a.title }), ST.el('td', { text: M[a.mode] || a.mode }), ST.el('td', { text: a.score + '/' + a.total }), ST.el('td', { text: a.percent + '%' }), ST.el('td', { text: a.mastery }))); });
    t.appendChild(tb); host.appendChild(ST.el('div', { class: 'tbl-wrap mt2' }, t));
  }
  document.addEventListener('st:ready', function () {
    var r = ST.$('#lesson-root'); if (r) lesson(r);
    var a = ST.$('#act-root'); if (a) practicePage(a);
    var rs = ST.$('#res-root'); if (rs) resources(rs);
    var sr = ST.$('#sres-root'); if (sr) subjectResults(sr);
    var sp = ST.$('#subj-prog'); if (sp) { var sl = document.body.getAttribute('data-page') && location.pathname.split('/').slice(-2)[0]; var n = ST.progress.forSubject(sl), t = ST.ACTS.length; sp.style.width = Math.round(100 * n / t) + '%'; ST.$('#subj-prog-t').textContent = n ? 'أنجزتِ ' + n + ' من ' + t + ' أنشطة في هذا التخصص.' : 'لم يُسجَّل أي نشاط بعد.'; }
  });
})();
