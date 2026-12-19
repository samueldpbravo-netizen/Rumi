(function () {
  "use strict";
  var R = window.RUMI, U = window.RUMI_U, $ = U.$, $$ = U.$$;
  var NS = "http://www.w3.org/2000/svg";
  var DIET = [
    { k: "vlees", label: "vlees", color: "#8e2f2f" },
    { k: "vegetarisch", label: "vegetarisch", color: "#4f7a3a" },
    { k: "vegan", label: "vegan", color: "#d9a42c" }
  ];
  var rt = {};
  R.menu[0].items.forEach(function (it) { rt[it.id] = it; });
  var minAlaCarte = Infinity;
  R.menu.slice(1, 3).forEach(function (c) { c.items.forEach(function (it) { minAlaCarte = Math.min(minAlaCarte, it.price); }); });
  var WHAT = [
    { id: "watani", name: "Watani", sub: rt.watani.dishes + " gerechten, €" + rt.watani.price + " p.p." },
    { id: "rumi", name: "Rumi", sub: rt.rumi.dishes + " gerechten, €" + rt.rumi.price + " p.p." },
    { id: "kaart", name: "À la carte", sub: "grills en chef, je kiest aan tafel" }
  ];
  var MAX = 30;
  var S = { what: "watani", people: 2, diets: [0, 0], prevPeople: 0, prevWhat: "" };
  var form = $("[data-tform]");
  var svg = $("[data-table]");

  /* ---------- keuze ---------- */
  $("[data-what]").innerHTML = WHAT.map(function (w) {
    return '<label><input type="radio" name="what" value="' + w.id + '"' + (w.id === S.what ? " checked" : "") + "><span><b>" + w.name + "</b><small>" + w.sub + "</small></span></label>";
  }).join("");
  $$("input[name=what]", form).forEach(function (r) {
    r.addEventListener("change", function () { S.what = r.value; update(); });
  });
  document.addEventListener("rumi:plan", function (e) {
    var r = form.querySelector('input[name=what][value="' + e.detail + '"]');
    if (r) { r.checked = true; S.what = e.detail; update(); }
  });

  $$("[data-p]").forEach(function (b) {
    b.addEventListener("click", function () { setPeople(S.people + (+b.dataset.p)); });
  });
  function setPeople(n) {
    n = Math.max(1, Math.min(MAX, n));
    while (S.diets.length < n) S.diets.push(0);
    S.diets.length = n;
    S.people = n;
    update();
  }

  /* ---------- datum en uur ---------- */
  var date = $("[data-date]"), time = $("[data-time]");
  var today = new Date();
  var maxD = new Date(today.getFullYear(), today.getMonth() + 4, today.getDate());
  date.min = U.iso(today); date.max = U.iso(maxD);
  function fillTimes() {
    var keep = time.value;
    var d = date.value ? U.parse(date.value) : null;
    var isToday = d && U.iso(d) === U.iso(new Date());
    var nowM = new Date().getHours() * 60 + new Date().getMinutes();
    var opts = ['<option value="">Kies een uur</option>'];
    R.slots.forEach(function (s) {
      if (isToday && U.mins(s) <= nowM + 30) return;
      opts.push('<option value="' + s + '">' + s + "</option>");
    });
    if (S.people >= R.groupFrom) opts.push('<option value="lunch">Lunch, op aanvraag</option>');
    time.innerHTML = opts.join("");
    if (keep && time.querySelector('option[value="' + keep + '"]')) time.value = keep;
  }
  function checkDate() {
    var hint = $("[data-date-hint]");
    hint.className = "hint";
    if (!date.value) { hint.textContent = ""; return false; }
    var d = U.parse(date.value);
    if (isNaN(d) || date.value < date.min || date.value > date.max) {
      hint.className = "hint warn"; hint.textContent = "Kies een datum tussen vandaag en " + U.nice(maxD) + "."; return false;
    }
    if (time.value === "lunch") { hint.textContent = U.cap(U.nice(d)) + ". Lunch is op aanvraag voor groepen."; return true; }
    var h = U.hoursOn(d);
    if (!h) {
      var n = U.nextOpen(d);
      hint.className = "hint warn";
      hint.textContent = "Op " + U.DAYS[d.getDay()] + " is Rumi gesloten." + (n ? " De eerstvolgende open avond is " + U.nice(n) + "." : "");
      return false;
    }
    hint.textContent = U.cap(U.nice(d)) + ", open van " + h[0] + " tot " + h[1] + ".";
    return true;
  }
  U.cap = function (s) { return s.charAt(0).toUpperCase() + s.slice(1); };
  date.addEventListener("change", function () { fillTimes(); checkDate(); clearMissing("when"); });
  time.addEventListener("change", function () { checkDate(); clearMissing("when"); });
  fillTimes();

  /* ---------- tafel tekenen ---------- */
  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function seatPositions(n) {
    var seats = [], shape;
    if (n <= 8) {
      shape = { type: "round", cx: 300, cy: 260, r: 110 + n * 6 };
      var R2 = shape.r + 48;
      for (var i = 0; i < n; i++) {
        var a = -Math.PI / 2 + i * 2 * Math.PI / n + (n === 2 ? Math.PI / 2 : 0);
        seats.push({ x: shape.cx + R2 * Math.cos(a), y: shape.cy + R2 * Math.sin(a), a: a });
      }
      var xs = seats.map(function (p) { return p.x; }), ys = seats.map(function (p) { return p.y; });
      var x0 = Math.min(300 - shape.r, Math.min.apply(null, xs) - 60) - 16, x1 = Math.max(300 + shape.r, Math.max.apply(null, xs) + 60) + 16;
      var y0 = Math.min(260 - shape.r, Math.min.apply(null, ys) - 60) - 16, y1 = Math.max(260 + shape.r, Math.max.apply(null, ys) + 60) + 16;
      return { seats: seats, shape: shape, vb: x0 + " " + y0 + " " + (x1 - x0) + " " + (y1 - y0) };
    }
    var side = Math.ceil(n / 2), gap = 74, len = side * gap + 40;
    var W = Math.max(600, len + 80), H = 420;
    shape = { type: "long", x: (W - len) / 2, y: 150, w: len, h: 120 };
    for (var j = 0; j < n; j++) {
      var top = j < side, k = top ? j : j - side;
      var cnt = top ? side : n - side;
      var x0 = shape.x + 20 + gap / 2 + k * gap + (top ? 0 : (side - cnt) * gap / 2);
      seats.push({ x: x0, y: top ? shape.y - 38 : shape.y + shape.h + 38, a: top ? -Math.PI / 2 : Math.PI / 2 });
    }
    return { seats: seats, shape: shape, vb: "0 0 " + W + " " + H };
  }
  function drawTable() {
    var n = S.people, L = seatPositions(n);
    svg.setAttribute("viewBox", L.vb);
    svg.innerHTML = "";
    var defs = el("defs", {}, svg);
    void defs;
    var sh = L.shape;
    /* stoelen */
    L.seats.forEach(function (s) {
      var cx = s.x + Math.cos(s.a) * 30, cy = s.y + Math.sin(s.a) * 30;
      el("rect", { x: cx - 24, y: cy - 9, width: 48, height: 18, rx: 4, fill: "#3b3936", transform: "rotate(" + (s.a * 180 / Math.PI + 90) + " " + cx + " " + cy + ")" }, svg);
    });
    /* tafel */
    if (sh.type === "round") {
      el("circle", { cx: sh.cx + 4, cy: sh.cy + 6, r: sh.r, fill: "rgba(0,0,0,.12)" }, svg);
      el("circle", { cx: sh.cx, cy: sh.cy, r: sh.r, fill: "#8b5e3c" }, svg);
      el("circle", { cx: sh.cx, cy: sh.cy, r: sh.r - 9, fill: "none", stroke: "#7a5133", "stroke-width": 2 }, svg);
    } else {
      el("rect", { x: sh.x + 4, y: sh.y + 6, width: sh.w, height: sh.h, rx: 6, fill: "rgba(0,0,0,.12)" }, svg);
      el("rect", { x: sh.x, y: sh.y, width: sh.w, height: sh.h, rx: 6, fill: "#8b5e3c" }, svg);
      el("rect", { x: sh.x + 9, y: sh.y + 9, width: sh.w - 18, height: sh.h - 18, rx: 3, fill: "none", stroke: "#7a5133", "stroke-width": 2 }, svg);
    }
    /* schalen in het midden */
    var bowls = [];
    if (S.what !== "kaart") {
      var k = rt[S.what].dishes, cols = ["#c9822f", "#8e2f2f", "#5d7d3c"];
      for (var i = 0; i < k; i++) bowls.push({ r: 17, fill: cols[i % 3] });
      bowls.push({ r: 21, fill: "#f1e4c3", rice: 1 }, { r: 21, fill: "#e4b84f", rice: 1 });
      bowls.push({ r: 18, fill: "#7f9e4c" });
    }
    var changed = S.prevWhat !== S.what || S.prevPeople === 0;
    var gB = el("g", {}, svg);
    if (bowls.length) {
      bowls.forEach(function (b, i) {
        var x, y;
        if (sh.type === "round") {
          var outer = bowls.length - 3;
          if (i >= outer) { var ai = (i - outer) * 2 * Math.PI / 3 + Math.PI / 2; x = sh.cx + 31 * Math.cos(ai); y = sh.cy + 31 * Math.sin(ai); }
          else { var ao = i * 2 * Math.PI / outer - Math.PI / 2; var rr = Math.min(sh.r - 28, 92); x = sh.cx + rr * Math.cos(ao); y = sh.cy + rr * Math.sin(ao); }
        } else {
          var step = (sh.w - 60) / Math.max(bowls.length, 1);
          x = sh.x + 30 + step * (i + 0.5); y = sh.y + sh.h / 2 + (i % 2 ? 22 : -22);
        }
        var g = el("g", { "class": changed ? "pop" : "" }, gB);
        g.style.animationDelay = (i * 0.05).toFixed(2) + "s";
        el("circle", { cx: x, cy: y, r: b.r + 4, fill: "#f6efe2" }, g);
        el("circle", { cx: x, cy: y, r: b.r, fill: b.fill }, g);
        if (b.rice) for (var d = 0; d < 5; d++) el("circle", { cx: x - 8 + (d * 7) % 16, cy: y - 6 + (d * 5) % 12, r: 1.6, fill: "#b07a2a" }, g);
      });
    } else {
      var cx0 = sh.type === "round" ? sh.cx : sh.x + sh.w / 2, cy0 = sh.type === "round" ? sh.cy : sh.y + sh.h / 2;
      var gl = el("g", { "class": changed ? "pop" : "" }, gB);
      el("rect", { x: cx0 - 46, y: cy0 - 30, width: 92, height: 60, rx: 2, fill: "#f6efe2" }, gl);
      for (var ln = 0; ln < 4; ln++) el("rect", { x: cx0 - 32, y: cy0 - 18 + ln * 11, width: ln % 2 ? 46 : 64, height: 3, fill: "#9e927b" }, gl);
      var tx = el("text", { x: cx0, y: cy0 + 56, "text-anchor": "middle", fill: "#f6efe2", "font-family": "Bodoni Moda, serif", "font-size": 22 }, gl);
      tx.textContent = "à la carte";
    }
    /* borden */
    L.seats.forEach(function (s, i) {
      var g = el("g", { "class": "plate" + (i >= S.prevPeople ? " pop" : ""), tabindex: 0, role: "button", "data-i": i,
        "aria-label": "Persoon " + (i + 1) + ": " + DIET[S.diets[i]].label + ". Tik om te wisselen." }, svg);
      el("circle", { "class": "rim", cx: s.x, cy: s.y, r: 25, fill: "#f6efe2", stroke: "#cfc3ab", "stroke-width": 1.5 }, g);
      el("circle", { cx: s.x, cy: s.y, r: 16, fill: "none", stroke: "#d8ccb3", "stroke-width": 1 }, g);
      el("circle", { cx: s.x, cy: s.y, r: 8, fill: DIET[S.diets[i]].color }, g);
    });
    S.prevPeople = n; S.prevWhat = S.what;
  }
  function cycle(i) {
    S.diets[i] = (S.diets[i] + 1) % 3;
    drawTable(); legend(); summary();
    var g = svg.querySelector('.plate[data-i="' + i + '"]');
    if (g) g.focus({ preventScroll: true });
  }
  svg.addEventListener("click", function (e) {
    var g = e.target.closest(".plate"); if (g) cycle(+g.dataset.i);
  });
  svg.addEventListener("keydown", function (e) {
    var g = e.target.closest(".plate");
    if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); cycle(+g.dataset.i); }
  });

  function counts() {
    var c = [0, 0, 0];
    S.diets.forEach(function (d) { c[d]++; });
    return c;
  }
  function dietText() {
    var c = counts(), parts = [];
    DIET.forEach(function (d, i) { if (c[i]) parts.push(c[i] + " " + d.label); });
    return parts.join(", ");
  }
  function legend() {
    var c = counts();
    $("[data-diet-legend]").innerHTML = DIET.map(function (d, i) {
      return '<span><i style="background:' + d.color + '"></i>' + c[i] + " " + d.label + "</span>";
    }).join("");
  }

  function total() { return S.what === "kaart" ? 0 : S.people * rt[S.what].price; }
  function summary() {
    var box = $("[data-tsum]");
    if (S.what === "kaart") {
      box.innerHTML = '<div class="big">À la carte</div><p>' + S.people + (S.people === 1 ? " persoon" : " personen") + ". Je kiest aan tafel. Grills en gerechten van de chef vanaf €" + minAlaCarte + ".</p>";
    } else {
      var it = rt[S.what];
      box.innerHTML = '<div class="big">' + U.euro(total()) + "</div><p>" + S.people + " × rijsttafel " + it.name.nl + " à €" + it.price + " p.p. Zonder drank en dessert.</p><p>" + U.esc(dietText()) + "</p>";
    }
  }

  function actions() {
    var box = $("[data-tactions]"), group = S.people >= R.groupFrom;
    var hint = $("[data-group-hint]");
    hint.className = "hint" + (group ? " warn" : "");
    hint.textContent = group ? "Vanaf " + R.groupFrom + " personen reserveer je per telefoon of mail. Dit formulier stuurt die mail naar Rumi." : (R.booking ? "Tot " + (R.groupFrom - 1) + " personen kan je ook meteen online reserveren." : "");
    if (!group && R.booking) {
      box.innerHTML = '<a class="btn wide" href="' + R.booking + '" target="_blank" rel="noopener">Reserveer meteen online</a>' +
        '<button class="btn btn-ghost wide" type="submit">Of stuur dit als aanvraag</button>';
    } else {
      box.innerHTML = '<button class="btn wide" type="submit">Aanvraag versturen</button>' +
        '<div class="row"><a class="btn btn-ghost btn-sm" href="' + R.phoneHref + '">Bel ' + U.esc(R.phone) + '</a><a class="btn btn-ghost btn-sm" href="mailto:' + R.email + '">Mail zelf</a></div>';
    }
  }

  function update() {
    $("[data-people]").textContent = S.people;
    fillTimes();
    drawTable(); legend(); summary(); actions();
    if (date.value) checkDate();
  }

  /* ---------- versturen ---------- */
  function clearMissing(f) { var fs = form.querySelector('[data-f="' + f + '"]'); if (fs) fs.classList.remove("missing"); }
  var fName = form.querySelector("[name=name]"), fPhone = form.querySelector("[name=phone]"), fNote = form.querySelector("[name=note]");
  fName.addEventListener("input", function () { fName.classList.remove("invalid"); clearMissing("who"); });
  fPhone.addEventListener("input", function () { fPhone.classList.remove("invalid"); clearMissing("who"); });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var need = [], err = $("[data-terr]");
    $$(".missing", form).forEach(function (f) { f.classList.remove("missing"); });
    var okDate = checkDate();
    if (!date.value || !okDate) { need.push("een datum op een open dag"); date.classList.add("invalid"); form.querySelector('[data-f="when"]').classList.add("missing"); }
    else date.classList.remove("invalid");
    if (!time.value) { need.push("een uur"); time.classList.add("invalid"); form.querySelector('[data-f="when"]').classList.add("missing"); }
    else time.classList.remove("invalid");
    var name = fName.value.trim(), phone = fPhone.value.trim();
    if (name.length < 2) { need.push("je naam"); fName.classList.add("invalid"); form.querySelector('[data-f="who"]').classList.add("missing"); }
    if (phone.replace(/\D/g, "").length < 9) { need.push("een telefoonnummer"); fPhone.classList.add("invalid"); form.querySelector('[data-f="who"]').classList.add("missing"); }
    if (need.length) {
      err.textContent = "Nog nodig: " + (need.length > 1 ? need.slice(0, -1).join(", ") + " en " + need[need.length - 1] : need[0]) + ".";
      var first = form.querySelector(".missing");
      if (first) first.scrollIntoView({ behavior: U.reduce ? "auto" : "smooth", block: "center" });
      return;
    }
    err.textContent = "";
    var d = U.parse(date.value);
    var when = U.nice(d) + " " + d.getFullYear() + ", " + (time.value === "lunch" ? "lunch (op aanvraag)" : time.value);
    var eat = S.what === "kaart" ? "à la carte" : "rijsttafel " + rt[S.what].name.nl + " (" + rt[S.what].dishes + " gerechten), richtprijs " + U.euro(total());
    var lines = [
      "Tafelaanvraag via de website",
      "",
      "Wanneer: " + when,
      "Personen: " + S.people + (S.people >= R.groupFrom ? " (groep)" : ""),
      "Eten: " + eat,
      "Dieet: " + dietText(),
      "Naam: " + name,
      "Telefoon: " + phone
    ];
    var note = fNote.value.trim();
    if (note) lines.push("Opmerking: " + note);
    var subject = "Tafel voor " + S.people + " op " + U.nice(d) + ", " + (time.value === "lunch" ? "lunch" : time.value) + " (" + name + ")";
    U.send(subject, lines.join("\n"));
  });

  update();
})();
