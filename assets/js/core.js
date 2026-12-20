/* المعلمة الذكية | Smart Teacher — core.js
   أدوات مشتركة: التخزين المحلي، السمات، القوائم، النوافذ، بنك الأسئلة الفعلي، سجل المحاولات. */
(function () {
  'use strict';
  var ST = window.ST = window.ST || {};
  ST.cfg = { ns: 'st.v1.', certMin: 60, trainer: 'نهلة العوفي', secPerQ: 45 };
  ST.ACTS = ['tps', 'kwl', 'cmap', 'frayer', 'solve', 'play', 'pbl', 'exit', 'practice'];
  ST.ACT_NAMES = { tps: 'فكّر، زاوج، شارك', kwl: 'جدول التعلم KWL', cmap: 'خريطة المفاهيم', frayer: 'نموذج فراير', solve: 'حل المشكلات', play: 'التعلم باللعب', pbl: 'التعلم القائم على المشروعات', exit: 'بطاقة الخروج', practice: 'التطبيق الموجّه' };


  ST.download = function (name, text, mime) { var b = new Blob([text], { type: mime + ';charset=utf-8' }), u = URL.createObjectURL(b), a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 1500); };
  /* طباعة عنصر واحد فقط من الصفحة */
  ST.printEl = function (el) {
    var marked = [], n = el;
    while (n && n !== document.body) { var p = n.parentNode; Array.prototype.forEach.call(p.children, function (c) { if (c !== n && c.tagName !== 'SCRIPT') { c.setAttribute('data-pa-hide', '1'); marked.push(c); } }); n = p; }
    var done = function () { marked.forEach(function (c) { c.removeAttribute('data-pa-hide'); }); window.removeEventListener('afterprint', done); };
    window.addEventListener('afterprint', done); window.print();
  };

  /* ---------- أدوات DOM ---------- */
  ST.$ = function (s, r) { return (r || document).querySelector(s); };
  ST.$$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  ST.el = function (tag, attrs) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k === 'class') e.className = v;
      else if (k === 'text') e.textContent = v;
      else if (k === 'html') e.innerHTML = v;
      else if (k.slice(0, 2) === 'on' && typeof v === 'function') e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? '' : v);
    });
    for (var i = 2; i < arguments.length; i++) ST._app(e, arguments[i]);
    return e;
  };
  ST._app = function (p, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) { c.forEach(function (x) { ST._app(p, x); }); return; }
    p.appendChild(c.nodeType ? c : document.createTextNode(String(c)));
  };
  ST.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  ST.uid = function () { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); };
  ST.shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  ST.pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  ST.reduced = function () { return document.documentElement.getAttribute('data-motion') === 'reduce' || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); };
  ST.root = function () { return document.body.getAttribute('data-root') || './'; };
  ST.url = function (p) { return ST.root() + p; };
  ST.ico = function (n, cls) { return '<svg viewBox="0 0 24 24" aria-hidden="true"' + (cls ? ' class="' + cls + '"' : '') + '>' + ((ST.icons || {})[n] || '') + '</svg>'; };

  /* ---------- تطبيع النص العربي للمقارنة ---------- */
  ST.norm = function (s) {
    s = String(s == null ? '' : s).toLowerCase();
    s = s.replace(/[\u064B-\u065F\u0670\u0640]/g, '');
    s = s.replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي');
    s = s.replace(/[٠-٩]/g, function (d) { return String(d.charCodeAt(0) - 1632); });
    s = s.replace(/[۰-۹]/g, function (d) { return String(d.charCodeAt(0) - 1776); });
    s = s.replace(/[₀-₉]/g, function (d) { return String(d.charCodeAt(0) - 8320); });
    s = s.replace(/[.,;:!?؟،؛"'«»()\[\]{}]/g, ' ').replace(/\s+/g, ' ').trim();
    return s;
  };

  /* ---------- التخزين المحلي (آمن مع بدائل) ---------- */
  var mem = {}, persistent = true;
  try { var tk = '__st_test__'; window.localStorage.setItem(tk, '1'); window.localStorage.removeItem(tk); } catch (e) { persistent = false; }
  ST.store = {
    persistent: persistent,
    get: function (k, d) {
      try {
        var raw = persistent ? window.localStorage.getItem(ST.cfg.ns + k) : mem[k];
        if (raw == null) return d;
        return JSON.parse(raw);
      } catch (e) { return d; }
    },
    set: function (k, v) {
      try { var raw = JSON.stringify(v); if (persistent) window.localStorage.setItem(ST.cfg.ns + k, raw); else mem[k] = raw; return true; }
      catch (e) { ST.toast('تعذّر الحفظ على هذا المتصفح. قد تكون مساحة التخزين ممتلئة أو معطّلة.', 'bad'); return false; }
    },
    del: function (k) { try { if (persistent) window.localStorage.removeItem(ST.cfg.ns + k); else delete mem[k]; } catch (e) {} },
    keys: function () {
      var out = [];
      try {
        if (persistent) { for (var i = 0; i < window.localStorage.length; i++) { var k = window.localStorage.key(i); if (k && k.indexOf(ST.cfg.ns) === 0) out.push(k.slice(ST.cfg.ns.length)); } }
        else out = Object.keys(mem);
      } catch (e) {}
      return out;
    }
  };

  /* ---------- السمات وإعدادات العرض ---------- */
  var root = document.documentElement;
  ST.applyPrefs = function () {
    var th = ST.store.get('theme', null);
    if (!th) th = (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) ? 'light' : 'dark';
    root.setAttribute('data-theme', th);
    root.setAttribute('data-motion', ST.store.get('motion', 'auto') === 'reduce' ? 'reduce' : 'auto');
    var fs = ST.store.get('fs', 'md'); if (fs !== 'md') root.setAttribute('data-fs', fs); else root.removeAttribute('data-fs');
    if (ST.store.get('sb', 'o') === 'c') root.setAttribute('data-sb', 'c'); else root.removeAttribute('data-sb');
  };

  /* ---------- إشعارات ونوافذ ---------- */
  ST.toast = function (msg, type) {
    var box = ST.$('#toasts');
    if (!box) { box = ST.el('div', { id: 'toasts', class: 'toasts', 'aria-live': 'polite', role: 'status' }); document.body.appendChild(box); }
    var t = ST.el('div', { class: 'toast ' + (type || ''), text: msg }); box.appendChild(t);
    setTimeout(function () { t.remove(); }, 4200);
  };
  ST.modal = function (opt) {
    return new Promise(function (resolve) {
      var prev = document.activeElement;
      var back = ST.el('div', { class: 'modal-back' });
      var m = ST.el('div', { class: 'modal' + (opt.wide ? ' wide' : ''), role: 'dialog', 'aria-modal': 'true', 'aria-label': opt.title || 'نافذة' });
      if (opt.title) m.appendChild(ST.el('h3', { text: opt.title }));
      var body = ST.el('div', { class: 'mbody' });
      if (typeof opt.body === 'string') body.innerHTML = opt.body; else if (opt.body) body.appendChild(opt.body);
      m.appendChild(body);
      var acts = ST.el('div', { class: 'acts' });
      (opt.actions || [{ label: 'إغلاق', value: null }]).forEach(function (a) {
        acts.appendChild(ST.el('button', { type: 'button', class: 'btn ' + (a.cls || ''), text: a.label, onclick: function () { close(a.value, a.keep); } }));
      });
      m.appendChild(acts); back.appendChild(m); document.body.appendChild(back);
      function close(v, keep) {
        if (keep && opt.onAction && opt.onAction(v) === false) return;
        document.removeEventListener('keydown', key); back.remove(); if (prev && prev.focus) prev.focus(); resolve(v);
      }
      function key(e) {
        var all = document.querySelectorAll('.modal-back'); if (all[all.length - 1] !== back) return;
        if (e.key === 'Escape') { e.preventDefault(); close(null); }
        if (e.key === 'Tab') {
          var f = ST.$$('button,input,select,textarea,a[href],[tabindex]:not([tabindex="-1"])', m).filter(function (x) { return !x.disabled && x.offsetParent !== null; });
          if (!f.length) return; var first = f[0], last = f[f.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
      }
      document.addEventListener('keydown', key);
      back.addEventListener('mousedown', function (e) { if (e.target === back) close(null); });
      var f0 = ST.$('input,select,textarea', m) || ST.$('.acts .btn:last-child', m); if (f0) f0.focus();
    });
  };
  ST.confirm = function (msg, o) {
    o = o || {};
    return ST.modal({ title: o.title || 'تأكيد الإجراء', body: ST.el('p', { text: msg }), actions: [{ label: 'إلغاء', value: false, cls: 'btn-ghost' }, { label: o.ok || 'تأكيد', value: true, cls: o.danger === false ? 'btn-primary' : 'btn-danger' }] }).then(function (v) { return v === true; });
  };

  /* ---------- البيانات ---------- */
  ST.subjects = ST.subjects || [];
  ST.groups = ST.groups || [];
  ST.subject = function (slug) { for (var i = 0; i < ST.subjects.length; i++) if (ST.subjects[i].slug === slug) return ST.subjects[i]; return null; };
  ST.group = function (slug) { for (var i = 0; i < ST.groups.length; i++) if (ST.groups[i].slug === slug) return ST.groups[i]; return null; };
  ST.groupOf = function (slug) { for (var i = 0; i < ST.groups.length; i++) if (ST.groups[i].subjects.indexOf(slug) > -1) return ST.groups[i]; return null; };
  ST.STAGES = { p: 'ابتدائي', m: 'متوسط', s: 'ثانوي', sp: 'تربية خاصة' };
  ST.TYPES = { mcq: 'اختيار من متعدد', tf: 'صح أو خطأ', fill: 'إكمال الفراغ', match: 'المطابقة والتوصيل', order: 'ترتيب العناصر', image: 'الإجابة المصورة', apply: 'سؤال تطبيقي', hots: 'تفكير عليا' };
  ST.DIFFS = { easy: 'سهل', medium: 'متوسط', hard: 'صعب' };
  ST.GRADES = ['الأول الابتدائي', 'الثاني الابتدائي', 'الثالث الابتدائي', 'الرابع الابتدائي', 'الخامس الابتدائي', 'السادس الابتدائي', 'الأول المتوسط', 'الثاني المتوسط', 'الثالث المتوسط', 'الأول الثانوي', 'الثاني الثانوي', 'الثالث الثانوي', 'أخرى'];

  /* ---------- التحقق من صحة السؤال ---------- */
  ST.validateQuestion = function (q) {
    var er = [], T = q.type;
    if (!q.q || !String(q.q).trim()) er.push('نص السؤال فارغ');
    if (!ST.TYPES[T]) er.push('نوع السؤال غير معروف');
    if (!ST.subject(q.subject)) er.push('التخصص غير معروف');
    if (!ST.DIFFS[q.diff]) er.push('مستوى الصعوبة غير صالح');
    if (!q.explain || !String(q.explain).trim()) er.push('تفسير الإجابة مفقود');
    var uniq = function (a) { var s = {}, d = false; a.forEach(function (x) { var k = ST.norm(x); if (s[k]) d = true; s[k] = 1; }); return d; };
    if (T === 'mcq' || T === 'apply' || T === 'hots' || T === 'image') {
      var o = q.options || [];
      if (o.length < 2) er.push('يلزم خياران على الأقل');
      if (typeof q.answer !== 'number' || q.answer < 0 || q.answer >= o.length) er.push('لا توجد إجابة صحيحة محددة');
      var labels = o.map(function (x) { return typeof x === 'string' ? x : (x.g + '|' + x.t); });
      if (uniq(labels)) er.push('توجد خيارات مكررة');
      if (o.some(function (x) { return !(typeof x === 'string' ? x.trim() : (x && x.t)); })) er.push('يوجد خيار فارغ');
    } else if (T === 'tf') {
      if (typeof q.answer !== 'boolean') er.push('إجابة صح/خطأ غير محددة');
    } else if (T === 'fill') {
      if (!/_{2,}/.test(q.q) && !/…/.test(q.q)) er.push('يجب أن يتضمن السؤال فراغًا (____)');
      if (!q.accept || !q.accept.length || q.accept.every(function (x) { return !String(x).trim(); })) er.push('لا توجد إجابة مقبولة');
    } else if (T === 'match') {
      var p = q.pairs || [];
      if (p.length < 2) er.push('يلزم زوجان على الأقل');
      if (uniq(p.map(function (x) { return x[0]; }))) er.push('عناصر مكررة في العمود الأول');
      if (uniq(p.map(function (x) { return x[1]; }))) er.push('عناصر مكررة في العمود الثاني');
      if (p.some(function (x) { return !String(x[0]).trim() || !String(x[1]).trim(); })) er.push('يوجد زوج غير مكتمل');
    } else if (T === 'order') {
      var it = q.items || [];
      if (it.length < 2) er.push('يلزم عنصران على الأقل');
      if (uniq(it)) er.push('عناصر مكررة في الترتيب');
    }
    return er;
  };

  /* ---------- بنك الأسئلة الفعلي (الأساسي + التعديلات المحلية) ---------- */
  ST.bank = {
    base: function () { return ST.questionsBase || []; },
    overlay: function () { var o = ST.store.get('qb.overlay', null) || {}; return { added: o.added || [], edited: o.edited || {}, deleted: o.deleted || [] }; },
    saveOverlay: function (o) { return ST.store.set('qb.overlay', o); },
    resetOverlay: function () { ST.store.del('qb.overlay'); },
    all: function () {
      var o = ST.bank.overlay(), del = {}; o.deleted.forEach(function (i) { del[i] = 1; });
      var out = ST.bank.base().filter(function (q) { return !del[q.id]; }).map(function (q) { return o.edited[q.id] || q; });
      return out.concat(o.added);
    },
    bySubject: function (slug) { return ST.bank.all().filter(function (q) { return q.subject === slug; }); },
    get: function (id) { var a = ST.bank.all(); for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i]; return null; },
    isBase: function (id) { return ST.bank.base().some(function (q) { return q.id === id; }); },
    status: function (id) { var o = ST.bank.overlay(); if (o.edited[id]) return 'edited'; if (o.added.some(function (q) { return q.id === id; })) return 'added'; return 'base'; },
    newId: function (slug) { var n = 1, all = ST.bank.all().concat(ST.bank.base()); var ids = {}; all.forEach(function (q) { ids[q.id] = 1; }); while (ids[slug + '-u' + (n < 10 ? '0' : '') + n]) n++; return slug + '-u' + (n < 10 ? '0' : '') + n; },
    save: function (q) {
      var o = ST.bank.overlay();
      if (ST.bank.isBase(q.id)) o.edited[q.id] = q;
      else { var idx = -1; o.added.forEach(function (x, i) { if (x.id === q.id) idx = i; }); if (idx > -1) o.added[idx] = q; else o.added.push(q); }
      var di = o.deleted.indexOf(q.id); if (di > -1) o.deleted.splice(di, 1);
      return ST.bank.saveOverlay(o);
    },
    remove: function (id) {
      var o = ST.bank.overlay();
      if (ST.bank.isBase(id)) { delete o.edited[id]; if (o.deleted.indexOf(id) < 0) o.deleted.push(id); }
      else o.added = o.added.filter(function (x) { return x.id !== id; });
      return ST.bank.saveOverlay(o);
    },
    restore: function (id) { var o = ST.bank.overlay(); delete o.edited[id]; o.deleted = o.deleted.filter(function (x) { return x !== id; }); return ST.bank.saveOverlay(o); },
    // استيراد بنك كامل: نحسب الفروق بالنسبة إلى البنك الأساسي
    importFull: function (arr) {
      var base = {}; ST.bank.base().forEach(function (q) { base[q.id] = q; });
      var o = { added: [], edited: {}, deleted: [] }, seen = {};
      arr.forEach(function (q) {
        seen[q.id] = 1;
        if (base[q.id]) { if (JSON.stringify(base[q.id]) !== JSON.stringify(q)) o.edited[q.id] = q; } else o.added.push(q);
      });
      Object.keys(base).forEach(function (id) { if (!seen[id]) o.deleted.push(id); });
      return ST.bank.saveOverlay(o);
    }
  };

  /* ---------- الملف التعريفي للمتعلم ---------- */
  ST.profile = {
    get: function () { return ST.store.get('profile', { name: '', grade: '', section: '' }); },
    set: function (p) { return ST.store.set('profile', p); },
    clear: function () { ST.store.del('profile'); }
  };

  /* ---------- المحاولات ---------- */
  ST.mastery = function (pct) {
    if (pct >= 90) return { key: 'master', label: 'متقن', cls: 'ok' };
    if (pct >= 75) return { key: 'good', label: 'متمكّن', cls: 'ok' };
    if (pct >= 50) return { key: 'dev', label: 'في طور التمكن', cls: '' };
    return { key: 'need', label: 'يحتاج إلى دعم', cls: 'bad' };
  };
  ST.attempts = {
    list: function () { var a = ST.store.get('attempts', []); return Array.isArray(a) ? a : []; },
    add: function (a) { var l = ST.attempts.list(); l.push(a); return ST.store.set('attempts', l); },
    replaceAll: function (l) { return ST.store.set('attempts', l); },
    clear: function () { ST.store.del('attempts'); },
    byId: function (id) { var l = ST.attempts.list(); for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i]; return null; },
    merge: function (rows) {
      var l = ST.attempts.list(), ids = {}; l.forEach(function (a) { ids[a.id] = 1; });
      var added = 0, skipped = 0;
      rows.forEach(function (r) { if (ids[r.id]) { skipped++; } else { l.push(r); ids[r.id] = 1; added++; } });
      ST.attempts.replaceAll(l); return { added: added, skipped: skipped };
    }
  };
  ST.fmtDate = function (d) { d = d || new Date(); var p = function (n) { return (n < 10 ? '0' : '') + n; }; return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()); };
  ST.fmtTime = function (d) { d = d || new Date(); var p = function (n) { return (n < 10 ? '0' : '') + n; }; return p(d.getHours()) + ':' + p(d.getMinutes()); };
  ST.fmtDur = function (s) { s = Math.max(0, Math.round(s || 0)); var m = Math.floor(s / 60), r = s % 60; return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r; };

  /* ---------- تقدم الأنشطة ---------- */
  ST.progress = {
    all: function () { return ST.store.get('progress', {}); },
    has: function (k) { return !!ST.progress.all()[k]; },
    mark: function (k) { var p = ST.progress.all(); if (!p[k]) { p[k] = ST.fmtDate(); ST.store.set('progress', p); } },
    unmark: function (k) { var p = ST.progress.all(); delete p[k]; ST.store.set('progress', p); },
    forSubject: function (slug) { var p = ST.progress.all(), n = 0; ST.ACTS.forEach(function (a) { if (p[slug + ':' + a]) n++; }); return n; },
    total: function () { return ST.subjects.length * ST.ACTS.length; },
    done: function () { var p = ST.progress.all(), n = 0; ST.subjects.forEach(function (s) { n += ST.progress.forSubject(s.slug); }); return n; },
    clear: function () { ST.store.del('progress'); }
  };

  /* ---------- البحث الشامل ---------- */
  ST.search = function (q) {
    q = ST.norm(q); if (q.length < 2) return [];
    var out = [], R = ST.root();
    (ST.pages || []).forEach(function (p) { if (ST.norm(p.name + ' ' + (p.desc || '')).indexOf(q) > -1) out.push({ t: p.name, s: 'صفحة', u: R + p.path, w: 3 }); });
    ST.subjects.forEach(function (s) {
      var base = R + 'sites/' + s.slug + '/';
      if (ST.norm(s.name + ' ' + s.title).indexOf(q) > -1) out.push({ t: s.name + ' — ' + s.title, s: 'تخصص', u: base + 'index.html', w: 1 });
      if (ST.norm(s.lesson).indexOf(q) > -1) out.push({ t: s.lesson, s: 'درس · ' + s.name, u: base + 'lesson.html', w: 2 });
      s.concepts.forEach(function (c) { if (ST.norm(c[0] + ' ' + c[1]).indexOf(q) > -1) out.push({ t: c[0], s: 'مفهوم · ' + s.name, u: base + 'lesson.html#concepts', w: 4 }); });
    });
    var qs = ST.bank.all(), n = 0;
    for (var i = 0; i < qs.length && n < 4; i++) if (ST.norm(qs[i].q).indexOf(q) > -1) { out.push({ t: qs[i].q, s: 'سؤال · ' + (ST.subject(qs[i].subject) || {}).name, u: R + 'pages/qbank.html?q=' + encodeURIComponent(q), w: 5 }); n++; }
    return out.sort(function (a, b) { return a.w - b.w; }).slice(0, 12);
  };

  /* ---------- تفعيل واجهة الهيكل ---------- */
  function bindShell() {
    var sb = ST.$('#sbToggle'), th = ST.$('#themeToggle'), mo = ST.$('#motionToggle'), fs = ST.$('#fsToggle');
    var mq = window.matchMedia ? window.matchMedia('(max-width:1000px)') : { matches: false };
    function sbState() { var open = mq.matches ? root.getAttribute('data-sbm') === 'o' : root.getAttribute('data-sb') !== 'c'; if (sb) { sb.setAttribute('aria-expanded', open ? 'true' : 'false'); } }
    if (sb) sb.addEventListener('click', function () {
      if (mq.matches) { if (root.getAttribute('data-sbm') === 'o') root.removeAttribute('data-sbm'); else root.setAttribute('data-sbm', 'o'); }
      else { var c = root.getAttribute('data-sb') === 'c'; if (c) { root.removeAttribute('data-sb'); ST.store.set('sb', 'o'); } else { root.setAttribute('data-sb', 'c'); ST.store.set('sb', 'c'); } }
      sbState();
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && root.getAttribute('data-sbm') === 'o') { root.removeAttribute('data-sbm'); sbState(); } });
    document.addEventListener('click', function (e) { if (root.getAttribute('data-sbm') === 'o' && !e.target.closest('.sidebar') && !e.target.closest('#sbToggle')) { root.removeAttribute('data-sbm'); sbState(); } });
    sbState();
    if (th) { var upT = function () { var l = root.getAttribute('data-theme') === 'light'; th.setAttribute('aria-pressed', l ? 'true' : 'false'); th.setAttribute('aria-label', l ? 'التبديل إلى الوضع الليلي' : 'التبديل إلى الوضع النهاري'); th.innerHTML = ST.ico(l ? 'moon' : 'sun'); }; upT();
      th.addEventListener('click', function () { var n = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light'; root.setAttribute('data-theme', n); ST.store.set('theme', n); upT(); document.dispatchEvent(new CustomEvent('st:theme')); }); }
    if (mo) { var upM = function () { var r = root.getAttribute('data-motion') === 'reduce'; mo.setAttribute('aria-pressed', r ? 'true' : 'false'); mo.setAttribute('aria-label', r ? 'تفعيل الحركة' : 'تقليل الحركة'); mo.title = r ? 'الحركة متوقفة (اضغطي لتفعيلها)' : 'تقليل الحركة'; }; upM();
      mo.addEventListener('click', function () { var r = root.getAttribute('data-motion') === 'reduce'; root.setAttribute('data-motion', r ? 'auto' : 'reduce'); ST.store.set('motion', r ? 'auto' : 'reduce'); upM(); }); }
    if (fs) { fs.addEventListener('click', function () { var c = root.getAttribute('data-fs') || 'md'; var n = c === 'md' ? 'lg' : c === 'lg' ? 'xl' : 'md'; if (n === 'md') root.removeAttribute('data-fs'); else root.setAttribute('data-fs', n); ST.store.set('fs', n); ST.toast('حجم الخط: ' + (n === 'md' ? 'عادي' : n === 'lg' ? 'كبير' : 'كبير جدًا')); }); }
    ST.$$('[data-back]').forEach(function (a) { a.addEventListener('click', function (e) { try { if (history.length > 1 && document.referrer && new URL(document.referrer).origin === location.origin && document.referrer.indexOf(location.pathname) < 0) { e.preventDefault(); history.back(); } } catch (x) {} }); });
    if (!ST.store.persistent) {
      var m = ST.$('.main'); if (m) m.insertBefore(ST.el('div', { class: 'notice warn mb0', role: 'alert', text: 'تنبيه: التخزين المحلي غير متاح في هذا المتصفح (ربما بسبب التصفح الخاص). ستعمل المنصة، لكن النتائج لن تُحفظ بعد إغلاق الصفحة.' }), m.firstChild);
    }
  }
  ST.applyPrefs();
  document.addEventListener('DOMContentLoaded', function () {
    bindShell();
    document.dispatchEvent(new CustomEvent('st:ready'));
  });
})();
