/* مكتبة الرسوم المصورة لأسئلة "اختيار الإجابة المصورة" — SVG داخلي دون أي ملفات خارجية */
(function () {
  'use strict'; var ST = window.ST = window.ST || {};
  var C = { a: '#126B60', g: '#D4AF37', b: '#3aa0d8', r: '#d9534f', w: '#f5f7fa', d: '#0b2a4a' };
  function wrap(inner) { return '<svg class="gl" viewBox="0 0 100 100" aria-hidden="true" focusable="false">' + inner + '</svg>'; }
  var dot = function (x, y, r, f) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"/>'; };
  var G = {
    circle: function () { return wrap('<circle cx="50" cy="50" r="38" fill="' + C.a + '" stroke="' + C.g + '" stroke-width="5"/>'); },
    square: function () { return wrap('<rect x="14" y="14" width="72" height="72" fill="' + C.b + '" stroke="' + C.g + '" stroke-width="5"/>'); },
    triangle: function () { return wrap('<path d="M50 10L92 86H8z" fill="' + C.r + '" stroke="' + C.g + '" stroke-width="5" stroke-linejoin="round"/>'); },
    rect: function () { return wrap('<rect x="8" y="26" width="84" height="48" fill="' + C.a + '" stroke="' + C.g + '" stroke-width="5"/>'); },
    star: function () { return wrap('<path d="M50 8l11 25 27 3-20 19 6 27-24-14-24 14 6-27L12 36l27-3z" fill="' + C.g + '"/>'); },
    sun: function () { var r = ''; for (var i = 0; i < 8; i++) r += '<path d="M50 6v14" stroke="' + C.g + '" stroke-width="6" stroke-linecap="round" transform="rotate(' + i * 45 + ' 50 50)"/>'; return wrap(r + dot(50, 50, 20, C.g)); },
    moon: function () { return wrap('<path d="M62 12a38 38 0 100 76A30 30 0 0162 12z" fill="' + C.g + '"/>' + dot(78, 28, 3, C.w) + dot(84, 50, 2.4, C.w)); },
    cloud: function () { return wrap('<path d="M26 66a16 16 0 010-32 22 22 0 0142-6 18 18 0 014 38z" fill="' + C.w + '" stroke="#9db4c9" stroke-width="3"/>'); },
    rain: function () { var d = ''; [[34, 70], [50, 76], [66, 70]].forEach(function (p) { d += '<path d="M' + p[0] + ' ' + p[1] + 'l-5 14" stroke="' + C.b + '" stroke-width="5" stroke-linecap="round"/>'; }); return wrap('<path d="M26 54a14 14 0 010-28 20 20 0 0138-5 16 16 0 014 33z" fill="' + C.w + '" stroke="#9db4c9" stroke-width="3"/>' + d); },
    drop: function () { return wrap('<path d="M50 10C34 34 24 46 24 62a26 26 0 0052 0C76 46 66 34 50 10z" fill="' + C.b + '"/>'); },
    wave: function () { return wrap('<path d="M6 50q11-14 22 0t22 0 22 0 22 0M6 70q11-14 22 0t22 0 22 0 22 0" stroke="' + C.b + '" stroke-width="7" fill="none" stroke-linecap="round"/>'); },
    arrow: function (p) { var rot = { up: 0, right: 90, down: 180, left: 270 }[p] || 0; return wrap('<g transform="rotate(' + rot + ' 50 50)"><path d="M50 12L82 48H62v40H38V48H18z" fill="' + C.a + '" stroke="' + C.g + '" stroke-width="4" stroke-linejoin="round"/></g>'); },
    swatch: function (p) { var c = (p || '#000,#fff').split(','); return wrap('<rect x="6" y="14" width="88" height="72" rx="12" fill="' + c[1] + '"/><circle cx="34" cy="50" r="24" fill="' + c[0] + '"/><rect x="58" y="36" width="26" height="28" rx="6" fill="' + c[0] + '"/><rect x="6" y="14" width="88" height="72" rx="12" fill="none" stroke="#888" stroke-opacity=".6" stroke-width="2"/>'); },
    arr: function (p) { var rc = (p || '3,3').split(',').map(Number), r = rc[0], c = rc[1], s = ''; var dx = 84 / c, dy = 76 / r, rad = Math.min(dx, dy) * .34; for (var i = 0; i < r; i++) for (var j = 0; j < c; j++) s += dot(8 + dx * (j + .5), 12 + dy * (i + .5), rad, C.a); return wrap(s); },
    atoms: function (p) {
      var s = '';
      if (p === 'element') [[28, 30], [64, 26], [44, 56], [76, 60], [24, 74], [58, 82]].forEach(function (a) { s += dot(a[0], a[1], 10, C.a); });
      else if (p === 'compound') [[26, 32], [48, 32], [60, 70], [82, 70]].forEach(function (a, i) { s += '<path d="M' + (i % 2 ? a[0] - 22 : a[0]) + ' ' + a[1] + 'h' + (i % 2 ? 22 : 22) + '" stroke="#888" stroke-width="3"/>'; }), s += dot(26, 32, 11, C.a) + dot(50, 32, 8, C.r) + dot(60, 72, 11, C.a) + dot(82, 72, 8, C.r);
      else s += dot(24, 30, 10, C.a) + dot(62, 24, 8, C.r) + dot(40, 56, 8, C.r) + dot(78, 54, 10, C.a) + dot(22, 78, 8, C.r) + dot(60, 80, 10, C.a);
      return wrap(s);
    },
    sym: function (p) {
      if (p === 'river') return wrap('<rect x="4" y="14" width="92" height="72" rx="10" fill="#e9f4e0"/><path d="M4 60q16-30 32-8t30-12 30 6" stroke="#2f7fe0" stroke-width="7" fill="none" stroke-linecap="round"/>');
      if (p === 'road') return wrap('<rect x="4" y="14" width="92" height="72" rx="10" fill="#e9f4e0"/><path d="M6 78L94 22" stroke="#666" stroke-width="9" stroke-dasharray="14 8"/>');
      if (p === 'school') return wrap('<rect x="4" y="14" width="92" height="72" rx="10" fill="#e9f4e0"/><path d="M22 74V44l28-18 28 18v30z" fill="#c9573f"/><rect x="42" y="54" width="16" height="20" fill="#fff"/>');
      return wrap('<rect x="4" y="14" width="92" height="72" rx="10" fill="#e9f4e0"/>' + dot(32, 50, 14, '#2a9d4f') + dot(56, 40, 14, '#2a9d4f') + dot(70, 62, 14, '#2a9d4f'));
    }
  };
  ST.glyph = function (key) { var p = String(key).split(':'); var f = G[p[0]]; return f ? f(p.slice(1).join(':')) : wrap(''); };
  ST.glyphKeys = ['circle', 'square', 'triangle', 'rect', 'star', 'sun', 'moon', 'cloud', 'rain', 'drop', 'wave', 'arrow:up', 'arrow:down', 'arrow:left', 'arrow:right', 'sym:river', 'sym:road', 'sym:school', 'sym:forest', 'atoms:element', 'atoms:compound', 'atoms:mixture'];
})();
