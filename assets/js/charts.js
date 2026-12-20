/* مخططات SVG حقيقية دون مكتبات خارجية: أعمدة، خطوط، حلقي، تقدّم */
(function () {
  'use strict'; var ST = window.ST = window.ST || {};
  var NS = 'http://www.w3.org/2000/svg';
  var PAL = ['#126B60', '#D4AF37', '#3aa0d8', '#c9573f', '#7A5AC8', '#5fe0a8', '#F4A261', '#B9E2F5'];
  function svg(w, h, label) { var s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', '0 0 ' + w + ' ' + h); s.setAttribute('class', 'chart'); s.setAttribute('role', 'img'); s.setAttribute('aria-label', label); return s; }
  function add(p, tag, a, txt) { var e = document.createElementNS(NS, tag); Object.keys(a || {}).forEach(function (k) { e.setAttribute(k, a[k]); }); if (txt != null) e.textContent = txt; p.appendChild(e); return e; }
  function table(label, rows) { var t = ST.el('table', { class: 'sr-only' }, ST.el('caption', { text: label })); rows.forEach(function (r) { t.appendChild(ST.el('tr', null, ST.el('th', { text: r[0] }), ST.el('td', { text: r[1] }))); }); return t; }
  ST.charts = {
    bar: function (host, data, label) { // data: [{l,v,c}] v في 0..100
      host.replaceChildren();
      if (data.length > 8) { // أعمدة أفقية عند كثرة العناصر
        var Wh = 520, rh = 26, Hh = rh * data.length + 24, sh = svg(Wh, Hh, label), lw = 128, x0 = Wh - lw - 6, maxw = x0 - 44;
        [0, 25, 50, 75, 100].forEach(function (g) { var x = x0 - maxw * g / 100; add(sh, 'line', { x1: x, x2: x, y1: 4, y2: Hh - 18, class: 'grid-l' }); add(sh, 'text', { x: x, y: Hh - 5, 'text-anchor': 'middle' }, g); });
        data.forEach(function (d, i) { var y = 6 + i * rh, wdt = maxw * d.v / 100; add(sh, 'text', { x: Wh - 4, y: y + 14, 'text-anchor': 'end' }, d.l.length > 20 ? d.l.slice(0, 19) + '…' : d.l); add(sh, 'rect', { x: x0 - wdt, y: y + 2, width: Math.max(wdt, 1), height: rh - 8, rx: 5, fill: d.c || PAL[i % PAL.length] }); add(sh, 'text', { x: x0 - wdt - 4, y: y + 14, 'text-anchor': 'end', 'font-weight': 700 }, Math.round(d.v) + '%'); });
        host.appendChild(sh); host.appendChild(table(label, data.map(function (d) { return [d.l, Math.round(d.v) + '%']; }))); return;
      } var W = 520, H = 250, pl = 34, pb = 62, pt = 12, n = data.length, s = svg(W, H, label);
      for (var g = 0; g <= 4; g++) { var y = pt + (H - pb - pt) * (1 - g / 4); add(s, 'line', { x1: pl, x2: W - 6, y1: y, y2: y, class: 'grid-l' }); add(s, 'text', { x: pl - 5, y: y + 4, 'text-anchor': 'end' }, g * 25); }
      var bw = (W - pl - 10) / n;
      data.forEach(function (d, i) {
        var h = (H - pb - pt) * d.v / 100, x = pl + bw * i + bw * .18, w = bw * .64, y = H - pb - h;
        add(s, 'rect', { x: x, y: y, width: w, height: Math.max(h, 1), rx: 6, fill: d.c || PAL[i % PAL.length] });
        add(s, 'text', { x: x + w / 2, y: y - 4, 'text-anchor': 'middle', 'font-weight': 700 }, Math.round(d.v) + '%');
        var t = add(s, 'text', { x: x + w / 2, y: H - pb + 14, 'text-anchor': 'end', transform: 'rotate(-35 ' + (x + w / 2) + ' ' + (H - pb + 14) + ')' }, d.l.length > 14 ? d.l.slice(0, 13) + '…' : d.l);
      });
      host.appendChild(s); host.appendChild(table(label, data.map(function (d) { return [d.l, Math.round(d.v) + '%']; })));
    },
    line: function (host, data, label) { // data: [{l,v}]
      host.replaceChildren(); var W = 520, H = 240, pl = 34, pb = 34, pt = 14, s = svg(W, H, label), n = data.length;
      for (var g = 0; g <= 4; g++) { var y = pt + (H - pb - pt) * (1 - g / 4); add(s, 'line', { x1: pl, x2: W - 8, y1: y, y2: y, class: 'grid-l' }); add(s, 'text', { x: pl - 5, y: y + 4, 'text-anchor': 'end' }, g * 25); }
      var X = function (i) { return n === 1 ? (pl + W - 8) / 2 : pl + (W - pl - 14) * i / (n - 1); }, Y = function (v) { return pt + (H - pb - pt) * (1 - v / 100); };
      var d = data.map(function (p, i) { return (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(p.v).toFixed(1); }).join('');
      if (n > 1) add(s, 'path', { d: d + 'L' + X(n - 1) + ' ' + (H - pb) + 'L' + X(0) + ' ' + (H - pb) + 'z', fill: '#126B60', 'fill-opacity': .18 });
      add(s, 'path', { d: d, fill: 'none', stroke: '#D4AF37', 'stroke-width': 3, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' });
      data.forEach(function (p, i) { add(s, 'circle', { cx: X(i), cy: Y(p.v), r: 4.5, fill: '#126B60', stroke: '#fff', 'stroke-width': 1.5 }); if (n <= 12 || i % Math.ceil(n / 10) === 0) add(s, 'text', { x: X(i), y: H - pb + 16, 'text-anchor': 'middle' }, p.l); });
      host.appendChild(s); host.appendChild(table(label, data.map(function (p) { return [p.l, Math.round(p.v) + '%']; })));
    },
    donut: function (host, data, label) { // data: [{l,v,c}] أعداد
      host.replaceChildren(); var s = svg(260, 200, label), tot = data.reduce(function (a, d) { return a + d.v; }, 0), cx = 100, cy = 100, R = 76, r = 46, a0 = -Math.PI / 2;
      if (!tot) { add(s, 'circle', { cx: cx, cy: cy, r: (R + r) / 2, fill: 'none', stroke: 'var(--glass3)', 'stroke-width': R - r }); add(s, 'text', { x: cx, y: cy + 5, 'text-anchor': 'middle' }, 'لا بيانات'); }
      else data.forEach(function (d, i) {
        if (!d.v) return; var a1 = a0 + 2 * Math.PI * d.v / tot, big = a1 - a0 > Math.PI ? 1 : 0;
        if (d.v === tot) { add(s, 'circle', { cx: cx, cy: cy, r: (R + r) / 2, fill: 'none', stroke: d.c || PAL[i], 'stroke-width': R - r }); }
        else add(s, 'path', { d: 'M' + (cx + R * Math.cos(a0)) + ' ' + (cy + R * Math.sin(a0)) + 'A' + R + ' ' + R + ' 0 ' + big + ' 1 ' + (cx + R * Math.cos(a1)) + ' ' + (cy + R * Math.sin(a1)) + 'L' + (cx + r * Math.cos(a1)) + ' ' + (cy + r * Math.sin(a1)) + 'A' + r + ' ' + r + ' 0 ' + big + ' 0 ' + (cx + r * Math.cos(a0)) + ' ' + (cy + r * Math.sin(a0)) + 'z', fill: d.c || PAL[i] });
        a0 = a1;
      });
      add(s, 'text', { x: cx, y: cy + 2, 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 800 }, tot); add(s, 'text', { x: cx, y: cy + 18, 'text-anchor': 'middle' }, 'محاولة');
      var lg = ST.el('div', { class: 'legend' }); data.forEach(function (d, i) { lg.appendChild(ST.el('span', null, ST.el('i', { style: 'background:' + (d.c || PAL[i]) }), d.l + ' (' + d.v + ')')); });
      host.appendChild(s); host.appendChild(lg); host.appendChild(table(label, data.map(function (d) { return [d.l, d.v]; })));
    },
    progress: function (host, data, label) { // data: [{l,v,max}]
      host.replaceChildren();
      data.forEach(function (d) { var pct = d.max ? Math.round(100 * d.v / d.max) : 0; host.appendChild(ST.el('div', { class: 'prow' }, ST.el('span', { text: d.l }), ST.el('div', { class: 'bar', role: 'progressbar', 'aria-valuenow': pct, 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-label': d.l }, ST.el('span', { style: 'width:' + pct + '%' })), ST.el('b', { text: pct + '%' }))); });
    },
    ring: function (pct, label) { var s = svg(150, 150, label), r = 60, c = 2 * Math.PI * r; add(s, 'circle', { cx: 75, cy: 75, r: r, fill: 'none', stroke: 'var(--glass3)', 'stroke-width': 14 }); add(s, 'circle', { cx: 75, cy: 75, r: r, fill: 'none', stroke: pct >= 75 ? '#5fe0a8' : pct >= 50 ? '#D4AF37' : '#ff8a8a', 'stroke-width': 14, 'stroke-linecap': 'round', 'stroke-dasharray': c, 'stroke-dashoffset': c * (1 - pct / 100), transform: 'rotate(-90 75 75)' }); add(s, 'text', { x: 75, y: 84, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 800, style: 'fill:var(--text)' }, pct + '%'); s.setAttribute('class', 'ring'); return s; }
  };
})();
