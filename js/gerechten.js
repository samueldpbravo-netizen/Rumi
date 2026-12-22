/* De gerechten op de getekende tafel: rijst met wortel en rozijnen, salade, aubergine met yoghurt, kababs, brood en yoghurt.
   Alles is getekend, op turkoois aardewerk zoals dat uit Istalif in Afghanistan. */
(function () {
  "use strict";
  var S = 96, RES = 4, T = Math.PI * 2;
  var seed = 11;
  function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  function pick(a) { return a[Math.floor(rnd() * a.length)]; }
  function dish(f) {
    var c = document.createElement("canvas"); c.width = c.height = S * RES;
    var x = c.getContext("2d"); x.scale(RES, RES); x.translate(S / 2, S / 2 - 1); x.lineCap = "round"; x.lineJoin = "round"; f(x); return c;
  }
  function disc(x, r, fill) { x.fillStyle = fill; x.beginPath(); x.arc(0, 0, r, 0, T); x.fill(); }
  function rad(x, cx, cy, r0, r1, stops) { var g = x.createRadialGradient(cx, cy, r0, 0, 0, r1); stops.forEach(function (s) { g.addColorStop(s[0], s[1]); }); return g; }

  /* schaal: donkere rand, turkoois glazuur, geschilderde blaadjes op de boord */
  function ware(x, r, c) {
    x.save(); x.shadowColor = "rgba(20,6,0,.62)"; x.shadowBlur = 9 * RES; x.shadowOffsetY = 4.5 * RES; disc(x, r, c.edge); x.restore();
    disc(x, r - .7, rad(x, -r * .35, -r * .45, 2, r, [[0, c.hi], [.62, c.mid], [1, c.lo]]));
    x.strokeStyle = c.paint; x.lineWidth = .75; x.beginPath(); x.arc(0, 0, r - 1.9, 0, T); x.stroke();
    var n = c.n || 22, m = r - 4.6;
    for (var i = 0; i < n; i++) {
      x.save(); x.rotate(i / n * T); x.translate(0, -m); x.fillStyle = c.paint;
      x.beginPath(); x.moveTo(0, -1.9); x.quadraticCurveTo(1.9, 0, 0, 1.9); x.quadraticCurveTo(-1.9, 0, 0, -1.9); x.fill();
      x.rotate(0); x.fillStyle = c.dot; x.beginPath(); x.arc(T * m / n / 2, .3, .55, 0, T); x.fill(); x.restore();
    }
    x.strokeStyle = c.paint; x.lineWidth = .5; x.beginPath(); x.arc(0, 0, r - 7.1, 0, T); x.stroke();
    /* de kuip */
    disc(x, r - 7.6, rad(x, r * .3, r * .4, 2, r - 7.6, [[0, c.mid], [.7, c.lo], [1, c.deep]]));
    /* glans op de boord */
    x.lineWidth = 1.7; x.strokeStyle = "rgba(255,255,255,.5)"; x.beginPath(); x.arc(0, 0, r - 3.2, 3.75, 4.75); x.stroke();
    x.lineWidth = .9; x.strokeStyle = "rgba(255,255,255,.28)"; x.beginPath(); x.arc(0, 0, r - 3.2, .75, 1.3); x.stroke();
  }
  var TURQ = { edge: "#0d4a52", hi: "#8fded6", mid: "#3aa9a8", lo: "#1d7f86", deep: "#0f545d", paint: "#12395e", dot: "#f4ecd8" };
  var CREAM = { edge: "#a98f66", hi: "#fffaf0", mid: "#f3e8d2", lo: "#ddcdad", deep: "#bda985", paint: "#1f6f7a", dot: "#c5602a", n: 20 };

  /* schaduw onder een berg eten, en licht van linksboven erover */
  function heap(x, r, base) { x.save(); x.shadowColor = "rgba(0,0,0,.55)"; x.shadowBlur = 3.2 * RES; x.shadowOffsetY = 1.4 * RES; blob(x, r, base, .05); x.restore(); }
  function blob(x, r, fill, k) { x.fillStyle = fill; x.beginPath(); for (var i = 0; i <= 40; i++) { var a = i / 40 * T, q = r * (1 + k * Math.sin(a * 5 + 1.3) + k * .6 * Math.sin(a * 9)); x.lineTo(Math.cos(a) * q, Math.sin(a) * q); } x.closePath(); x.fill(); }
  function light(x, r) {
    x.save(); x.beginPath(); x.arc(0, 0, r + 1.5, 0, T); x.clip();
    disc(x, r + 2, rad(x, -r * .38, -r * .48, 1, r * 1.25, [[0, "rgba(255,246,214,.34)"], [.45, "rgba(255,240,200,0)"], [1, "rgba(40,14,0,.42)"]])); x.restore();
  }
  function spread(r, f, n) { for (var i = 0; i < n; i++) { var a = rnd() * T, q = Math.sqrt(rnd()) * r; f(Math.cos(a) * q, Math.sin(a) * q, a, q / r); } }
  function stick(x, px, py, a, l, w, col, bend) { x.save(); x.translate(px, py); x.rotate(a); x.strokeStyle = "rgba(60,20,0,.4)"; x.lineWidth = w; x.beginPath(); x.moveTo(-l / 2, .5); x.quadraticCurveTo(0, bend + .5, l / 2, .5); x.stroke(); x.strokeStyle = col; x.beginPath(); x.moveTo(-l / 2, 0); x.quadraticCurveTo(0, bend, l / 2, 0); x.stroke(); x.strokeStyle = "rgba(255,240,210,.45)"; x.lineWidth = w * .3; x.beginPath(); x.moveTo(-l / 2, -w * .22); x.quadraticCurveTo(0, bend - w * .22, l / 2, -w * .22); x.stroke(); x.restore(); }
  function leaf(x, px, py, a, l, col) { x.save(); x.translate(px, py); x.rotate(a); x.fillStyle = "rgba(0,20,0,.35)"; x.beginPath(); x.ellipse(.4, .6, l, l * .48, 0, 0, T); x.fill(); x.fillStyle = col; x.beginPath(); x.moveTo(-l, 0); x.quadraticCurveTo(-l * .2, -l * .72, l, 0); x.quadraticCurveTo(-l * .2, l * .72, -l, 0); x.fill(); x.strokeStyle = "rgba(225,245,190,.55)"; x.lineWidth = .28; x.beginPath(); x.moveTo(-l * .8, 0); x.lineTo(l * .8, 0); x.stroke(); x.restore(); }
  function bead(x, px, py, r, a, col, hi) { x.fillStyle = "rgba(30,5,0,.45)"; x.beginPath(); x.arc(px + .3, py + .6, r, 0, T); x.fill(); var g = x.createRadialGradient(px - r * .35, py - r * .4, .1, px, py, r); g.addColorStop(0, hi); g.addColorStop(.45, col); g.addColorStop(1, a); x.fillStyle = g; x.beginPath(); x.arc(px, py, r, 0, T); x.fill(); }

  function palaw() {
    return dish(function (x) {
      ware(x, 44, TURQ); heap(x, 34, "#b98238");
      var grains = ["#f8e6bb", "#f3d79c", "#eec981", "#fbf0d2", "#e6b765", "#f6ddA8"];
      spread(34.5, function (px, py, a) {
        x.save(); x.translate(px, py); x.rotate(rnd() * T);
        x.fillStyle = "rgba(112,62,14,.42)"; x.beginPath(); x.ellipse(.25, .45, 1.75, .58, 0, 0, T); x.fill();
        x.fillStyle = pick(grains); x.beginPath(); x.ellipse(0, 0, 1.7, .52, 0, 0, T); x.fill();
        x.restore();
      }, 2300);
      var or = ["#ec7a1c", "#f08c2a", "#e2640f", "#f6a23f"];
      spread(23, function (px, py, a) { stick(x, px * 1.05, py * .95, rnd() * T, 7 + rnd() * 6, 1.35, pick(or), (rnd() - .5) * 5); }, 44);
      spread(26, function (px, py) { x.save(); x.translate(px, py); x.rotate(rnd() * T); x.fillStyle = "rgba(40,10,0,.45)"; x.beginPath(); x.ellipse(.3, .6, 2, 1.45, 0, 0, T); x.fill(); x.fillStyle = pick(["#34140f", "#4a1d14", "#2a0f0c"]); x.beginPath(); x.ellipse(0, 0, 1.95, 1.4, 0, 0, T); x.fill(); x.fillStyle = "rgba(255,214,190,.6)"; x.beginPath(); x.ellipse(-.55, -.5, .55, .28, -.4, 0, T); x.fill(); x.restore(); }, 24);
      spread(25, function (px, py) { stick(x, px, py, rnd() * T, 2.6, 1.05, pick(["#9dbb4a", "#7fa23a", "#b9cf6b"]), .4); }, 22);
      spread(24, function (px, py) { stick(x, px, py, rnd() * T, 3.4, 1.1, "#fff1d6", .6); }, 11);
      light(x, 35);
    });
  }
  function salad() {
    return dish(function (x) {
      ware(x, 40, CREAM); heap(x, 30, "#2f5a26");
      spread(29, function (px, py) { leaf(x, px, py, rnd() * T, 4 + rnd() * 3, pick(["#4d8a35", "#3f7a2e", "#6aa446", "#2f6526"])); }, 60);
      spread(25, function (px, py) {
        x.save(); x.translate(px, py); x.fillStyle = "rgba(0,20,0,.4)"; x.beginPath(); x.arc(.4, .9, 5, 0, T); x.fill();
        x.fillStyle = "#3c7a30"; x.beginPath(); x.arc(0, 0, 5, 0, T); x.fill();
        var g = x.createRadialGradient(-1, -1, .4, 0, 0, 4.4); g.addColorStop(0, "#f1f7d2"); g.addColorStop(.6, "#dcebae"); g.addColorStop(1, "#b7d684"); x.fillStyle = g; x.beginPath(); x.arc(0, 0, 4.4, 0, T); x.fill();
        x.fillStyle = "rgba(140,170,80,.8)"; for (var i = 0; i < 7; i++) { var a = i / 7 * T + rnd(); x.beginPath(); x.ellipse(Math.cos(a) * 1.9, Math.sin(a) * 1.9, .7, .28, a, 0, T); x.fill(); }
        x.restore();
      }, 13);
      spread(25, function (px, py) {
        x.save(); x.translate(px, py); x.rotate(rnd() * T); x.fillStyle = "rgba(40,0,0,.4)"; x.beginPath(); x.arc(.3, .8, 4.3, 0, Math.PI); x.fill();
        x.fillStyle = "#b71f17"; x.beginPath(); x.arc(0, 0, 4.3, 0, Math.PI); x.closePath(); x.fill();
        x.fillStyle = "#ee5a41"; x.beginPath(); x.arc(0, .3, 3.4, 0, Math.PI); x.closePath(); x.fill();
        x.fillStyle = "#f7c9a0"; [-1.7, 0, 1.7].forEach(function (o) { x.beginPath(); x.ellipse(o, 1.5, .5, .85, 0, 0, T); x.fill(); });
        x.fillStyle = "rgba(255,255,255,.55)"; x.beginPath(); x.ellipse(-2, .9, .7, .3, .4, 0, T); x.fill(); x.restore();
      }, 13);
      spread(24, function (px, py) { var r = 2.6 + rnd() * 2, a = rnd() * T; x.lineWidth = .95; x.strokeStyle = "rgba(50,0,30,.4)"; x.beginPath(); x.arc(px + .3, py + .5, r, a, a + 4); x.stroke(); x.strokeStyle = pick(["#c95a94", "#a83a78", "#e59cc0"]); x.beginPath(); x.arc(px, py, r, a, a + 4); x.stroke(); }, 13);
      spread(27, function (px, py) { leaf(x, px, py, rnd() * T, 1.7 + rnd(), pick(["#5fa53a", "#7fbf4d", "#3f8a2c"])); }, 34);
      light(x, 31);
    });
  }
  function borani() {
    return dish(function (x) {
      ware(x, 41, TURQ); heap(x, 31, "#8e2f16");
      disc(x, 30, rad(x, -8, -10, 2, 31, [[0, "#d9562a"], [.6, "#b43b1a"], [1, "#7d210d"]]));
      spread(28, function (px, py) { x.fillStyle = pick(["rgba(240,130,60,.4)", "rgba(110,20,5,.35)", "rgba(255,170,90,.3)"]); x.beginPath(); x.arc(px, py, .8 + rnd() * 1.8, 0, T); x.fill(); }, 90);
      [[-13, -11], [9, -15], [-18, 7], [1, 1], [18, 4], [-4, 18], [13, 18]].forEach(function (p, i) {
        x.save(); x.translate(p[0], p[1]); x.rotate(i * 1.7); x.fillStyle = "rgba(30,5,0,.5)"; x.beginPath(); x.ellipse(.6, 1.5, 9.4, 8, 0, 0, T); x.fill();
        x.fillStyle = "#33142c"; x.beginPath(); x.ellipse(0, 0, 9.2, 7.8, 0, 0, T); x.fill();
        var g = x.createRadialGradient(-2, -2, .5, 0, 0, 8.4); g.addColorStop(0, "#e9b566"); g.addColorStop(.6, "#c98435"); g.addColorStop(1, "#8a4c1c"); x.fillStyle = g; x.beginPath(); x.ellipse(0, 0, 8.1, 6.8, 0, 0, T); x.fill();
        for (var k = 0; k < 16; k++) { var a = rnd() * T, q = rnd() * 5.6; x.fillStyle = pick(["rgba(90,40,10,.55)", "rgba(255,226,160,.5)", "rgba(120,58,16,.5)"]); x.beginPath(); x.ellipse(Math.cos(a) * q, Math.sin(a) * q * .85, .9, .35, a, 0, T); x.fill(); }
        x.restore();
      });
      function drizzle(w, col, dy) { x.strokeStyle = col; x.lineWidth = w; x.beginPath(); for (var i = 0; i <= 120; i++) { var u = i / 120, y = -23 + u * 46, sp = Math.sqrt(Math.max(0, 26 * 26 - y * y)); x.lineTo(Math.sin(u * 27) * sp * .92, y + dy); } x.stroke(); }
      drizzle(2.9, "rgba(60,10,0,.35)", .9); drizzle(2.6, "#f3ead9", 0); drizzle(1, "#ffffff", -.45);
      spread(25, function (px, py) { leaf(x, px, py, rnd() * T, 1.9 + rnd() * 1.1, pick(["#4f9436", "#77b548", "#2f7028"])); }, 24);
      spread(24, function (px, py) { bead(x, px, py, 1.25, "#7d0a1c", "#c81f35", "#ffb3b3"); }, 13);
      light(x, 31);
    });
  }
  function kabab() {
    return dish(function (x) {
      ware(x, 44, CREAM);
      x.save(); x.beginPath(); x.arc(0, 0, 35.5, 0, T); x.clip();
      spread(34, function (px, py) { leaf(x, px, py, rnd() * T, 3 + rnd() * 2.5, pick(["#4d8a35", "#3f7a2e", "#6aa446"])); }, 36);
      x.restore();
      x.save(); x.rotate(-.5);
      [-15, 0, 15].forEach(function (y, row) {
        var L = row === 1 ? 33 : 28;
        x.strokeStyle = "rgba(30,10,0,.5)"; x.lineWidth = 1.5; x.beginPath(); x.moveTo(-L - 4, y + 1); x.lineTo(L + 4, y + 1); x.stroke();
        x.strokeStyle = "#d9cfc0"; x.lineWidth = 1.2; x.beginPath(); x.moveTo(-L - 4, y); x.lineTo(L + 4, y); x.stroke();
        for (var px = -L + 4, k = 0; px < L - 2; px += 11, k++) {
          var veg = row === 1 && k % 2 === 1, w = veg ? 7 : 10.4, h = 10.4 + rnd() * 1.4;
          x.save(); x.translate(px + 1, y + (rnd() - .5)); x.rotate((rnd() - .5) * .16);
          x.fillStyle = "rgba(25,8,0,.55)"; x.beginPath(); x.ellipse(.5, 1.6, w / 2 + .5, h / 2 + .4, 0, 0, T); x.fill();
          var g = x.createLinearGradient(0, -h / 2, 0, h / 2), c = veg ? (k % 4 === 1 ? ["#ff7a52", "#c9251a", "#7f0f0c"] : ["#9ccf55", "#4d8f2b", "#28591a"]) : row === 1 ? ["#f7c25a", "#d98a22", "#8a470f"] : ["#b8713a", "#7d3f1b", "#43200d"];
          g.addColorStop(0, c[0]); g.addColorStop(.5, c[1]); g.addColorStop(1, c[2]); x.fillStyle = g;
          x.beginPath(); if (x.roundRect) x.roundRect(-w / 2, -h / 2, w, h, 3.6); else x.ellipse(0, 0, w / 2, h / 2, 0, 0, T); x.fill(); x.save(); x.clip();
          if (!veg) { x.strokeStyle = "rgba(38,14,4,.72)"; x.lineWidth = 1.15; [-2.6, 1.2].forEach(function (o) { x.beginPath(); x.moveTo(o - 2, -h / 2); x.lineTo(o + 2.6, h / 2); x.stroke(); });
            for (var s = 0; s < 14; s++) { x.fillStyle = pick(["rgba(255,205,130,.4)", "rgba(40,14,2,.4)"]); x.beginPath(); x.arc((rnd() - .5) * w, (rnd() - .5) * h, .3 + rnd() * .5, 0, T); x.fill(); } }
          x.fillStyle = "rgba(255,240,205,.42)"; x.beginPath(); x.ellipse(-w * .12, -h * .3, w * .3, h * .09, 0, 0, T); x.fill();
          x.restore(); x.restore();
        }
      });
      x.restore();
      /* citroen */
      x.save(); x.translate(21, 22); x.rotate(.6); x.fillStyle = "rgba(40,20,0,.4)"; x.beginPath(); x.arc(.4, 1.1, 6, 0, T); x.fill(); x.fillStyle = "#eab70d"; x.beginPath(); x.arc(0, 0, 6, 0, T); x.fill(); x.fillStyle = "#fff3b8"; x.beginPath(); x.arc(0, 0, 5.1, 0, T); x.fill();
      for (var i = 0; i < 8; i++) { x.save(); x.rotate(i / 8 * T); x.fillStyle = "#f8d63a"; x.beginPath(); x.moveTo(0, -.6); x.lineTo(1.5, -3.8); x.quadraticCurveTo(0, -5, -1.5, -3.8); x.closePath(); x.fill(); x.restore(); } x.restore();
      spread(27, function (px, py) { leaf(x, px, py, rnd() * T, 1.5 + rnd() * .9, pick(["#5fa53a", "#7fbf4d", "#3f8a2c"])); }, 22);
    });
  }
  function yoghurt() {
    return dish(function (x) {
      ware(x, 35, TURQ); disc(x, 26.6, "#d9cdb8");
      disc(x, 26, rad(x, -8, -10, 1, 26, [[0, "#ffffff"], [.6, "#fbf5e9"], [1, "#e2d5bf"]]));
      for (var k = 0; k < 3; k++) { x.strokeStyle = ["rgba(150,126,92,.42)", "rgba(255,255,255,.95)", "rgba(217,160,40,.8)"][k]; x.lineWidth = [2.6, 1.5, 1.7][k]; x.beginPath(); for (var i = 0; i <= 160; i++) { var u = i / 160, a = u * T * 2.6 + .6, q = 2 + u * 20 + (k === 0 ? .9 : k === 2 ? -2.1 : 0); x.lineTo(Math.cos(a) * q, Math.sin(a) * q); } x.stroke(); }
      spread(20, function (px, py) { x.fillStyle = "rgba(255,214,90,.85)"; x.beginPath(); x.arc(px, py, .5 + rnd() * .9, 0, T); x.fill(); }, 16);
      spread(21, function (px, py) { x.fillStyle = pick(["#b5411f", "#8f2c12"]); x.beginPath(); x.arc(px, py, .22 + rnd() * .34, 0, T); x.fill(); }, 90);
      spread(15, function (px, py) { bead(x, px, py, 1.6, "#7d0a1c", "#cf2038", "#ffc0c0"); }, 15);
      leaf(x, -2.5, -1, -.6, 6, "#4d9638"); leaf(x, 3, -2.4, .5, 5.4, "#63ab45"); leaf(x, .6, 3, 1.7, 5, "#3f8230");
      light(x, 25);
    });
  }
  /* Afghaans brood: lang, met groeven en sesam, op een linnen doek */
  function naan() {
    return dish(function (x) {
      x.rotate(-.42);
      x.save(); x.shadowColor = "rgba(20,6,0,.55)"; x.shadowBlur = 7 * RES; x.shadowOffsetY = 3.5 * RES; x.fillStyle = "#efe4cd"; x.fillRect(-37, -21, 74, 42); x.restore();
      x.strokeStyle = "#1f6f7a"; x.lineWidth = 1.1; [-33, -30.6, 30.6, 33].forEach(function (o) { x.beginPath(); x.moveTo(o, -21); x.lineTo(o, 21); x.stroke(); });
      for (var t = -20; t < 21; t += 1.1) { x.fillStyle = "rgba(120,90,50,.09)"; x.fillRect(-37, t, 74, .4); }
      [[-3, 5, .1], [4, -6, -.12]].forEach(function (p) {
        x.save(); x.translate(p[0], p[1]); x.rotate(p[2]);
        function shape() { x.beginPath(); x.moveTo(-36, 0); x.bezierCurveTo(-34, -13, -14, -13.5, 0, -12); x.bezierCurveTo(16, -13, 35, -9, 36, 0); x.bezierCurveTo(35, 10, 14, 13, 0, 12); x.bezierCurveTo(-14, 13, -35, 12, -36, 0); x.closePath(); }
        x.save(); x.shadowColor = "rgba(40,14,0,.6)"; x.shadowBlur = 4 * RES; x.shadowOffsetY = 2 * RES; x.fillStyle = "#a8641f"; shape(); x.fill(); x.restore();
        var g = x.createLinearGradient(0, -13, 0, 13); g.addColorStop(0, "#e7ab55"); g.addColorStop(.35, "#f3cf88"); g.addColorStop(.7, "#e0a04a"); g.addColorStop(1, "#a9621f"); x.fillStyle = g; shape(); x.fill(); x.save(); shape(); x.clip();
        for (var i = 0; i < 46; i++) { x.fillStyle = pick(["rgba(150,74,18,.26)", "rgba(110,48,8,.22)", "rgba(255,236,184,.3)"]); x.beginPath(); x.ellipse((rnd() - .5) * 68, (rnd() - .5) * 22, 1 + rnd() * 3.4, .8 + rnd() * 1.6, rnd() * 3, 0, T); x.fill(); }
        for (var c = -24; c <= 24; c += 8) { x.strokeStyle = "rgba(120,58,12,.62)"; x.lineWidth = 1.7; x.beginPath(); x.moveTo(c - 2.5, -8); x.quadraticCurveTo(c + 1.5, 0, c - 2.5, 8); x.stroke(); x.strokeStyle = "rgba(255,238,190,.6)"; x.lineWidth = .8; x.beginPath(); x.moveTo(c - 1, -8); x.quadraticCurveTo(c + 3, 0, c - 1, 8); x.stroke(); }
        for (i = 0; i < 70; i++) { x.save(); x.translate((rnd() - .5) * 64, (rnd() - .5) * 20); x.rotate(rnd() * 3); x.fillStyle = "rgba(90,40,5,.5)"; x.beginPath(); x.ellipse(.15, .3, .85, .45, 0, 0, T); x.fill(); x.fillStyle = rnd() < .8 ? "#fff3d3" : "#2c1a10"; x.beginPath(); x.ellipse(0, 0, .8, .42, 0, 0, T); x.fill(); x.restore(); }
        x.restore(); x.restore();
      });
    });
  }
  window.RUMI_FOOD = { size: S, make: function () { return [palaw(), borani(), salad(), naan(), yoghurt(), kabab()]; } };
})();
