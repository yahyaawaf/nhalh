/* سلوك الصفحات العامة: البحث الشامل، تصفية التخصصات، الشهادات */
(function () {
  'use strict'; var ST = window.ST = window.ST || {};
  function gsearch() {
    var inp = ST.$('#gsearch'), out = ST.$('#gresults'); if (!inp) return; var idx = -1;
    function run() { var r = ST.search(inp.value); out.replaceChildren(); idx = -1; if (inp.value.trim().length < 2) { out.hidden = true; inp.setAttribute('aria-expanded', 'false'); return; }
      if (!r.length) out.appendChild(ST.el('div', { class: 'empty', style: 'border:none;padding:1rem' }, ST.el('b', { text: 'لا توجد نتائج' }), 'جرّبي كلمة أخرى، مثل اسم مادة أو مفهوم.'));
      r.forEach(function (x) { out.appendChild(ST.el('a', { href: x.u, role: 'option' }, ST.el('span', null, ST.el('span', { class: 'sr-t', dir: 'auto', text: x.t.length > 90 ? x.t.slice(0, 88) + '…' : x.t }), ST.el('small', { text: x.s })))); });
      out.hidden = false; inp.setAttribute('aria-expanded', 'true'); }
    inp.addEventListener('input', run);
    inp.addEventListener('keydown', function (e) { var a = ST.$$('a', out); if (e.key === 'ArrowDown' && a.length) { e.preventDefault(); idx = (idx + 1) % a.length; a[idx].focus(); } if (e.key === 'Escape') { out.hidden = true; } });
    out.addEventListener('keydown', function (e) { var a = ST.$$('a', out), i = a.indexOf(document.activeElement); if (e.key === 'ArrowDown') { e.preventDefault(); a[(i + 1) % a.length].focus(); } if (e.key === 'ArrowUp') { e.preventDefault(); if (i <= 0) inp.focus(); else a[i - 1].focus(); } if (e.key === 'Escape') { out.hidden = true; inp.focus(); } });
    document.addEventListener('click', function (e) { if (!e.target.closest('.searchbox')) out.hidden = true; });
  }
  function filterSubjects() {
    var root = ST.$('#sub-filter'); if (!root) return; var cards = ST.$$('.scard', ST.$('#sub-grid')), st = { q: '', g: '', s: '' }, empty = ST.$('#sub-empty'), cnt = ST.$('#sub-count');
    function apply() { var q = ST.norm(st.q), n = 0; cards.forEach(function (c) { var ok = (!q || ST.norm(c.textContent).indexOf(q) > -1) && (!st.g || c.getAttribute('data-g') === st.g) && (!st.s || c.getAttribute('data-st') === st.s); c.hidden = !ok; if (ok) n++; }); empty.hidden = n > 0; cnt.textContent = n + ' تخصصًا'; }
    ST.$('#sub-q').addEventListener('input', function (e) { st.q = e.target.value; apply(); });
    ST.$$('[data-fg]', root).forEach(function (b) { b.addEventListener('click', function () { var k = b.getAttribute('data-fk'), v = b.getAttribute('data-fg'); ST.$$('[data-fk="' + k + '"]', root).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); st[k] = v; apply(); }); });
    apply();
  }
  function cert() {
    var root = ST.$('#cert-root'); if (!root) return; var qs = new URLSearchParams(location.search);
    var elig = ST.attempts.list().filter(function (a) { return a.percent >= ST.cfg.certMin; }).sort(function (a, b) { return a.ts < b.ts ? 1 : -1; });
    var host = ST.$('#cert-area'), ctrl = ST.$('#cert-ctrl'), M = { practice: 'تدريبي', final: 'نهائي', pre: 'قبلي' };
    function fit() { var w = ST.$('.cert-wrap', host); if (!w) return; var c = ST.$('.cert', w); var sc = Math.min(1, (w.clientWidth - 10) / 1000); c.style.transformOrigin = 'top right'; c.style.transform = 'scale(' + sc + ')'; w.style.height = (707 * sc + 10) + 'px'; c.style.marginInlineStart = '0'; }
    window.addEventListener('resize', fit);
    function draw(a, name, sample) {
      host.replaceChildren(); var w = ST.el('div', { class: 'cert-wrap' }), c = ST.el('div', { class: 'cert', id: 'cert' });
      c.innerHTML = '<img class="lg" src="' + ST.url('assets/img/logo.svg') + '" alt="">' +
        '<div class="sub">المعلمة الذكية | Smart Teacher</div><h2>شهادة إنجاز تعليمية</h2><div class="sub">تُمنح هذه الشهادة تقديرًا لجهد المتعلمة</div>' +
        '<div class="nm" dir="auto"></div>' +
        '<div class="ln">لإتمامها اختبار «<b class="t" dir="auto"></b>» في تخصص <b class="s"></b><br>بنسبة إنجاز <span class="pct"></span> — مستوى: <b class="m"></b></div>' +
        '<div class="foot"><div>إعداد المدربة<br><b>' + ST.cfg.trainer + '</b></div><div><img src="' + ST.url('assets/img/logo.svg') + '" alt="" width="54" height="54"></div><div>التاريخ<br><b class="d"></b></div></div>' +
        '<div class="note">شهادة إنجاز تعليمية تحفيزية صادرة عن منصة المعلمة الذكية، وليست شهادة معتمدة رسميًا.</div>';
      ST.$('.nm', c).textContent = name; ST.$('.t', c).textContent = a.title; ST.$('.s', c).textContent = a.subjectName; ST.$('.pct', c).textContent = a.percent + '%'; ST.$('.m', c).textContent = ST.mastery(a.percent).label; ST.$('.d', c).textContent = a.date;
      w.appendChild(c); host.appendChild(w); fit();
      if (sample) host.insertBefore(ST.el('p', { class: 'notice warn' }, 'معاينة شكلية ببيانات افتراضية. لا يمكن طباعتها؛ أكملي اختبارًا لإصدار شهادة حقيقية.'), w);
    }
    ctrl.replaceChildren();
    if (!elig.length) {
      host.replaceChildren(ST.el('div', { class: 'empty' }, ST.el('b', { text: 'لا توجد شهادات متاحة بعد' }), 'تُصدَر الشهادة عند تحقيق نسبة ' + ST.cfg.certMin + '% أو أكثر في أي اختبار على هذا الجهاز.', ST.el('div', { class: 'row mt1', style: 'justify-content:center' }, ST.el('a', { class: 'btn btn-gold', href: ST.url('pages/quizzes.html'), text: 'ابدئي اختبارًا' }), ST.el('button', { type: 'button', class: 'btn', text: 'معاينة شكل الشهادة', onclick: function () { draw({ title: 'عنوان الاختبار', subjectName: 'اسم التخصص', percent: 100, date: ST.fmtDate() }, 'اسم العرض', true); } }))));
      return;
    }
    var sel = ST.el('select', { class: 'inp', id: 'c-att', 'aria-label': 'اختيار المحاولة' }); elig.forEach(function (a) { sel.appendChild(ST.el('option', { value: a.id, text: a.date + ' — ' + a.subjectName + ' — ' + a.percent + '% — ' + a.learner })); });
    var want = qs.get('a'); if (want && elig.some(function (a) { return a.id === want; })) sel.value = want;
    var nm = ST.el('input', { class: 'inp', id: 'c-name', maxlength: 40, dir: 'auto', 'aria-label': 'اسم العرض على الشهادة' });
    var cur = function () { return ST.attempts.byId(sel.value); };
    var upd = function () { var a = cur(); nm.value = a.learner === 'زائر' ? '' : a.learner; render(); };
    var render = function () { draw(cur(), nm.value.trim() || 'اسم العرض'); };
    sel.addEventListener('change', upd); nm.addEventListener('input', render);
    ctrl.append(ST.el('div', { class: 'fgrid' }, ST.el('div', { class: 'field' }, ST.el('label', { for: 'c-att', text: 'اختاري المحاولة' }), sel), ST.el('div', { class: 'field' }, ST.el('label', { for: 'c-name', text: 'اسم العرض على الشهادة (يمكن تعديله)' }), nm)),
      ST.el('div', { class: 'row' }, ST.el('button', { type: 'button', class: 'btn btn-gold', text: 'طباعة الشهادة / حفظ PDF', onclick: function () { if (!nm.value.trim()) { ST.toast('اكتبي اسم العرض أولًا.', 'bad'); nm.focus(); return; } ST.printEl(host); } }), ST.el('span', { class: 'muted', text: 'لحفظ PDF اختاري «حفظ كملف PDF» من نافذة الطباعة.' })));
    upd();
  }
  document.addEventListener('st:ready', function () { gsearch(); filterSubjects(); cert(); });
})();
