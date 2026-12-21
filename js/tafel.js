/* Reserveren: aantal, dag, uur, naam. De aanvraag gaat als mail naar Rumi, met een link om met één tik te bevestigen. */
(function () {
  "use strict";
  var R = window.RUMI, U = window.RUMI_U, $ = U.$, $$ = U.$$;
  var MAX = 30, STRIP = 9;
  var form = $("[data-tform]");
  var S = { people: 2, day: "", time: "" };
  var now = new Date(), maxD = new Date(now.getFullYear(), now.getMonth() + 4, now.getDate());
  var DD = ["zo", "ma", "di", "wo", "do", "vr", "za"];

  /* ---------- hoeveel ---------- */
  $$("[data-p]").forEach(function (b) {
    b.addEventListener("click", function () {
      S.people = Math.max(1, Math.min(MAX, S.people + (+b.dataset.p)));
      update();
    });
  });

  /* ---------- dagen: de eerstvolgende open avonden, of zelf een datum ---------- */
  function slotsFor(iso) {
    if (!iso) return R.slots.slice();
    var h = U.hoursOn(U.parse(iso)); if (!h) return [];
    var today = iso === U.iso(new Date()), t = new Date(), m = t.getHours() * 60 + t.getMinutes();
    return R.slots.filter(function (s) { return U.mins(s) >= U.mins(h[0]) && U.mins(s) < U.mins(h[1]) && (!today || U.mins(s) > m + 30); });
  }
  var strip = [], d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  for (var i = 0; i < 60 && strip.length < STRIP; i++) {
    var iso = U.iso(d);
    if (U.hoursOn(d) && slotsFor(iso).length) strip.push(iso);
    d.setDate(d.getDate() + 1);
  }
  $("[data-days]").innerHTML = strip.map(function (k) {
    var x = U.parse(k);
    return '<label><input type="radio" name="day" value="' + k + '" aria-label="' + U.nice(x) + '"><span><small>' + DD[x.getDay()] + "</small><b>" + x.getDate() + "</b><small>" + U.MONTHS[x.getMonth()].slice(0, 3) + "</small></span></label>";
  }).join("") + '<label class="other"><span data-other>Andere<br>dag</span><input type="date" data-date min="' + U.iso(now) + '" max="' + U.iso(maxD) + '" aria-label="Andere dag kiezen"></label>';
  var date = $("[data-date]"), other = $("[data-other]"), hint = $("[data-date-hint]");
  $$("[name=day]").forEach(function (r) { r.addEventListener("change", function () { date.value = ""; setDay(r.value); }); });
  date.addEventListener("click", function () { if (date.showPicker) try { date.showPicker(); } catch (e) {} });
  date.addEventListener("change", function () {
    var v = date.value;
    if (!v) { if (!$("[name=day]:checked")) setDay(""); return; }
    $$("[name=day]").forEach(function (r) { r.checked = r.value === v; });
    setDay(v);
  });
  function setDay(v) {
    var warn = "";
    if (v) {
      var x = U.parse(v);
      if (isNaN(x) || v < date.min || v > date.max) { warn = "Kies een dag tussen vandaag en " + U.nice(maxD) + "."; v = ""; }
      else if (!U.hoursOn(x)) {
        var n = U.nextOpen(x);
        warn = "Op " + U.DAYS[x.getDay()] + " is Rumi gesloten." + (n ? " De volgende open avond is " + U.nice(n) + "." : ""); v = "";
      }
    }
    S.day = v;
    var own = v && strip.indexOf(v) < 0;
    other.parentNode.classList.toggle("on", !!own);
    if (own) { var o = U.parse(v); other.innerHTML = "<small>" + DD[o.getDay()] + "</small><b>" + o.getDate() + "</b><small>" + U.MONTHS[o.getMonth()].slice(0, 3) + "</small>"; }
    else other.innerHTML = "Andere<br>dag";
    hint.textContent = warn; hint.classList.toggle("warn", !!warn);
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

  update();
})();
