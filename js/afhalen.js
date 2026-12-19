(function () {
  "use strict";
  var R = window.RUMI, U = window.RUMI_U, $ = U.$, $$ = U.$$;
  var T = R.takeaway, sec = $("[data-takeaway]");
  var navItem = $("[data-takeaway-only]");
  if (!T || !sec) { if (navItem) navItem.remove(); return; }

  var todayIso = U.iso(new Date());
  var open = todayIso <= T.orderUntil;
  var lastPickup = T.pickup.slice().sort().pop();
  if (!open && todayIso > lastPickup && !R.demo) { sec.remove(); if (navItem) navItem.remove(); return; }
  sec.hidden = false;

  var S = { people: 4, dishes: [], day: "", extra: false };
  var form = $("[data-ta-form]");

  $("[data-ta-kicker]").textContent = T.kicker;
  $("[data-ta-title]").textContent = T.title;
  $("[data-ta-lead]").textContent = T.lead + " €" + T.price + " per persoon.";
  $("[data-ta-max]").textContent = T.pick;
  $("[data-ta-until]").textContent = U.nice(U.parse(T.orderUntil));
  $("[data-ta-extra-label]").textContent = T.extra.name + ", + €" + T.extra.price + " p.p.";

  var until = U.parse(T.orderUntil);
  var days = T.pickup.map(function (p) { return U.parse(p); });
  var dayText = days.map(function (d) { return d.getDate(); }).join(" of ") + " " + U.MONTHS[days[0].getMonth()];
  $("[data-ta-deadline]").textContent = open
    ? (todayIso === T.orderUntil ? "Bestellen kan nog vandaag, " + U.nice(until) + ". " : "Bestellen kan tot en met " + U.nice(until) + ". ") + "Afhalen op " + dayText + "."
    : "Afhalen op " + dayText + ".";

  $("[data-ta-dishes]").innerHTML = T.dishes.map(function (d, i) {
    return '<li class="dish"><input type="checkbox" id="ta-d' + i + '" value="' + i + '" aria-label="' + U.esc(d[0]) + (d[1] ? ", vegetarisch" : "") + '">' +
      '<span aria-hidden="true">' + U.esc(d[0]) + (d[1] ? '<i class="leaf" title="vegetarisch">V</i>' : "") + "</span></li>";
  }).join("");
  $("[data-ta-days]").innerHTML = days.map(function (d, i) {
    return '<label><input type="radio" name="taday" value="' + T.pickup[i] + '"><span>' + U.DAYS[d.getDay()].slice(0, 2) + "<b>" + d.getDate() + "</b>" + U.MONTHS[d.getMonth()].slice(0, 3) + "</span></label>";
  }).join("");

  var boxes = $$("[data-ta-dishes] input");
  boxes.forEach(function (b) {
    b.addEventListener("change", function () {
      S.dishes = boxes.filter(function (x) { return x.checked; }).map(function (x) { return +x.value; });
      var full = S.dishes.length >= T.pick;
      boxes.forEach(function (x) { if (!x.checked) x.disabled = full; });
      $("[data-ta-n]").textContent = S.dishes.length;
      $("[data-ta-err]").textContent = "";
    });
  });
  $$("[data-tp]").forEach(function (b) {
    b.addEventListener("click", function () { S.people = Math.max(1, Math.min(30, S.people + (+b.dataset.tp))); render(); });
  });
  $$("input[name=taday]").forEach(function (r) { r.addEventListener("change", function () { S.day = r.value; $("[data-ta-err]").textContent = ""; }); });
  $("[data-ta-extra]").addEventListener("change", function (e) { S.extra = e.target.checked; render(); });

  function total() { return S.people * (T.price + (S.extra ? T.extra.price : 0)); }
  function render() {
    $("[data-ta-people]").textContent = S.people;
    $("[data-ta-total]").innerHTML = "<span>" + S.people + (S.people === 1 ? " persoon" : " personen") + " × €" + (T.price + (S.extra ? T.extra.price : 0)) + "</span><b>" + U.euro(total()) + "</b>";
  }

  function setClosed(closed) {
    sec.classList.toggle("closed", closed);
    $("[data-ta-closed]").hidden = !closed;
    $$("input,button", form).forEach(function (x) { x.disabled = closed; });
    boxes.forEach(function (x) { x.disabled = closed; });
    if (!closed) boxes.forEach(function (x) { if (!x.checked) x.disabled = S.dishes.length >= T.pick; });
  }
  if (!open) {
    setClosed(true);
    if (navItem && !R.demo) navItem.remove();
    if (R.demo) {
      var pv = $("[data-ta-preview]");
      pv.hidden = false;
      pv.addEventListener("click", function () { setClosed(false); pv.hidden = true; $("[data-ta-closed]").hidden = true; });
    }
  }

  var fName = form.querySelector("[name=name]"), fPhone = form.querySelector("[name=phone]");
  [fName, fPhone].forEach(function (f) { f.addEventListener("input", function () { f.classList.remove("invalid"); }); });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var need = [], err = $("[data-ta-err]");
    if (S.dishes.length !== T.pick) need.push(T.pick === 1 ? "1 gerecht" : (T.pick - S.dishes.length) + " gerecht" + (T.pick - S.dishes.length === 1 ? "" : "jes") + " meer");
    if (!S.day) need.push("een afhaaldag");
    var name = fName.value.trim(), phone = fPhone.value.trim();
    if (name.length < 2) { need.push("je naam"); fName.classList.add("invalid"); }
    if (phone.replace(/\D/g, "").length < 9) { need.push("een telefoonnummer"); fPhone.classList.add("invalid"); }
    if (need.length) {
      err.textContent = "Nog nodig: " + (need.length > 1 ? need.slice(0, -1).join(", ") + " en " + need[need.length - 1] : need[0]) + ".";
      return;
    }
    err.textContent = "";
    var d = U.parse(S.day);
    var lines = [
      "Bestelling " + T.kicker.toLowerCase() + " via de website",
      "",
      "Afhalen op: " + U.nice(d),
      "Personen: " + S.people,
      "Gerechten (" + T.pick + "): " + S.dishes.map(function (i) { return T.dishes[i][0]; }).join(", "),
      "Met saffraanrijst, traditionele gekarameliseerde rijst en salade.",
      T.extra.name + ": " + (S.extra ? "ja" : "nee"),
      "Totaal: " + U.euro(total()),
      "Naam: " + name,
      "Telefoon: " + phone
    ];
    U.send("Kerstmenu voor " + S.people + ", afhalen " + d.getDate() + " " + U.MONTHS[d.getMonth()] + " (" + name + ")", lines.join("\n"));
  });

  render();
})();
