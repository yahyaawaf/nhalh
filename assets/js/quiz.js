/* نظام الاختبارات الإلكترونية */
(function () {
  'use strict'; var ST = window.ST = window.ST || {};
  var Q = ST.Q;
  function confetti() {
    if (ST.reduced()) return;
    var c = ST.el('canvas', { class: 'confetti', 'aria-hidden': 'true' }); document.body.appendChild(c);
    var x = c.getContext('2d'); c.width = innerWidth; c.height = innerHeight;
    var cols = ['#D4AF37', '#126B60', '#B9E2F5', '#F5F7FA', '#5fe0a8'], P = [];
    for (var i = 0; i < 110; i++) P.push({ x: c.width / 2 + (Math.random() - .5) * 200, y: c.height * .45, vx: (Math.random() - .5) * 11, vy: -Math.random() * 12 - 3, r: Math.random() * 6 + 3, c: cols[i % 5], rot: Math.random() * 6 });
    var t0 = performance.now();
    (function f(t) { var dt = t - t0; x.clearRect(0, 0, c.width, c.height); P.forEach(function (p) { p.vy += .32; p.x += p.vx; p.y += p.vy; p.rot += .1; x.save(); x.translate(p.x, p.y); x.rotate(p.rot); x.fillStyle = p.c; x.globalAlpha = Math.max(0, 1 - dt / 2200); x.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); x.restore(); }); if (dt < 2200) requestAnimationFrame(f); else c.remove(); })(t0);
  }
  ST.confetti = confetti;
  var MSG = { master: ['ما شاء الله! أداء متقن، واصلي هذا التميّز.', 'إنجاز رائع! أتقنتِ هذا الدرس.'], good: ['أحسنتِ! أنتِ على الطريق الصحيح، راجعي القليل وتصلين إلى الإتقان.'], dev: ['محاولة جيدة! كل محاولة تقرّبك من الإتقان، راجعي المفاهيم الظاهرة وأعيدي الاختبار.'], need: ['لا بأس، التعلم رحلة. ابدئي بمراجعة الدرس ثم جرّبي الاختبار التدريبي من جديد.'] };

  function mount(root) {
    var fixed = root.getAttribute('data-subject') || '';
    var S = null; // حالة التشغيل
    var cfgSaved = ST.store.get('quiz.cfg', {});
    function setup() {
      root.replaceChildren(); document.body.classList.remove('quiz-run');
      var prof = ST.profile.get();
      var f = ST.el('form', { class: 'glass card', novalidate: '' });
      f.appendChild(ST.el('h2', { text: 'إعداد الاختبار' }));
      f.appendChild(ST.el('p', { class: 'muted', text: 'بيانات المتعلمة اختيارية، وتُحفظ على هذا الجهاز والمتصفح فقط ولا تُرسل إلى أي جهة.' }));
      var g1 = ST.el('div', { class: 'fgrid' });
      var fld = function (id, label, node) { return ST.el('div', { class: 'field' }, ST.el('label', { for: id, text: label }), node); };
      var iName = ST.el('input', { id: 'f-name', class: 'inp', maxlength: 40, placeholder: 'اسم عرض أو رمز (اختياري)', value: prof.name || '', autocomplete: 'off' });
      var iGrade = ST.el('select', { id: 'f-grade', class: 'inp' }, ST.el('option', { value: '', text: '— غير محدد —' })); ST.GRADES.forEach(function (g) { iGrade.appendChild(ST.el('option', { value: g, text: g })); }); iGrade.value = prof.grade || '';
      var iSec = ST.el('input', { id: 'f-sec', class: 'inp', maxlength: 12, placeholder: 'مثال: ٣/أ', value: prof.section || '' });
      g1.append(fld('f-name', 'اسم العرض أو الرمز', iName), fld('f-grade', 'الصف الدراسي', iGrade), fld('f-sec', 'الشعبة', iSec)); f.appendChild(g1);
      var g2 = ST.el('div', { class: 'fgrid' });
      var iSub = ST.el('select', { id: 'f-sub', class: 'inp' });
      if (!fixed) iSub.appendChild(ST.el('option', { value: 'all', text: 'اختبار شامل (كل التخصصات)' }));
      ST.subjects.forEach(function (s) { if (!fixed || fixed === s.slug) iSub.appendChild(ST.el('option', { value: s.slug, text: s.name + ' — ' + s.lesson })); });
      iSub.value = fixed || cfgSaved.sub || 'all';
      var qs = new URLSearchParams(location.search); if (!fixed && qs.get('s') && ST.subject(qs.get('s'))) iSub.value = qs.get('s');
      var iMode = ST.el('select', { id: 'f-mode', class: 'inp' }); [['practice', 'اختبار تدريبي (تغذية راجعة بعد كل سؤال)'], ['final', 'اختبار نهائي (النتيجة والمراجعة في النهاية)'], ['pre', 'تقويم قبلي (٥ أسئلة سهلة للتشخيص)']].forEach(function (m) { iMode.appendChild(ST.el('option', { value: m[0], text: m[1] })); }); iMode.value = cfgSaved.mode || 'practice'; if (qs.get('m') && ['practice', 'final', 'pre'].indexOf(qs.get('m')) > -1) iMode.value = qs.get('m');
      var iDiff = ST.el('select', { id: 'f-diff', class: 'inp' }); [['all', 'كل المستويات'], ['easy', 'سهل'], ['medium', 'متوسط'], ['hard', 'صعب']].forEach(function (m) { iDiff.appendChild(ST.el('option', { value: m[0], text: m[1] })); }); iDiff.value = cfgSaved.diff || 'all';
      var iCnt = ST.el('select', { id: 'f-cnt', class: 'inp' }); [5, 10, 15, 20, 30, 'all'].forEach(function (n) { iCnt.appendChild(ST.el('option', { value: n, text: n === 'all' ? 'كل الأسئلة المتاحة' : n + ' أسئلة' })); }); iCnt.value = cfgSaved.cnt || 10;
      var iTitle = ST.el('input', { id: 'f-title', class: 'inp', maxlength: 80 });
      g2.append(fld('f-sub', 'التخصص', iSub), fld('f-mode', 'نمط الاختبار', iMode), fld('f-diff', 'مستوى الصعوبة', iDiff), fld('f-cnt', 'عدد الأسئلة', iCnt), fld('f-title', 'عنوان الاختبار', iTitle)); f.appendChild(g2);
      var cT = ST.el('input', { type: 'checkbox', id: 'f-timer' }); cT.checked = !!cfgSaved.timer;
      var cI = ST.el('input', { type: 'checkbox', id: 'f-inter' }); cI.checked = cfgSaved.inter !== false;
      f.appendChild(ST.el('label', { class: 'check', for: 'f-timer' }, cT, 'مؤقت اختياري (' + ST.cfg.secPerQ + ' ثانية لكل سؤال تقريبًا)'));
      f.appendChild(ST.el('label', { class: 'check', for: 'f-inter' }, cI, 'تضمين أسئلة المطابقة والترتيب والإكمال'));
      var info = ST.el('p', { class: 'muted', id: 'f-info', role: 'status' }); f.appendChild(info);
      var autoTitle = function () { if (!iTitle.dataset.edited) { var s = ST.subject(iSub.value); iTitle.value = (iMode.value === 'pre' ? 'تقويم قبلي: ' : iMode.value === 'final' ? 'اختبار نهائي: ' : 'اختبار تدريبي: ') + (s ? s.lesson : 'اختبار شامل'); } };
      iTitle.addEventListener('input', function () { iTitle.dataset.edited = '1'; });
      var pool = function () { return pickPool(iSub.value, iDiff.value, cI.checked, iMode.value); };
      var upd = function () { autoTitle(); var n = pool().length; info.textContent = 'عدد الأسئلة المتاحة بهذه الإعدادات: ' + n + (n === 0 ? ' — غيّري المستوى أو فعّلي كل الأنواع.' : ''); if (iMode.value === 'pre') { iCnt.value = 5; } };
      [iSub, iMode, iDiff, cI].forEach(function (x) { x.addEventListener('change', upd); }); upd();
      var go = ST.el('button', { type: 'submit', class: 'btn btn-gold btn-lg', text: 'ابدئي الاختبار' }); f.appendChild(ST.el('div', { class: 'row mt2' }, go, ST.el('a', { class: 'btn btn-ghost', href: ST.url('pages/results.html'), text: 'عرض نتائجي السابقة' })));
      f.addEventListener('submit', function (e) {
        e.preventDefault(); var p = pool(); if (!p.length) { ST.toast('لا توجد أسئلة مطابقة لهذه الإعدادات.', 'bad'); return; }
        var cnt = iCnt.value === 'all' ? p.length : Math.min(+iCnt.value, p.length);
        var learner = { name: iName.value.trim(), grade: iGrade.value, section: iSec.value.trim() };
        ST.profile.set(learner); ST.store.set('quiz.cfg', { sub: fixed ? '' : iSub.value, mode: iMode.value, diff: iDiff.value, cnt: iCnt.value, timer: cT.checked, inter: cI.checked });
        start({ sub: iSub.value, mode: iMode.value, diff: iDiff.value, title: iTitle.value.trim() || 'اختبار', timer: cT.checked, learner: learner, qs: ST.shuffle(p).slice(0, cnt) });
      });
      root.appendChild(f);
      var live = ST.el('div', { class: 'glass card mt2' }, ST.el('h3', { text: 'محاولاتك الأخيرة' })); var last = ST.attempts.list().filter(function (a) { return !fixed || a.subject === fixed; }).slice(-3).reverse();
      if (!last.length) live.appendChild(ST.el('div', { class: 'empty' }, ST.el('b', { text: 'لا توجد محاولات بعد' }), 'أكملي أول اختبار لتظهر نتيجتك هنا.'));
      else last.forEach(function (a) { live.appendChild(ST.el('p', { class: 'mb0' }, ST.el('b', { text: a.title }), ' — ', a.percent + '% (' + a.score + '/' + a.total + ') · ' + a.date)); });
      root.appendChild(live);
    }
    function pickPool(sub, diff, inter, mode) {
      var all = sub === 'all' ? ST.bank.all() : ST.bank.bySubject(sub);
      all = all.filter(function (q) { return !ST.validateQuestion(q).length; });
      if (diff !== 'all') all = all.filter(function (q) { return q.diff === diff; });
      if (mode === 'pre' && diff === 'all') { var e = all.filter(function (q) { return q.diff === 'easy' && Q.isChoice(q.type); }); if (e.length >= 3) all = e; }
      if (!inter) all = all.filter(function (q) { return Q.isChoice(q.type) || q.type === 'fill' && false; });
      return all;
    }
    function start(c) {
      S = { c: c, i: 0, st: c.qs.map(function (q) { return { ans: null, order: null, rights: null, checked: false, touched: false, ok: false }; }), t0: Date.now(), left: c.timer ? c.qs.length * ST.cfg.secPerQ : 0, tid: null, done: false };
      document.body.classList.add('quiz-run');
      if (c.timer) { S.tid = setInterval(function () { S.left--; var t = ST.$('#qtimer'); if (t) { t.textContent = ST.fmtDur(S.left); t.classList.toggle('low', S.left <= 30); } if (S.left <= 0) { clearInterval(S.tid); ST.toast('انتهى الوقت — جرى تسليم الاختبار تلقائيًا.', 'bad'); submit(true); } }, 1000); }
      show();
    }
    var practice = function () { return S.c.mode !== 'final'; };
    var ctl = null;
    function show() {
      root.replaceChildren(); var c = S.c, n = c.qs.length, q = c.qs[S.i], st = S.st[S.i];
      var card = ST.el('div', { class: 'glass qcard' });
      var top = ST.el('div', { class: 'qtop' }, ST.el('span', { text: 'السؤال ' + (S.i + 1) + ' من ' + n }), ST.el('span', { class: 'badge info', text: c.title }));
      if (c.timer) top.appendChild(ST.el('span', { class: 'timer', id: 'qtimer', role: 'timer', 'aria-label': 'الوقت المتبقي', text: ST.fmtDur(S.left) }));
      card.appendChild(top);
      var answeredN = S.st.filter(function (x, i) { return x.checked || Q.isAnswered(c.qs[i], x.ans) && (c.qs[i].type !== 'order' || x.touched); }).length;
      card.appendChild(ST.el('div', { class: 'bar qprog', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': n, 'aria-valuenow': answeredN, 'aria-label': 'التقدم في الاختبار' }, ST.el('span', { style: 'width:' + Math.round(100 * answeredN / n) + '%' })));
      var qb = ST.el('div'); card.appendChild(qb);
      var auto = practice() && Q.isChoice(q.type);
      ctl = Q.render(qb, q, { value: st.ans, order: st.order, rights: st.rights, touched: st.touched, autoCheck: auto, onChange: function (v) { st.ans = v; if (q.type === 'order') st.touched = true; refreshBtns(); }, onCheck: function (cc) { afterCheck(cc); }, onEnter: function () { if (practice() && !st.checked) doCheck(); } });
      st.order = ctl.order || st.order; st.rights = ctl.rights || st.rights;
      if (st.checked) { ctl.check(); }
      var nav = ST.el('div', { class: 'qnav' }); card.appendChild(nav);
      var bPrev = ST.el('button', { type: 'button', class: 'btn', text: 'السابق', disabled: S.i === 0, onclick: function () { go(S.i - 1); } });
      var bCheck = ST.el('button', { type: 'button', class: 'btn btn-gold', text: 'تحقّقي من الإجابة', onclick: doCheck });
      var bNext = ST.el('button', { type: 'button', class: 'btn btn-primary', onclick: function () { if (S.i < n - 1) go(S.i + 1); else review(); } });
      function refreshBtns() { bCheck.disabled = !ctl.answered(); bNext.textContent = S.i < n - 1 ? 'التالي' : (practice() ? 'إنهاء الاختبار' : 'مراجعة وتسليم'); if (practice()) bNext.disabled = !st.checked; }
      function doCheck() { if (st.checked || !ctl.answered()) return; ctl.check(); afterCheck(ctl); }
      function afterCheck() { st.checked = true; st.ok = Q.isCorrect(q, ctl.get()); st.ans = ctl.get(); bCheck.hidden = true; refreshBtns(); bNext.focus(); }
      nav.appendChild(bPrev); if (practice() && !st.checked && !auto) nav.appendChild(bCheck); nav.appendChild(bNext);
      if (!practice()) nav.appendChild(ST.el('button', { type: 'button', class: 'btn btn-ghost', text: 'مراجعة وتسليم', onclick: review }));
      if (practice() && st.checked) bCheck.hidden = true;
      refreshBtns();
      var map = ST.el('div', { class: 'qmap', role: 'group', 'aria-label': 'خريطة الأسئلة' });
      c.qs.forEach(function (qq, i) { var s2 = S.st[i], cls = (i === S.i ? 'cur ' : '') + (practice() && s2.checked ? (s2.ok ? 'ok' : 'no') : (Q.isAnswered(qq, s2.ans) && (qq.type !== 'order' || s2.touched) ? 'done' : '')); map.appendChild(ST.el('button', { type: 'button', class: cls, 'aria-label': 'السؤال ' + (i + 1), 'aria-current': i === S.i ? 'step' : null, text: i + 1, onclick: function () { go(i); } })); });
      card.appendChild(map); root.appendChild(card); ctl.focus();
    }
    function save() { var st = S.st[S.i]; if (ctl) { st.ans = ctl.get(); } }
    function go(i) { save(); S.i = i; show(); window.scrollTo({ top: 0, behavior: ST.reduced() ? 'auto' : 'smooth' }); }
    function review() {
      save(); root.replaceChildren(); var c = S.c, card = ST.el('div', { class: 'glass card' }); card.appendChild(ST.el('h2', { text: 'مراجعة الإجابات قبل التسليم' }));
      var un = 0, list = ST.el('div', { class: 'grid g4' });
      c.qs.forEach(function (q, i) { var st = S.st[i], a = Q.isAnswered(q, st.ans) && (q.type !== 'order' || st.touched || st.checked); if (!a) un++; list.appendChild(ST.el('button', { type: 'button', class: 'btn btn-sm ' + (a ? '' : 'btn-danger'), onclick: function () { S.i = i; show(); } }, 'سؤال ' + (i + 1) + ' — ' + (a ? 'تمت الإجابة' : 'بلا إجابة'))); });
      card.appendChild(ST.el('p', { text: un ? 'لديك ' + un + ' سؤال دون إجابة. يمكنك العودة إليها أو التسليم كما هي (تُحتسب خاطئة).' : 'أجبتِ عن جميع الأسئلة. يمكنك التسليم الآن.' })); card.appendChild(list);
      card.appendChild(ST.el('div', { class: 'row mt2' }, ST.el('button', { type: 'button', class: 'btn', text: 'العودة للأسئلة', onclick: function () { S.i = 0; show(); } }), ST.el('button', { type: 'button', class: 'btn btn-gold btn-lg', text: 'تسليم الاختبار', onclick: function () { ST.confirm('هل تريدين تسليم الاختبار الآن؟', { ok: 'تسليم', danger: false }).then(function (y) { if (y) submit(); }); } })));
      root.appendChild(card);
    }
    function submit() {
      if (S.done) return; S.done = true; clearInterval(S.tid); var c = S.c, n = c.qs.length, correct = 0, un = 0, det = [], weak = {};
      c.qs.forEach(function (q, i) {
        var st = S.st[i], a = st.ans, ans = Q.isAnswered(q, a) && (q.type !== 'order' || st.touched || st.checked), ok = ans && Q.isCorrect(q, a);
        if (!ans) un++; if (ok) correct++; else weak[q.concept || 'عام'] = (weak[q.concept || 'عام'] || 0) + 1;
        det.push({ id: q.id, ok: ok, q: q.q, you: ans ? Q.youText(q, a) : 'لم تُجَب', right: Q.rightText(q), explain: q.explain, concept: q.concept || '' });
      });
      var pct = Math.round(100 * correct / n), dur = Math.round((Date.now() - S.t0) / 1000), mst = ST.mastery(pct);
      var key = (c.learner.name || 'زائر') + '|' + c.sub + '|' + c.mode;
      var prev = ST.attempts.list().filter(function (a) { return (a.learner || 'زائر') + '|' + a.subject + '|' + a.mode === (c.learner.name || 'زائر') + '|' + c.sub + '|' + c.mode; }).length;
      var d = new Date(S.t0);
      var att = { id: ST.uid(), ts: new Date().toISOString(), date: ST.fmtDate(d), time: ST.fmtTime(d), subject: c.sub, subjectName: c.sub === 'all' ? 'اختبار شامل' : (ST.subject(c.sub) || {}).name, title: c.title, mode: c.mode, learner: c.learner.name || 'زائر', grade: c.learner.grade, section: c.learner.section, total: n, score: correct, percent: pct, correct: correct, wrong: n - correct - un, unanswered: un, duration: dur, mastery: mst.label, attemptNo: prev + 1, review: Object.keys(weak), details: det, demo: false };
      ST.attempts.add(att); S.att = att; result(att, weak);
    }
    function result(att, weak) {
      document.body.classList.remove('quiz-run'); root.replaceChildren(); var m = ST.mastery(att.percent);
      var wrap = ST.el('div', { class: 'print-area-keep' }); wrap.appendChild(ST.el('div', { class: 'print-only' }, ST.el('h2', { text: 'المعلمة الذكية | Smart Teacher — نتيجة اختبار' }), ST.el('p', { text: 'الطالبة: ' + att.learner + ' · ' + att.grade + ' ' + att.section })));
      var hero = ST.el('div', { class: 'glass rhero' }, ST.charts.ring(att.percent, 'النسبة المئوية ' + att.percent), ST.el('div', null, ST.el('h2', { class: 'mt0', text: att.title }), ST.el('p', null, ST.el('span', { class: 'badge ' + m.cls, text: 'المستوى: ' + m.label }), ' ', ST.el('span', { class: 'badge info', text: 'المحاولة رقم ' + att.attemptNo })), ST.el('p', { text: ST.pick(MSG[m.key]) })));
      wrap.appendChild(hero);
      wrap.appendChild(ST.el('div', { class: 'statrow mt2' }, [['الدرجة', att.score + ' / ' + att.total], ['الصحيحة', att.correct], ['الخاطئة', att.wrong], ['بلا إجابة', att.unanswered], ['المدة', ST.fmtDur(att.duration)]].map(function (x) { return ST.el('div', { class: 'stat' }, ST.el('b', { text: x[1] }), x[0]); })));
      var wk = ST.el('div', { class: 'glass card mt2' }, ST.el('h3', { text: 'المفاهيم التي تحتاج إلى مراجعة' }));
      if (!att.review.length || (att.review.length === 1 && att.review[0] === 'عام' && att.percent === 100)) wk.appendChild(ST.el('p', { text: 'لا توجد مفاهيم تحتاج مراجعة. أداء ممتاز!' }));
      else { var u = ST.el('ul'); Object.keys(weak).forEach(function (k) { u.appendChild(ST.el('li', { text: k + ' — ' + weak[k] + ' سؤال' })); }); wk.appendChild(u); }
      wrap.appendChild(wk);
      var rv = ST.el('div', { class: 'glass card mt2' }, ST.el('h3', { text: S.c.mode === 'final' ? 'مراجعة الأخطاء' : 'مراجعة الأسئلة' })), shown = 0;
      att.details.forEach(function (d, i) { if (d.ok && S.c.mode === 'final') return; shown++; rv.appendChild(ST.el('div', { class: 'rev ' + (d.ok ? 'ok' : 'bad') }, ST.el('b', { dir: 'auto', text: (i + 1) + '. ' + d.q }), ST.el('p', { class: 'mb0', dir: 'auto' }, 'إجابتك: ', d.you), ST.el('p', { class: 'mb0', dir: 'auto' }, 'الصحيح: ', d.right), ST.el('p', { class: 'muted mb0', dir: 'auto', text: d.explain }))); });
      if (!shown) rv.appendChild(ST.el('p', { text: 'لا توجد أخطاء لمراجعتها.' })); wrap.appendChild(rv);
      root.appendChild(wrap);
      var acts = ST.el('div', { class: 'row mt2 no-print' });
      acts.appendChild(ST.el('button', { type: 'button', class: 'btn btn-gold', text: 'إعادة الاختبار', onclick: function () { var c = S.c; start({ sub: c.sub, mode: c.mode, diff: c.diff, title: c.title, timer: c.timer, learner: c.learner, qs: ST.shuffle(c.qs) }); } }));
      acts.appendChild(ST.el('button', { type: 'button', class: 'btn', text: 'اختبار جديد', onclick: setup }));
      acts.appendChild(ST.el('button', { type: 'button', class: 'btn', text: 'طباعة النتيجة', onclick: function () { ST.printEl(wrap); } }));
      acts.appendChild(ST.el('a', { class: 'btn', href: ST.url('pages/results.html'), text: 'كل النتائج' }));
      if (att.percent >= ST.cfg.certMin) acts.appendChild(ST.el('a', { class: 'btn btn-primary', href: ST.url('pages/certificates.html?a=' + att.id), text: 'شهادة الإنجاز' }));
      root.appendChild(acts);
      if (att.percent >= 80) confetti();
      window.scrollTo({ top: 0 });
    }
    setup();
    ST.quizTest = { start: start, state: function () { return S; }, submit: submit };
  }
  document.addEventListener('st:ready', function () { var r = ST.$('#quiz-root'); if (r) mount(r); });
})();
