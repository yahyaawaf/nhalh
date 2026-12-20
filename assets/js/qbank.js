/* صفحة بنك الأسئلة: بحث وتصفية وإضافة وتعديل وحذف ومعاينة واستيراد وتصدير */
(function () {
  'use strict'; var ST = window.ST = window.ST || {}; var Q = ST.Q;
  function mount(root) {
    var S = { q: '', sub: '', stage: '', diff: '', type: '', p: 1 }, PER = 12, qs = new URLSearchParams(location.search);
    if (qs.get('q')) S.q = qs.get('q'); if (qs.get('s') && ST.subject(qs.get('s'))) S.sub = qs.get('s');
    root.replaceChildren();
    root.appendChild(ST.el('div', { class: 'notice mb0', role: 'note' }, ST.el('b', { text: 'تنبيه: ' }), 'كل إضافة أو تعديل أو حذف هنا يُحفظ في متصفحك فقط ولا يغيّر ملفات المشروع على GitHub تلقائيًا. صدّري البنك كملف JSON واحتفظي به، ولنشر التعديلات للجميع استبدلي ملف data/questions.js (راجعي README).'));
    var tools = ST.el('div', { class: 'glass card mt2' }), list = ST.el('div', { class: 'mt2' }), pg = ST.el('div'); root.append(tools, list, pg);
    var fl = function (l, n) { return ST.el('div', { class: 'field mb0' }, ST.el('label', { text: l }), n); };
    var iq = ST.el('input', { class: 'inp', type: 'search', value: S.q, placeholder: 'ابحثي عن سؤال…', 'aria-label': 'بحث عن سؤال' });
    var mkSel = function (lbl, opts, val) { var s = ST.el('select', { class: 'inp', 'aria-label': lbl }); opts.forEach(function (o) { s.appendChild(ST.el('option', { value: o[0], text: o[1] })); }); s.value = val || ''; return s; };
    var is = mkSel('المادة', [['', 'كل المواد']].concat(ST.subjects.map(function (s) { return [s.slug, s.name]; })), S.sub), ist = mkSel('المرحلة', [['', 'كل المراحل']].concat(Object.keys(ST.STAGES).map(function (k) { return [k, ST.STAGES[k]]; }))), id = mkSel('الصعوبة', [['', 'كل المستويات']].concat(Object.keys(ST.DIFFS).map(function (k) { return [k, ST.DIFFS[k]]; }))), it = mkSel('النوع', [['', 'كل الأنواع']].concat(Object.keys(ST.TYPES).map(function (k) { return [k, ST.TYPES[k]]; })));
    tools.appendChild(ST.el('div', { class: 'fgrid' }, fl('بحث', iq), fl('المادة', is), fl('المرحلة', ist), fl('الصعوبة', id), fl('نوع السؤال', it)));
    var fin = ST.el('input', { type: 'file', accept: '.json,application/json', class: 'sr-only', id: 'qb-in', 'aria-label': 'استيراد بنك أسئلة JSON' });
    tools.appendChild(ST.el('div', { class: 'row mt1' },
      ST.el('button', { type: 'button', class: 'btn btn-gold btn-sm', text: 'إضافة سؤال', onclick: function () { edit(null); } }),
      ST.el('button', { type: 'button', class: 'btn btn-sm', text: 'تصدير البنك (JSON)', onclick: exportJSON }),
      ST.el('label', { class: 'btn btn-sm', for: 'qb-in', role: 'button', tabindex: 0, text: 'استيراد بنك (JSON)', onkeydown: function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fin.click(); } } }), fin,
      ST.el('button', { type: 'button', class: 'btn btn-sm btn-danger', text: 'إلغاء كل التعديلات المحلية', onclick: function () { ST.confirm('إلغاء كل الإضافات والتعديلات والحذف والعودة للبنك الأصلي؟').then(function (y) { if (y) { ST.bank.resetOverlay(); draw(); ST.toast('عاد البنك إلى حالته الأصلية.', 'ok'); } }); } })));
    [iq, is, ist, id, it].forEach(function (x) { x.addEventListener('input', function () { S.q = iq.value; S.sub = is.value; S.stage = ist.value; S.diff = id.value; S.type = it.value; S.p = 1; draw(); }); });
    function filtered() { var q = ST.norm(S.q); return ST.bank.all().filter(function (x) { var sb = ST.subject(x.subject) || {}; return (!q || ST.norm(x.q + ' ' + (x.concept || '')).indexOf(q) > -1) && (!S.sub || x.subject === S.sub) && (!S.stage || sb.stage === S.stage) && (!S.diff || x.diff === S.diff) && (!S.type || x.type === S.type); }); }
    function draw() {
      var l = filtered(), pages = Math.max(1, Math.ceil(l.length / PER)); if (S.p > pages) S.p = pages; list.replaceChildren(); pg.replaceChildren();
      list.appendChild(ST.el('p', { class: 'muted', role: 'status', text: 'عدد الأسئلة المعروضة: ' + l.length + ' من ' + ST.bank.all().length }));
      if (!l.length) { list.appendChild(ST.el('div', { class: 'empty' }, ST.el('b', { text: 'لا توجد أسئلة مطابقة' }), 'غيّري عوامل البحث، أو أضيفي سؤالًا جديدًا.')); return; }
      l.slice((S.p - 1) * PER, S.p * PER).forEach(function (q) {
        var sb = ST.subject(q.subject) || { name: '؟' }, st = ST.bank.status(q.id), errs = ST.validateQuestion(q);
        var card = ST.el('div', { class: 'glass card mt1' }, ST.el('div', { class: 'row' }, ST.el('span', { class: 'badge', text: sb.name }), ST.el('span', { class: 'badge info', text: ST.TYPES[q.type] || q.type }), ST.el('span', { class: 'badge', text: ST.DIFFS[q.diff] || q.diff }), st !== 'base' ? ST.el('span', { class: 'badge ok', text: st === 'added' ? 'مضاف محليًا' : 'معدّل محليًا' }) : null, errs.length ? ST.el('span', { class: 'badge bad', text: 'يحتاج إصلاحًا' }) : null),
          ST.el('p', { class: 'mt1', dir: 'auto', style: 'font-weight:700', text: q.q }), ST.el('p', { class: 'muted mb0', dir: 'auto', text: 'الإجابة الصحيحة: ' + safeRight(q) }),
          ST.el('div', { class: 'row mt1' }, ST.el('button', { type: 'button', class: 'btn btn-sm', text: 'معاينة', onclick: function () { preview(q); } }), ST.el('button', { type: 'button', class: 'btn btn-sm', text: 'تعديل', onclick: function () { edit(q); } }), ST.el('button', { type: 'button', class: 'btn btn-sm btn-danger', text: 'حذف', onclick: function () { ST.confirm('حذف السؤال؟ يمكنك التراجع عبر «إلغاء كل التعديلات المحلية».\n' + q.q.slice(0, 80)).then(function (y) { if (y) { ST.bank.remove(q.id); draw(); ST.toast('حُذف السؤال من البنك المحلي.', 'ok'); } }); } }), st === 'edited' ? ST.el('button', { type: 'button', class: 'btn btn-sm btn-ghost', text: 'استعادة الأصل', onclick: function () { ST.bank.restore(q.id); draw(); } }) : null));
        list.appendChild(card);
      });
      if (pages > 1) pg.appendChild(ST.el('div', { class: 'pager' }, ST.el('button', { type: 'button', class: 'btn btn-sm', text: 'السابق', disabled: S.p === 1, onclick: function () { S.p--; draw(); window.scrollTo(0, 0); } }), ST.el('span', { text: 'صفحة ' + S.p + ' من ' + pages }), ST.el('button', { type: 'button', class: 'btn btn-sm', text: 'التالي', disabled: S.p === pages, onclick: function () { S.p++; draw(); window.scrollTo(0, 0); } })));
    }
    function safeRight(q) { try { return Q.rightText(q); } catch (e) { return '—'; } }
    function preview(q) {
      var box = ST.el('div'), ctl = Q.render(box, q, {}), exp = ST.el('div', { class: 'notice mt1', dir: 'auto' }, ST.el('b', { text: 'الإجابة: ' }), safeRight(q), ST.el('br'), ST.el('b', { text: 'التفسير: ' }), q.explain);
      ST.modal({ title: 'معاينة السؤال', body: ST.el('div', null, box, ST.el('div', { class: 'row mt1' }, ST.el('button', { type: 'button', class: 'btn btn-sm btn-gold', text: 'تحقّقي من إجابتي', onclick: function () { if (ctl.answered()) ctl.check(); } })), exp), wide: true });
    }
    function exportJSON() { var arr = ST.bank.all(); ST.download('smart-teacher-question-bank-' + ST.fmtDate() + '.json', JSON.stringify({ app: 'smart-teacher', kind: 'question-bank', version: 1, exportedAt: new Date().toISOString(), count: arr.length, questions: arr }, null, 1), 'application/json'); ST.toast('صُدّر ' + arr.length + ' سؤالًا.', 'ok'); }
    fin.addEventListener('change', function () {
      var f = fin.files[0]; if (!f) return; if (f.size > 5 * 1024 * 1024) { ST.toast('الملف كبير جدًا.', 'bad'); fin.value = ''; return; }
      var rd = new FileReader(); rd.onload = function () {
        try {
          var j = JSON.parse(rd.result), arr = Array.isArray(j) ? j : (j && Array.isArray(j.questions) ? j.questions : null); if (!arr) throw new Error('لا توجد قائمة أسئلة'); if (!arr.length) throw new Error('القائمة فارغة');
          var bad = [], seen = {}, ok = []; arr.forEach(function (q, i) { var e = (q && typeof q === 'object') ? ST.validateQuestion(q) : ['عنصر غير صالح']; if (q && seen[q.id]) e.push('معرّف مكرر'); if (!q || !q.id || !/^[a-z0-9_-]+$/i.test(q.id)) e.push('معرّف غير صالح'); if (e.length) bad.push('السؤال رقم ' + (i + 1) + ': ' + e.join('، ')); else { ok.push(q); seen[q.id] = 1; } });
          var m = ST.el('div'); m.appendChild(ST.el('p', { text: 'أسئلة صالحة: ' + ok.length + ' — أسئلة بها أخطاء: ' + bad.length })); if (bad.length) { var u = ST.el('ul'); bad.slice(0, 6).forEach(function (b) { u.appendChild(ST.el('li', { text: b })); }); m.appendChild(u); m.appendChild(ST.el('p', { class: 'fb bad', text: 'لن يُستورد الملف قبل إصلاح الأخطاء.' })); ST.modal({ title: 'فشل التحقق من الملف', body: m }); fin.value = ''; return; }
          m.appendChild(ST.el('p', { class: 'muted', text: 'سيحل هذا البنك محل البنك المحلي الحالي (دون تعديل ملفات المشروع). يُنصح بتصدير نسخة احتياطية أولًا.' }));
          ST.modal({ title: 'تأكيد استيراد البنك', body: m, actions: [{ label: 'إلغاء', value: false, cls: 'btn-ghost' }, { label: 'استبدال البنك المحلي', value: true, cls: 'btn-primary' }] }).then(function (y) { if (y) { ST.bank.importFull(ok); draw(); ST.toast('استُورد ' + ok.length + ' سؤالًا.', 'ok'); } fin.value = ''; });
        } catch (e) { ST.toast('ملف JSON غير صالح: ' + e.message, 'bad'); fin.value = ''; }
      }; rd.readAsText(f, 'utf-8');
    });
    /* ---------- نموذج الإضافة/التعديل ---------- */
    function edit(q) {
      var isNew = !q, d = q ? JSON.parse(JSON.stringify(q)) : { id: '', subject: S.sub || ST.subjects[0].slug, type: 'mcq', diff: 'easy', concept: '', q: '', options: ['', '', ''], answer: 0, explain: '' };
      var F = ST.el('form', { novalidate: '' }), errBox = ST.el('div', { role: 'alert' });
      var sel = function (id, opts, v) { var s = ST.el('select', { class: 'inp', id: id }); opts.forEach(function (o) { s.appendChild(ST.el('option', { value: o[0], text: o[1] })); }); s.value = v; return s; };
      var fld = function (id, l, n) { return ST.el('div', { class: 'field' }, ST.el('label', { for: id, text: l }), n); };
      var sSub = sel('e-sub', ST.subjects.map(function (s) { return [s.slug, s.name]; }), d.subject), sType = sel('e-type', Object.keys(ST.TYPES).map(function (k) { return [k, ST.TYPES[k]]; }), d.type), sDiff = sel('e-diff', Object.keys(ST.DIFFS).map(function (k) { return [k, ST.DIFFS[k]]; }), d.diff);
      var sCon = ST.el('select', { class: 'inp', id: 'e-con' }); var fillCon = function () { sCon.replaceChildren(ST.el('option', { value: '', text: 'عام' })); (ST.subject(sSub.value).concepts || []).forEach(function (c) { sCon.appendChild(ST.el('option', { value: c[0], text: c[0] })); }); sCon.value = d.concept || ''; }; fillCon(); sSub.addEventListener('change', function () { d.concept = ''; fillCon(); });
      F.appendChild(ST.el('div', { class: 'fgrid' }, fld('e-sub', 'المادة', sSub), fld('e-type', 'نوع السؤال', sType), fld('e-diff', 'الصعوبة', sDiff), fld('e-con', 'المفهوم المرتبط', sCon)));
      var tq = ST.el('textarea', { class: 'inp', id: 'e-q', dir: 'auto', rows: 3 }); tq.value = d.q; F.appendChild(fld('e-q', 'نص السؤال', tq));
      var body = ST.el('div'); F.appendChild(body); var te = ST.el('textarea', { class: 'inp', id: 'e-ex', dir: 'auto', rows: 2 }); te.value = d.explain; F.appendChild(fld('e-ex', 'تفسير الإجابة', te)); F.appendChild(errBox);
      var typeBody = function () {
        body.replaceChildren(); var T = sType.value;
        if (T === 'mcq' || T === 'apply' || T === 'hots' || T === 'image') {
          var img = T === 'image'; if (!Array.isArray(d.options) || (img !== (typeof d.options[0] === 'object'))) { d.options = img ? [{ g: 'circle', t: '' }, { g: 'square', t: '' }, { g: 'triangle', t: '' }] : ['', '', '']; d.answer = 0; }
          var box = ST.el('div'); body.append(ST.el('div', { class: 'lbl', text: 'الخيارات (اختاري الدائرة بجانب الإجابة الصحيحة)' }), box);
          var redraw = function () { box.replaceChildren(); d.options.forEach(function (o, i) {
            var rad = ST.el('input', { type: 'radio', name: 'e-ans', 'aria-label': 'الإجابة الصحيحة هي الخيار ' + (i + 1) }); rad.checked = d.answer === i; rad.addEventListener('change', function () { d.answer = i; });
            var inp = ST.el('input', { class: 'inp', dir: 'auto', 'aria-label': 'الخيار ' + (i + 1), value: img ? o.t : o }); inp.addEventListener('input', function () { if (img) o.t = inp.value; else d.options[i] = inp.value; });
            var g = null; if (img) { g = ST.el('select', { class: 'inp', style: 'max-width:150px', 'aria-label': 'الرسم' }); ST.glyphKeys.forEach(function (k) { g.appendChild(ST.el('option', { value: k, text: k })); }); if (ST.glyphKeys.indexOf(o.g) < 0) g.appendChild(ST.el('option', { value: o.g, text: o.g })); g.value = o.g; g.addEventListener('change', function () { o.g = g.value; }); }
            box.appendChild(ST.el('div', { class: 'row mt1' }, rad, g, ST.el('div', { style: 'flex:1;min-width:160px' }, inp), ST.el('button', { type: 'button', class: 'btn btn-sm btn-ghost', 'aria-label': 'حذف الخيار', text: '✕', onclick: function () { if (d.options.length <= 2) { ST.toast('يلزم خياران على الأقل.'); return; } d.options.splice(i, 1); if (d.answer >= d.options.length) d.answer = 0; else if (d.answer > i) d.answer--; redraw(); } })));
          }); box.appendChild(ST.el('button', { type: 'button', class: 'btn btn-sm mt1', text: 'إضافة خيار', onclick: function () { if (d.options.length >= 6) { ST.toast('الحد الأقصى ٦ خيارات.'); return; } d.options.push(img ? { g: 'circle', t: '' } : ''); redraw(); } })); }; redraw();
        } else if (T === 'tf') {
          var a = typeof d.answer === 'boolean' ? d.answer : true; d.answer = a;
          body.append(ST.el('div', { class: 'lbl', text: 'الحكم الصحيح للعبارة' }), ST.el('div', { class: 'row' }, [[true, 'صح'], [false, 'خطأ']].map(function (x) { var r = ST.el('input', { type: 'radio', name: 'e-tf', id: 'tf' + x[0] }); r.checked = d.answer === x[0]; r.addEventListener('change', function () { d.answer = x[0]; }); return ST.el('label', { class: 'check', for: 'tf' + x[0] }, r, x[1]); })));
        } else if (T === 'fill') {
          var ta = ST.el('textarea', { class: 'inp', id: 'e-acc', dir: 'auto', rows: 2 }); ta.value = (d.accept || []).join('\n'); ta.addEventListener('input', function () { d.accept = ta.value.split(/\n|،|,/).map(function (x) { return x.trim(); }).filter(Boolean); });
          d.accept = (d.accept || []); body.append(ST.el('p', { class: 'muted', text: 'ضعي فراغًا بكتابة ____ في نص السؤال. اكتبي كل إجابة مقبولة في سطر مستقل.' }), fld('e-acc', 'الإجابات المقبولة', ta));
        } else if (T === 'match') {
          if (!Array.isArray(d.pairs)) d.pairs = [['', ''], ['', '']]; var box2 = ST.el('div'); body.append(ST.el('div', { class: 'lbl', text: 'الأزواج المتطابقة' }), box2);
          var rd2 = function () { box2.replaceChildren(); d.pairs.forEach(function (p, i) { var a = ST.el('input', { class: 'inp', dir: 'auto', 'aria-label': 'العنصر ' + (i + 1), value: p[0] }), b = ST.el('input', { class: 'inp', dir: 'auto', 'aria-label': 'ما يطابقه ' + (i + 1), value: p[1] }); a.addEventListener('input', function () { p[0] = a.value; }); b.addEventListener('input', function () { p[1] = b.value; }); box2.appendChild(ST.el('div', { class: 'row mt1' }, ST.el('div', { style: 'flex:1;min-width:130px' }, a), '↔', ST.el('div', { style: 'flex:1;min-width:130px' }, b), ST.el('button', { type: 'button', class: 'btn btn-sm btn-ghost', 'aria-label': 'حذف الزوج', text: '✕', onclick: function () { if (d.pairs.length <= 2) { ST.toast('يلزم زوجان على الأقل.'); return; } d.pairs.splice(i, 1); rd2(); } }))); }); box2.appendChild(ST.el('button', { type: 'button', class: 'btn btn-sm mt1', text: 'إضافة زوج', onclick: function () { if (d.pairs.length >= 6) { ST.toast('الحد الأقصى ٦ أزواج.'); return; } d.pairs.push(['', '']); rd2(); } })); }; rd2();
        } else if (T === 'order') {
          if (!Array.isArray(d.items)) d.items = ['', '']; var box3 = ST.el('div'); body.append(ST.el('div', { class: 'lbl', text: 'العناصر بالترتيب الصحيح (من الأول إلى الأخير)' }), box3);
          var rd3 = function () { box3.replaceChildren(); d.items.forEach(function (t, i) { var inp = ST.el('input', { class: 'inp', dir: 'auto', 'aria-label': 'العنصر ' + (i + 1), value: t }); inp.addEventListener('input', function () { d.items[i] = inp.value; }); box3.appendChild(ST.el('div', { class: 'row mt1' }, ST.el('span', { class: 'badge', text: i + 1 }), ST.el('div', { style: 'flex:1' }, inp), ST.el('button', { type: 'button', class: 'btn btn-sm btn-ghost', 'aria-label': 'حذف العنصر', text: '✕', onclick: function () { if (d.items.length <= 2) { ST.toast('يلزم عنصران على الأقل.'); return; } d.items.splice(i, 1); rd3(); } }))); }); box3.appendChild(ST.el('button', { type: 'button', class: 'btn btn-sm mt1', text: 'إضافة عنصر', onclick: function () { if (d.items.length >= 7) { ST.toast('الحد الأقصى ٧ عناصر.'); return; } d.items.push(''); rd3(); } })); }; rd3();
        }
      };
      sType.addEventListener('change', typeBody); typeBody();
      var go = function () {
        var T = sType.value, o = { id: d.id || ST.bank.newId(sSub.value), subject: sSub.value, type: T, diff: sDiff.value, concept: sCon.value, q: tq.value.trim(), explain: te.value.trim() };
        if (T === 'mcq' || T === 'apply' || T === 'hots') { o.options = d.options.map(function (x) { return String(x).trim(); }); o.answer = d.answer; }
        else if (T === 'image') { o.options = d.options.map(function (x) { return { g: x.g, t: x.t.trim() }; }); o.answer = d.answer; }
        else if (T === 'tf') o.answer = d.answer; else if (T === 'fill') o.accept = (d.accept || []).map(function (x) { return String(x).trim(); }).filter(Boolean);
        else if (T === 'match') o.pairs = d.pairs.map(function (p) { return [String(p[0]).trim(), String(p[1]).trim()]; }); else if (T === 'order') o.items = d.items.map(function (x) { return String(x).trim(); });
        var e = ST.validateQuestion(o); if (e.length) { errBox.replaceChildren(ST.el('div', { class: 'fb bad' }, 'يرجى إصلاح ما يلي:', ST.el('ul', null, e.map(function (x) { return ST.el('li', { text: x }); })))); return false; }
        ST.bank.save(o); draw(); ST.toast(isNew ? 'أُضيف السؤال إلى البنك المحلي.' : 'حُفظ التعديل محليًا.', 'ok'); return true;
      };
      ST.modal({ title: isNew ? 'إضافة سؤال' : 'تعديل السؤال', body: F, wide: true, actions: [{ label: 'إلغاء', value: false, cls: 'btn-ghost' }, { label: 'معاينة', value: 'prev', cls: '', keep: true }, { label: 'حفظ السؤال', value: true, cls: 'btn-primary', keep: true }], onAction: function (v) { if (v === 'prev') { var T = sType.value; var o = { id: 'tmp', subject: sSub.value, type: T, diff: sDiff.value, q: tq.value.trim(), explain: te.value.trim() || '—', options: d.options, answer: d.answer, accept: d.accept, pairs: d.pairs, items: d.items }; var er = ST.validateQuestion(o); if (er.length) { errBox.replaceChildren(ST.el('div', { class: 'fb bad' }, er.join('، '))); } else { errBox.replaceChildren(); preview(o); } return false; } if (v === true) return go(); return true; } });
    }
    draw();
  }
  document.addEventListener('st:ready', function () { var r = ST.$('#qbank-root'); if (r) mount(r); });
})();
