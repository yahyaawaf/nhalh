/* محرك عرض الأسئلة وتصحيحها (مشترك بين الاختبارات والألعاب والدروس) */
(function () {
  'use strict'; var ST = window.ST = window.ST || {};
  var Q = ST.Q = {};
  Q.isChoice = function (t) { return t === 'mcq' || t === 'apply' || t === 'hots' || t === 'image' || t === 'tf'; };
  Q.opts = function (q) { return q.type === 'tf' ? ['صح', 'خطأ'] : q.options; };
  Q.correctIdx = function (q) { return q.type === 'tf' ? (q.answer ? 0 : 1) : q.answer; };
  Q.isCorrect = function (q, a) {
    if (a == null) return false;
    if (Q.isChoice(q.type)) return a === Q.correctIdx(q);
    if (q.type === 'fill') { var n = ST.norm(a); return !!n && q.accept.some(function (x) { return ST.norm(x) === n; }); }
    if (q.type === 'match') return Array.isArray(a) && q.pairs.every(function (p, i) { return a[i] === p[1]; });
    if (q.type === 'order') return Array.isArray(a) && a.length === q.items.length && a.every(function (x, i) { return x === q.items[i]; });
    return false;
  };
  Q.isAnswered = function (q, a) {
    if (a == null) return false;
    if (q.type === 'fill') return !!String(a).trim();
    if (q.type === 'match') return Array.isArray(a) && a.some(Boolean);
    return true;
  };
  var lab = function (o) { return typeof o === 'string' ? o : o.t; };
  Q.rightText = function (q) {
    if (Q.isChoice(q.type)) return lab(Q.opts(q)[Q.correctIdx(q)]);
    if (q.type === 'fill') return q.accept[0];
    if (q.type === 'match') return q.pairs.map(function (p) { return p[0] + ' ← ' + p[1]; }).join('، ');
    return q.items.join(' ← ');
  };
  Q.youText = function (q, a) {
    if (!Q.isAnswered(q, a)) return 'لم تُجَب';
    if (Q.isChoice(q.type)) return lab(Q.opts(q)[a]);
    if (q.type === 'fill') return String(a);
    if (q.type === 'match') return q.pairs.map(function (p, i) { return p[0] + ' ← ' + (a[i] || '؟'); }).join('، ');
    return a.join(' ← ');
  };
  var K = ['أ', 'ب', 'ج', 'د', 'هـ', 'و'];
  /* يبني السؤال داخل container ويعيد متحكمًا */
  Q.render = function (box, q, o) {
    o = o || {}; box.replaceChildren();
    var ctl = { q: q, val: o.value == null ? null : o.value, locked: false }, T = q.type;
    var dirAuto = { dir: 'auto' };
    box.appendChild(ST.el('div', { class: 'qtype', text: ST.TYPES[T] + ' · ' + ST.DIFFS[q.diff] }));
    box.appendChild(ST.el('div', Object.assign({ class: 'qtext', id: 'qtext', tabindex: '-1' }, dirAuto), q.q));
    var area = ST.el('div'); box.appendChild(area);
    var onChange = function () { if (o.onChange) o.onChange(ctl.val); };
    if (Q.isChoice(T)) {
      var opts = Q.opts(q), order = o.order || (T === 'tf' ? opts.map(function (_, i) { return i; }) : ST.shuffle(opts.map(function (_, i) { return i; })));
      ctl.order = order;
      var wrap = ST.el('div', { class: 'qopts' + (T === 'image' ? ' img' : ''), role: 'radiogroup', 'aria-labelledby': 'qtext' });
      order.forEach(function (oi, di) {
        var op = opts[oi], b = ST.el('button', { type: 'button', class: 'qopt', role: 'radio', 'aria-checked': 'false', 'data-oi': oi, dir: 'auto' });
        if (T === 'image') b.innerHTML = ST.glyph(op.g);
        else b.appendChild(ST.el('span', { class: 'k', 'aria-hidden': 'true', text: T === 'tf' ? (oi === 0 ? '✓' : '✕') : K[di] }));
        b.appendChild(ST.el('span', { text: lab(op) }));
        b.addEventListener('click', function () { if (ctl.locked) return; ctl.val = oi; mark(); onChange(); if (o.autoCheck) { ctl.check(); if (o.onCheck) o.onCheck(ctl); } });
        wrap.appendChild(b);
      });
      area.appendChild(wrap);
      var mark = function () { ST.$$('.qopt', wrap).forEach(function (b) { var on = ctl.val != null && +b.getAttribute('data-oi') === ctl.val; b.classList.toggle('sel', on); b.setAttribute('aria-checked', on ? 'true' : 'false'); }); };
      ctl.mark = mark; mark();
      ctl.reveal = function () { var ci = Q.correctIdx(q); ST.$$('.qopt', wrap).forEach(function (b) { var oi = +b.getAttribute('data-oi'); b.disabled = true; b.classList.remove('sel'); if (oi === ci) b.classList.add('correct'); else if (oi === ctl.val) b.classList.add('wrong'); }); };
    } else if (T === 'fill') {
      var inp = ST.el('input', { type: 'text', class: 'inp', 'aria-label': 'اكتبي الإجابة هنا', dir: 'auto', autocomplete: 'off', placeholder: 'اكتبي إجابتك هنا' });
      if (ctl.val != null) inp.value = ctl.val;
      inp.addEventListener('input', function () { ctl.val = inp.value; onChange(); });
      inp.addEventListener('keydown', function (e) { if (e.key === 'Enter' && o.onEnter) { e.preventDefault(); o.onEnter(); } });
      area.appendChild(inp);
      ctl.reveal = function () { inp.disabled = true; inp.style.borderColor = Q.isCorrect(q, ctl.val) ? 'var(--ok)' : 'var(--bad)'; };
    } else if (T === 'match') {
      var rights = o.rights || ST.shuffle(q.pairs.map(function (p) { return p[1]; })); ctl.rights = rights;
      if (!Array.isArray(ctl.val)) ctl.val = q.pairs.map(function () { return ''; });
      var sels = [];
      q.pairs.forEach(function (p, i) {
        var sel = ST.el('select', { class: 'inp', 'aria-label': 'اختاري ما يناسب: ' + p[0], dir: 'auto' }, ST.el('option', { value: '', text: '— اختاري —' }));
        rights.forEach(function (r) { sel.appendChild(ST.el('option', { value: r, text: r })); });
        sel.value = ctl.val[i] || '';
        sel.addEventListener('change', function () { ctl.val[i] = sel.value; onChange(); });
        sels.push(sel); area.appendChild(ST.el('div', { class: 'mrow', 'data-i': i }, ST.el('div', { class: 'lt', dir: 'auto', text: p[0] }), sel));
      });
      ctl.reveal = function () { ST.$$('.mrow', area).forEach(function (r, i) { var ok = ctl.val[i] === q.pairs[i][1]; r.classList.add(ok ? 'correct' : 'wrong'); sels[i].disabled = true; if (!ok) r.appendChild(ST.el('div', { class: 'muted', style: 'grid-column:1/-1;font-size:.88rem', text: 'الصحيح: ' + q.pairs[i][1] })); }); };
    } else if (T === 'order') {
      if (!Array.isArray(ctl.val)) { var sh = ST.shuffle(q.items), g = 0; while (sh.join('|') === q.items.join('|') && g++ < 8) sh = ST.shuffle(q.items); ctl.val = sh; ctl.untouched = true; } else { ctl.untouched = !o.touched; }
      var ul = ST.el('ol', { class: 'ordl', 'aria-label': 'رتّبي العناصر باستخدام أزرار الأعلى والأسفل' }); area.appendChild(ul);
      var draw = function (focusIdx, dir) {
        ul.replaceChildren();
        ctl.val.forEach(function (t, i) {
          var up = ST.el('button', { type: 'button', 'aria-label': 'تحريك للأعلى', text: '▲', disabled: i === 0 || ctl.locked }), dn = ST.el('button', { type: 'button', 'aria-label': 'تحريك للأسفل', text: '▼', disabled: i === ctl.val.length - 1 || ctl.locked });
          var mv = function (d) { return function () { var j = i + d, a = ctl.val; var x = a[i]; a[i] = a[j]; a[j] = x; ctl.untouched = false; draw(j, d); onChange(); }; };
          up.addEventListener('click', mv(-1)); dn.addEventListener('click', mv(1));
          ul.appendChild(ST.el('li', null, ST.el('span', { class: 'badge', text: i + 1 }), ST.el('span', { class: 't', dir: 'auto', text: t }), ST.el('span', { class: 'mv' }, up, dn)));
        });
        if (focusIdx != null) { var li = ul.children[focusIdx]; var btn = li && li.querySelectorAll('button')[dir_idx(dir)]; if (btn && !btn.disabled) btn.focus(); else if (li) { var any = li.querySelector('button:not([disabled])'); if (any) any.focus(); } }
      };
      var dir_idx = function (d) { return d === -1 ? 0 : 1; };
      draw(); ctl.draw = draw;
      ctl.reveal = function () { ctl.locked = true; draw(); var ok = Q.isCorrect(q, ctl.val); ul.classList.add(ok ? 'correct' : 'wrong'); if (!ok) area.appendChild(ST.el('div', { class: 'muted mt1', dir: 'auto', text: 'الترتيب الصحيح: ' + q.items.join(' ← ') })); };
      // الترتيب الابتدائي لا يُعدّ إجابة حتى يحرّكه المتعلم أو يضغط "تحقق"
    }
    ctl.get = function () { return ctl.val; };
    ctl.answered = function () { if (T === 'order') return !ctl.untouched || ctl.confirmed; return Q.isAnswered(q, ctl.val); };
    ctl.check = function () {
      if (ctl.locked) return Q.isCorrect(q, ctl.val); ctl.locked = true; ctl.confirmed = true; ctl.reveal();
      var ok = Q.isCorrect(q, ctl.val);
      var fb = ST.el('div', { class: 'fb ' + (ok ? 'ok' : 'bad'), role: 'status', 'aria-live': 'polite' }, ok ? 'أحسنتِ! إجابة صحيحة.' : 'راجعي الإجابة.', ST.el('span', { dir: 'auto', text: (ok ? '' : 'الإجابة الصحيحة: ' + Q.rightText(q) + '. ') + q.explain }));
      box.appendChild(fb); ctl.fb = fb; return ok;
    };
    ctl.lock = function () { ctl.locked = true; if (ctl.reveal && o.lockOnly) return; };
    ctl.focus = function () { var t = ST.$('#qtext', box); if (t) t.focus({ preventScroll: true }); };
    return ctl;
  };
})();
