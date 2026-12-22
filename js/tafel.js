/* Reserveren: aantal, dag, uur, naam. De aanvraag gaat als mail naar Rumi, met een link om met één tik te bevestigen. */
(function () {
  "use strict";
  var R = window.RUMI, U = window.RUMI_U, $ = U.$, $$ = U.$$;
  var MAX = 30;
  var form = $("[data-tform]");
  var S = { people: 2, day: "", time: "" };
  var now = new Date(), maxD = new Date(now.getFullYear(), now.getMonth() + 4, now.getDate());

  /* ---------- hoeveel ---------- */
  $$("[data-p]").forEach(function (b) {
    b.addEventListener("click", function () {
      S.people = Math.max(1, Math.min(MAX, S.people + (+b.dataset.p)));
      update();
    });
  });

  /* ---------- dagen: een kalender per maand ---------- */
  function slotsFor(iso) {
    if (!iso) return R.slots.slice();
    var h = U.hoursOn(U.parse(iso)); if (!h) return [];
    var today = iso === U.iso(new Date()), t = new Date(), m = t.getHours() * 60 + t.getMinutes();
    return R.slots.filter(function (s) { return U.mins(s) >= U.mins(h[0]) && U.mins(s) < U.mins(h[1]) && (!today || U.mins(s) > m + 30); });
  }
  /* Altijd zes weken, zodat de hoogte gelijk blijft. Gesloten en voorbije dagen kan je niet aantikken. */
  var today = new Date(now.getFullYear(), now.getMonth(), now.getDate()), minISO = U.iso(today), maxISO = U.iso(maxD);
  var grid = $("[data-cal-days]"), title = $("[data-cal-title]"), view, focusDay = "";
  function isOpen(iso) { return iso >= minISO && iso <= maxISO && slotsFor(iso).length > 0; }
  function monthOf(d) { return new Date(d.getFullYear(), d.getMonth(), 1); }
  function firstOpen() {
    var d = new Date(today);
    for (var i = 0; i < 130; i++) { if (isOpen(U.iso(d))) return new Date(d); d.setDate(d.getDate() + 1); }
    return today;
  }
  function away(d) { return (d.getFullYear() - view.getFullYear()) * 12 + d.getMonth() - view.getMonth(); }
  function dayBtn(iso) { return grid.querySelector('[data-day="' + iso + '"]'); }

  function calendar(dir) {
    var m = view.getMonth(), d = new Date(view), can = [], html = "";
    d.setDate(1 - (view.getDay() + 6) % 7);
    for (var i = 0; i < 42; i++) {
      var iso = U.iso(d), ok = isOpen(iso);
      if (ok) can.push(iso);
      html += '<button type="button" data-day="' + iso + '" class="' + (d.getMonth() !== m ? "out" : "") + (iso === minISO ? " now" : "") + '"' +
        (ok ? "" : " disabled") + ' aria-pressed="' + (iso === S.day) + '" aria-label="' + U.nice(d) + (ok ? "" : ", niet mogelijk") + '" tabindex="-1">' + d.getDate() + "</button>";
      d.setDate(d.getDate() + 1);
    }
    grid.innerHTML = html;
    title.textContent = U.cap(U.MONTHS[m]) + " " + view.getFullYear();
    var inMonth = can.filter(function (k) { return U.parse(k).getMonth() === m; });
    var start = can.indexOf(focusDay) > -1 ? focusDay : can.indexOf(S.day) > -1 ? S.day : inMonth[0] || can[0];
    if (start) dayBtn(start).tabIndex = 0;
    $('[data-cal-go="-1"]').disabled = view <= monthOf(today);
    $('[data-cal-go="1"]').disabled = view >= monthOf(maxD);
    if (dir) { grid.classList.remove("next", "prev"); void grid.offsetWidth; grid.classList.add(dir > 0 ? "next" : "prev"); }
  }
  function go(n) { view = new Date(view.getFullYear(), view.getMonth() + n, 1); calendar(n); }
  $$("[data-cal-go]").forEach(function (b) { b.addEventListener("click", function () { go(+b.dataset.calGo); }); });
  grid.addEventListener("click", function (e) {
    var b = e.target.closest("[data-day]");
    if (!b || b.disabled) return;
    focusDay = b.dataset.day; setDay(focusDay);
    var n = away(U.parse(focusDay));
    if (n) { go(n); dayBtn(focusDay).focus({ preventScroll: true }); }
  });
  /* pijltjestoetsen springen naar de volgende dag die open is */
  grid.addEventListener("keydown", function (e) {
    var by = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 7, ArrowUp: -7 }[e.key], b = e.target.closest("[data-day]");
    if (!by || !b) return;
    e.preventDefault();
    var d = U.parse(b.dataset.day), k;
    do { d.setDate(d.getDate() + by); k = U.iso(d); } while (k >= minISO && k <= maxISO && !isOpen(k));
    if (!isOpen(k)) return;
    focusDay = k;
    var n = away(d);
    if (n) go(n); else $$("[data-day]", grid).forEach(function (x) { x.tabIndex = x.dataset.day === k ? 0 : -1; });
    dayBtn(k).focus();
  });
  var shut = [1, 2, 3, 4, 5, 6, 0].filter(function (i) { return !R.hours[i]; }).map(function (i) { return U.DAYS[i]; });
  $("[data-cal-hint]").textContent = shut.length ? U.cap(shut.length > 1 ? shut.slice(0, -1).join(", ") + " en " + shut[shut.length - 1] : shut[0]) + " gesloten." : "";

  function setDay(v) {
    S.day = v;
    $$("[data-day]", grid).forEach(function (b) { var on = b.dataset.day === v; b.setAttribute("aria-pressed", on); b.tabIndex = on ? 0 : -1; });
    clear("when"); times(); summary();
  }

  /* ---------- uren ---------- */
  function times() {
    var list = slotsFor(S.day), group = S.people >= R.groupFrom;
    if (S.time && S.time !== "lunch" && list.indexOf(S.time) < 0) S.time = "";
    if (S.time === "lunch" && !group) S.time = "";
    $("[data-slots]").innerHTML = R.slots.map(function (s) {
      return '<label><input type="radio" name="time" value="' + s + '"' + (list.indexOf(s) < 0 ? " disabled" : "") + (S.time === s ? " checked" : "") + "><span>" + s + "</span></label>";
    }).join("") + '<label class="lunch' + (group ? " on" : "") + '"><input type="radio" name="time" value="lunch"' + (group ? "" : " disabled") + (S.time === "lunch" ? " checked" : "") + "><span>Lunch</span></label>";
    $$("[name=time]").forEach(function (r) { r.addEventListener("change", function () { S.time = r.value; clear("when"); summary(); }); });
  }

  /* ---------- samenvatting ---------- */
  function when() {
    if (!S.day) return "";
    return U.nice(U.parse(S.day)) + (S.time === "lunch" ? ", lunch" : S.time ? " om " + S.time : "");
  }
  function summary() {
    $("[data-tsum]").textContent = "Tafel voor " + S.people + (when() ? ", " + when() : "");
  }
  function update() {
    $("[data-people]").textContent = S.people;
    $("[data-group-hint]").textContent = S.people >= R.groupFrom ? "Rumi belt of mailt je over de details. Lunch kan op aanvraag." : "";
    times(); summary();
    document.dispatchEvent(new CustomEvent("rumi:people", { detail: S.people }));
  }

  /* ---------- versturen ---------- */
  var fName = form.querySelector("[name=name]"), fPhone = form.querySelector("[name=phone]"), fNote = form.querySelector("[name=note]"), err = $("[data-terr]");
  function clear(f) { form.querySelector('[data-f="' + f + '"]').classList.remove("missing"); err.textContent = ""; }
  function miss(f) { form.querySelector('[data-f="' + f + '"]').classList.add("missing"); }
  [fName, fPhone].forEach(function (f) { f.addEventListener("input", function () { f.classList.remove("invalid"); clear("who"); }); });

  /* 0470 12 34 56 wordt 32470123456, voor een WhatsApp-link */
  function wa(phone) {
    var n = phone.replace(/[^\d+]/g, "").replace(/^\+/, "00").replace(/^00/, "I");
    if (n[0] === "I") return n.slice(1).replace(/^320/, "32");
    return /^04\d{8}$/.test(n) ? "32" + n.slice(1) : "";
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var need = [], name = fName.value.trim(), phone = fPhone.value.trim();
    $$(".missing", form).forEach(function (f) { f.classList.remove("missing"); });
    if (!S.day) { need.push("een dag"); miss("when"); }
    if (!S.time) { need.push("een uur"); miss("when"); }
    if (name.length < 2) { need.push("je naam"); fName.classList.add("invalid"); miss("who"); }
    if (phone.replace(/\D/g, "").length < 9) { need.push("je telefoonnummer"); fPhone.classList.add("invalid"); miss("who"); }
    if (need.length) {
      err.textContent = "Nog nodig: " + (need.length > 1 ? need.slice(0, -1).join(", ") + " en " + need[need.length - 1] : need[0]) + ".";
      return;
    }
    err.textContent = "";
    var note = fNote.value.trim(), w = when(), num = wa(phone), group = S.people >= R.groupFrom;
    var lines = ["Nieuwe tafelaanvraag via de website", "",
      "Wanneer: " + w, "Personen: " + S.people + (group ? " (groep)" : ""), "Naam: " + name, "Telefoon: " + phone];
    if (note) lines.push("Opmerking: " + note);
    lines.push("");
    if (num) {
      var hi = "Dag " + name + ", ", link = function (t) { return "https://wa.me/" + num + "?text=" + encodeURIComponent(t); };
      lines.push("Bevestigen met één tik (WhatsApp):", link(hi + "je tafel voor " + S.people + " bij Rumi op " + w + " staat vast. Tot dan!"), "",
        "Geen plaats meer:", link(hi + "op " + w + " zitten we helaas vol. Past een ander uur of een andere dag?"));
    } else lines.push("Bevestigen: bel " + phone + ".");
    U.send("Tafel voor " + S.people + ", " + w + " (" + name + ")", lines.join("\n"));
  });

  view = monthOf(firstOpen()); calendar();
  update();
})();
