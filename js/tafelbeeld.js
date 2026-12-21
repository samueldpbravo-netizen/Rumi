/* De tafel van bovenaf. Groeit mee met het aantal personen. In de schalen liggen uitsneden van Rumi's eigen foto's. */
(function () {
  "use strict";
  var R = window.RUMI, cv = document.querySelector("[data-table]");
  if (!cv || !cv.getContext) return;
  var stage = cv.parentNode, ctx = cv.getContext("2d");
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var GAP = 104, DEPTH = 236, H = 372, PAD = 62;
  var n = 2, W = 0, dpr = 1, scale = 1, raf = 0, seats = [], bowls = [], len = 0, tLen = 0, food = [], spr = {};

  function off(w, h, f) {
    var c = document.createElement("canvas"); c.width = Math.ceil(w * 2); c.height = Math.ceil(h * 2);
    var x = c.getContext("2d"); x.scale(2, 2); f(x, w, h); return c;
  }
  var seed = 7;
  function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  function rr(x, a, b, w, h, r) { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); }

  /* hout: planken met nerven, zoals de tafels in de zaal */
  function wood() {
    var w = 1100, h = DEPTH;
    return off(w, h, function (x) {
      var planks = 5, ph = h / planks;
      for (var p = 0; p < planks; p++) {
        var tone = 1 + (rnd() - .5) * .2, y0 = p * ph;
        x.fillStyle = "rgb(" + [122 * tone, 72 * tone, 42 * tone].map(Math.round) + ")";
        x.fillRect(0, y0, w, ph);
        x.save(); x.beginPath(); x.rect(0, y0, w, ph); x.clip();
        for (var l = 0; l < 46; l++) {
          var y = y0 + rnd() * ph, a = rnd() * 6, dark = rnd() < .62;
          x.strokeStyle = dark ? "rgba(52,25,11," + (.08 + rnd() * .2) + ")" : "rgba(214,150,96," + (.05 + rnd() * .13) + ")";
          x.lineWidth = .4 + rnd() * 1.5;
          x.beginPath();
          for (var q = 0; q <= w; q += 22) x.lineTo(q, y + Math.sin(q / (90 + a * 30) + a) * (1.2 + a * .5));
          x.stroke();
        }
        if (rnd() < .8) {
          var kx = rnd() * w, ky = y0 + ph * (.3 + rnd() * .4);
          for (var k = 7; k > 0; k--) { x.strokeStyle = "rgba(48,22,9," + (.1 + .06 * (7 - k)) + ")"; x.lineWidth = 1.1; x.beginPath(); x.ellipse(kx, ky, k * 3.4, k * 1.5, 0, 0, 7); x.stroke(); }
        }
        x.restore();
        x.fillStyle = "rgba(28,12,5,.5)"; x.fillRect(0, y0 - .8, w, 1.6);
        x.fillStyle = "rgba(255,205,150,.12)"; x.fillRect(0, y0 + .8, w, 1);
      }
    });
  }

  /* loper met een geweven patroon in rood, blauw en saffraan */
  function runner() {
    return off(120, 74, function (x, w, h) {
      x.fillStyle = "#7d2029"; x.fillRect(0, 0, w, h);
      [[0, "#1f2f49"], [h - 9, "#1f2f49"]].forEach(function (b) {
        x.fillStyle = b[1]; x.fillRect(0, b[0], w, 9);
        for (var i = 0; i < w; i += 12) { x.fillStyle = "#e0a637"; x.beginPath(); x.moveTo(i, b[0] + 7.4); x.lineTo(i + 6, b[0] + 1.6); x.lineTo(i + 12, b[0] + 7.4); x.fill(); }
      });
      x.fillStyle = "#efe0c0"; x.fillRect(0, 11, w, 1.4); x.fillRect(0, h - 12.4, w, 1.4);
      [30, 90].forEach(function (cx) {
        [[26, 23, "#1f2f49"], [21, 18, "#e0a637"], [17, 14, "#7d2029"], [10, 9, "#efe0c0"], [6, 5.4, "#1f2f49"], [2.6, 2.4, "#e0a637"]].forEach(function (g) {
          x.fillStyle = g[2]; x.beginPath(); x.moveTo(cx - g[0], h / 2); x.lineTo(cx, h / 2 - g[1]); x.lineTo(cx + g[0], h / 2); x.lineTo(cx, h / 2 + g[1]); x.fill();
        });
      });
      [0, 60, 120].forEach(function (cx) { [-14, 14].forEach(function (dy) { x.fillStyle = "#e0a637"; x.beginPath(); x.moveTo(cx - 5, h / 2 + dy); x.lineTo(cx, h / 2 + dy - 5); x.lineTo(cx + 5, h / 2 + dy); x.lineTo(cx, h / 2 + dy + 5); x.fill(); }); });
      /* weefdraad */
      for (var t = 0; t < h; t += 1.5) { x.fillStyle = "rgba(0,0,0,.13)"; x.fillRect(0, t, w, .6); }
      for (var u = 0; u < w; u += 1.5) { x.fillStyle = "rgba(255,240,220,.05)"; x.fillRect(u, 0, .6, h); }
    });
  }

  /* één plaats: stoel, bord, servet, bestek en glas. Getekend voor de onderkant van de tafel. */
  function place() {
    return off(100, 156, function (x) {
      var cx = 50;
      /* stoel */
      x.save(); x.shadowColor = "rgba(0,0,0,.45)"; x.shadowBlur = 14; x.shadowOffsetY = 5;
      var g = x.createLinearGradient(0, 92, 0, 146); g.addColorStop(0, "#3a2a22"); g.addColorStop(1, "#5a4032");
      x.fillStyle = g; rr(x, cx - 31, 84, 62, 52, 15); x.fill(); x.restore();
      x.strokeStyle = "rgba(255,214,170,.16)"; x.lineWidth = 1; rr(x, cx - 27, 89, 54, 42, 12); x.stroke();
      x.fillStyle = "#241812"; x.beginPath(); x.moveTo(cx - 36, 124); x.quadraticCurveTo(cx, 154, cx + 36, 124); x.quadraticCurveTo(cx + 37, 133, cx + 29, 139); x.quadraticCurveTo(cx, 157, cx - 29, 139); x.quadraticCurveTo(cx - 37, 133, cx - 36, 124); x.fill();
      x.strokeStyle = "rgba(255,214,170,.22)"; x.beginPath(); x.moveTo(cx - 33, 127); x.quadraticCurveTo(cx, 154, cx + 33, 127); x.stroke();
    });
  }
  function cover() {
    return off(100, 92, function (x) {
      var cx = 50, cy = 50, g;
      /* servet onder de vork */
      x.save(); x.shadowColor = "rgba(0,0,0,.4)"; x.shadowBlur = 5; x.shadowOffsetY = 2; x.translate(12, 50); x.rotate(-.03);
      x.fillStyle = "#c98a2b"; x.fillRect(-9, -26, 19, 53); x.restore();
      x.fillStyle = "rgba(255,255,255,.14)"; x.fillRect(4, 25, 5, 51); x.fillStyle = "rgba(60,30,0,.2)"; x.fillRect(14, 25, 1, 52);
      /* bord */
      x.save(); x.shadowColor = "rgba(0,0,0,.5)"; x.shadowBlur = 9; x.shadowOffsetY = 4;
      g = x.createRadialGradient(cx - 9, cy - 11, 4, cx, cy, 31); g.addColorStop(0, "#fffaf0"); g.addColorStop(.7, "#efe5d3"); g.addColorStop(1, "#d6c8ae");
      x.fillStyle = g; x.beginPath(); x.arc(cx, cy, 30, 0, 7); x.fill(); x.restore();
      x.strokeStyle = "#a66d2f"; x.lineWidth = 1.3; x.beginPath(); x.arc(cx, cy, 29.2, 0, 7); x.stroke();
      g = x.createRadialGradient(cx + 5, cy + 6, 3, cx, cy, 21); g.addColorStop(0, "#fffbf2"); g.addColorStop(1, "#e4d8c2");
      x.fillStyle = g; x.beginPath(); x.arc(cx, cy, 20.5, 0, 7); x.fill();
      x.strokeStyle = "rgba(120,92,52,.28)"; x.lineWidth = .9; x.stroke();
      for (var i = 0; i < 26; i++) { var a = rnd() * 7, q = rnd() * 28; x.fillStyle = "rgba(120,80,40," + (.12 + rnd() * .22) + ")"; x.beginPath(); x.arc(cx + Math.cos(a) * q, cy + Math.sin(a) * q, .3 + rnd() * .55, 0, 7); x.fill(); }
      /* bestek */
      function metal(px, f) { x.save(); x.shadowColor = "rgba(0,0,0,.45)"; x.shadowBlur = 2.5; x.shadowOffsetY = 1.4; var m = x.createLinearGradient(px - 3, 0, px + 3, 0); m.addColorStop(0, "#b98f4a"); m.addColorStop(.45, "#f4dca4"); m.addColorStop(1, "#8d6426"); x.fillStyle = m; x.strokeStyle = m; f(); x.restore(); }
      metal(12, function () { x.fillRect(11.2, 42, 1.8, 33); x.lineWidth = 1; x.beginPath(); [-2.7, -.9, .9, 2.7].forEach(function (o) { x.moveTo(12.1 + o, 26); x.lineTo(12.1 + o, 36); }); x.stroke(); x.beginPath(); x.moveTo(8.9, 35); x.lineTo(15.3, 35); x.quadraticCurveTo(15, 42, 12.1, 44); x.quadraticCurveTo(9.2, 42, 8.9, 35); x.fill(); });
      metal(88, function () { x.beginPath(); x.moveTo(87, 75); x.lineTo(89, 75); x.lineTo(89.4, 50); x.quadraticCurveTo(90.6, 34, 88.2, 25); x.quadraticCurveTo(86.6, 32, 86.8, 50); x.fill(); });
      /* glas */
      x.save(); x.shadowColor = "rgba(0,0,0,.35)"; x.shadowBlur = 5; x.shadowOffsetY = 3;
      g = x.createRadialGradient(80, 11, 1, 82, 13, 10); g.addColorStop(0, "rgba(255,255,255,.6)"); g.addColorStop(.6, "rgba(214,232,226,.22)"); g.addColorStop(1, "rgba(255,255,255,.5)");
      x.fillStyle = g; x.beginPath(); x.arc(82, 13, 9.4, 0, 7); x.fill(); x.restore();
      x.strokeStyle = "rgba(255,255,255,.8)"; x.lineWidth = 1; x.beginPath(); x.arc(82, 13, 9, 0, 7); x.stroke();
      x.strokeStyle = "rgba(255,255,255,.95)"; x.lineWidth = 1.6; x.beginPath(); x.arc(82, 13, 6, 3.5, 4.6); x.stroke();
    });
  }
  function bowl(img, k) {
    var r = k % 2 ? 31 : 34;
    return off(84, 84, function (x) {
      x.save(); x.shadowColor = "rgba(0,0,0,.6)"; x.shadowBlur = 10; x.shadowOffsetY = 5;
      var g = x.createLinearGradient(12, 8, 70, 76); g.addColorStop(0, "#5b5652"); g.addColorStop(.5, "#2b2826"); g.addColorStop(1, "#171514");
      x.fillStyle = g; x.beginPath(); x.arc(42, 40, r, 0, 7); x.fill(); x.restore();
      x.save(); x.beginPath(); x.arc(42, 40, r - 4.5, 0, 7); x.clip();
      x.translate(42, 40); x.rotate(k * 1.3); x.drawImage(img, -r, -r, r * 2, r * 2); x.restore();
      g = x.createRadialGradient(42, 40, r * .45, 42, 40, r - 4); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,.62)");
      x.fillStyle = g; x.beginPath(); x.arc(42, 40, r - 4.3, 0, 7); x.fill();
      x.strokeStyle = "rgba(255,255,255,.3)"; x.lineWidth = 1.3; x.beginPath(); x.arc(42, 40, r - 1.2, 3.4, 5.1); x.stroke();
    });
  }
  /* het oranje kaarsje van op hun terras */
  function candle() {
    return off(40, 40, function (x) {
      x.save(); x.shadowColor = "rgba(0,0,0,.5)"; x.shadowBlur = 6; x.shadowOffsetY = 3;
      var g = x.createRadialGradient(20, 20, 1, 20, 20, 12); g.addColorStop(0, "#fff6d6"); g.addColorStop(.28, "#ffd27a"); g.addColorStop(.72, "#ef7d33"); g.addColorStop(1, "#a83d12");
      x.fillStyle = g; x.beginPath(); x.arc(20, 20, 12, 0, 7); x.fill(); x.restore();
      x.strokeStyle = "rgba(255,226,180,.75)"; x.lineWidth = 1.2; x.beginPath(); x.arc(20, 20, 11.4, 0, 7); x.stroke();
    });
  }

  function sprites() {
    spr.wood = wood(); spr.run = runner(); spr.chair = place(); spr.cover = cover(); spr.candle = candle();
  }

  function layout(first) {
    var pairs = Math.floor(n / 2), head = n % 2 === 1 && n > 1, cols = Math.max(1, pairs);
    tLen = Math.max(cols * GAP + 34, head ? 240 : 272) + (head ? 66 : 0);
    var sh = head ? -33 : 0, want = {}, i;
    for (i = 0; i < pairs * 2; i++) want["s" + i] = { x: (Math.floor(i / 2) - (cols - 1) / 2) * GAP + sh, side: i % 2 ? 1 : 0 };
    if (n === 1) want.s1 = { x: 0, side: 1 };
    if (head) want.head = { x: 0, side: 2 };
    seats.forEach(function (s) { s.on = false; });
    Object.keys(want).forEach(function (k) {
      var s = seats.filter(function (q) { return q.k === k; })[0];
      if (!s) { s = { k: k, x: want[k].x, a: first ? 1 : 0 }; seats.push(s); }
      s.tx = want[k].x; s.side = want[k].side; s.on = true;
      if (first) s.x = s.tx;
    });
    /* midden: schaal, kaars, schaal, ... met een schaal op de uiteinden */
    var room = tLen - (head ? 196 : 88), cnt = Math.max(3, Math.floor(room / 44) + 1); cnt -= (cnt - 1) % 2;
    var step = Math.min(60, room / (cnt - 1));
    bowls.forEach(function (b) { b.on = false; });
    for (i = 0; i < cnt; i++) {
      var bowlHere = i % 2 === 0, q = i - (cnt - 1) / 2, key = (bowlHere ? "b" : "c") + q, b = bowls.filter(function (z) { return z.k === key; })[0];
      if (!b) { b = { k: key, x: q * step + sh, a: first ? 1 : 0, q: q }; bowls.push(b); }
      b.tx = q * step + (head ? -52 : 0); b.y = bowlHere ? 0 : (i % 4 === 1 ? -15 : 15); b.on = true; if (first) b.x = b.tx;
      b.kind = bowlHere ? [1, 0, 3, 2, 4][(i / 2) % 5] : "c";
    }
    if (first) len = tLen;
  }

  function fit() {
    var world = Math.max(len, tLen) + 2 * PAD + 70;
    var room = stage.clientWidth;
    return Math.min(room / world, parseFloat(getComputedStyle(stage).getPropertyValue("--s")) || 1);
  }
  function draw() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, cv.clientHeight);
    ctx.translate(W / 2, cv.clientHeight / 2);
    ctx.scale(scale, scale);
    var x0 = -len / 2, y0 = -DEPTH / 2;
    function at(s, f) {
      ctx.save(); ctx.globalAlpha = Math.min(1, s.a);
      if (s.side === 2) { ctx.translate(len / 2, 0); ctx.rotate(-Math.PI / 2); }
      else { ctx.translate(s.x, s.side ? DEPTH / 2 : -DEPTH / 2); if (!s.side) ctx.rotate(Math.PI); }
      f(1 - s.a); ctx.restore();
    }
    seats.forEach(function (s) { at(s, function (q) { ctx.drawImage(spr.chair, -50, -108 + q * 40, 100, 156); }); });
    /* blad */
    ctx.save(); ctx.shadowColor = "rgba(8,20,12,.6)"; ctx.shadowBlur = 34 * dpr * scale; ctx.shadowOffsetY = 14 * dpr * scale;
    ctx.fillStyle = "#4b2a17"; rr(ctx, x0, y0 + 3, len, DEPTH, 12); ctx.fill(); ctx.restore();
    ctx.save(); rr(ctx, x0, y0, len, DEPTH, 11); ctx.clip();
    for (var w = -1100 * Math.ceil(len / 2200 + .5); w < len / 2; w += 1100) ctx.drawImage(spr.wood, w, y0, 1100, DEPTH);
    /* loper */
    ctx.save(); ctx.shadowColor = "rgba(0,0,0,.45)"; ctx.shadowBlur = 7 * dpr * scale; ctx.shadowOffsetY = 2 * dpr * scale; ctx.fillStyle = "#7d2029"; ctx.fillRect(x0 - 10, -37, len + 20, 74); ctx.restore();
    for (var r = 0; r < len / 2 + 120; r += 120) { ctx.drawImage(spr.run, r, -37, 120, 74); ctx.drawImage(spr.run, -r - 120, -37, 120, 74); }
    /* warm licht van de kaarsen */
    var g = ctx.createRadialGradient(0, 0, 20, 0, 0, Math.max(len * .55, 190)); g.addColorStop(0, "rgba(255,196,104,.3)"); g.addColorStop(.6, "rgba(255,176,84,.08)"); g.addColorStop(1, "rgba(20,6,0,.36)");
    ctx.fillStyle = g; ctx.fillRect(x0, y0, len, DEPTH);
    ctx.restore();
    ctx.strokeStyle = "rgba(255,214,160,.32)"; ctx.lineWidth = 1.2; rr(ctx, x0 + .8, y0 + .8, len - 1.6, DEPTH - 1.6, 10.4); ctx.stroke();
    seats.forEach(function (s) { at(s, function (q) { ctx.translate(0, -44); var k = 1 + q * .25; ctx.scale(k, k); ctx.drawImage(spr.cover, -50, -46, 100, 92); }); });
    bowls.slice().sort(function (a, b) { return (a.kind === "c") - (b.kind === "c"); }).forEach(function (b) {
      ctx.save(); ctx.globalAlpha = Math.min(1, b.a); ctx.translate(b.x, b.y); var k = .7 + .3 * b.a; ctx.scale(k, k);
      if (b.kind === "c") ctx.drawImage(spr.candle, -20, -20, 40, 40);
      else if (food[b.kind]) ctx.drawImage(food[b.kind], -42, -40, 84, 84);
      ctx.restore();
    });
  }
  function step() {
    raf = 0;
    var move = Math.abs(tLen - len);
    len += (tLen - len) * .17;
    seats.concat(bowls).forEach(function (s) {
      var ta = s.on ? 1 : 0;
      move += Math.abs(s.tx - s.x) + Math.abs(ta - s.a) * 60;
      s.x += (s.tx - s.x) * .17; s.a += (ta - s.a) * .19;
    });
    seats = seats.filter(function (s) { return s.on || s.a > .02; });
    bowls = bowls.filter(function (s) { return s.on || s.a > .02; });
    var ts = fit(); move += Math.abs(ts - scale) * 300; scale += (ts - scale) * .17;
    if (move < .6) { len = tLen; scale = ts; seats.concat(bowls).forEach(function (s) { s.x = s.tx; s.a = 1; }); draw(); return; }
    draw(); raf = requestAnimationFrame(step);
  }
  function size() {
    if (!spr.wood) return;
    W = stage.clientWidth; dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.round(W * dpr); cv.height = Math.round(cv.clientHeight * dpr);
    scale = fit(); draw();
  }
  document.addEventListener("rumi:people", function (e) {
    n = e.detail;
    if (!spr.wood) return;
    if (calm) { seats = []; bowls = []; layout(true); size(); return; }
    layout(false); if (!raf) raf = requestAnimationFrame(step);
  });
  function start() {
    sprites(); layout(true); size();
    R.bowls.forEach(function (src, i) { var im = new Image(); im.onload = function () { food[i] = bowl(im, i); if (!raf) draw(); }; im.src = src; });
    window.addEventListener("resize", size);
  }
  if (window.IntersectionObserver) {
    var io = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { io.disconnect(); start(); } }, { rootMargin: "700px 0px" });
    io.observe(stage);
  } else start();
})();
