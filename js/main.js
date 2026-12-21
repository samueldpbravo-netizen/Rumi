(function () {
  "use strict";
  var R = window.RUMI;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var DAYS = ["zondag", "maandag", "dinsdag", "woensdag", "donderdag", "vrijdag", "zaterdag"];
  var MONTHS = ["januari", "februari", "maart", "april", "mei", "juni", "juli", "augustus", "september", "oktober", "november", "december"];

  /* ---------- gedeelde hulpjes ---------- */
  var U = window.RUMI_U = {
    $: $, $$: $$, reduce: reduce, DAYS: DAYS, MONTHS: MONTHS,
    esc: function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); },
    euro: function (n) { return "€" + (Math.round(n * 100) / 100).toFixed(Number.isInteger(n) ? 0 : 2).replace(".", ","); },
    iso: function (d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); },
    parse: function (s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); },
    nice: function (d) { return DAYS[d.getDay()] + " " + d.getDate() + " " + MONTHS[d.getMonth()]; },
    hoursOn: function (d) {
      var k = U.iso(d);
      if (R.special && Object.prototype.hasOwnProperty.call(R.special, k)) return R.special[k];
      return R.hours[d.getDay()];
    },
    nextOpen: function (from) {
      var d = new Date(from.getFullYear(), from.getMonth(), from.getDate());
      for (var i = 1; i <= 21; i++) {
        d.setDate(d.getDate() + 1);
        if (U.hoursOn(d)) return new Date(d);
      }
      return null;
    },
    mins: function (hhmm) { var p = hhmm.split(":"); return +p[0] * 60 + +p[1]; },
    send: send,
    modal: openModal,
    cap: function (s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  };

  /* ---------- links en vaste tekst ---------- */
  function fill() {
    $$("[data-tel]").forEach(function (a) { a.href = R.phoneHref; a.textContent = R.phone; });
    $$("[data-mail]").forEach(function (a) { a.href = "mailto:" + R.email; a.textContent = R.email; });
    $$("[data-maps]").forEach(function (a) { a.href = R.maps; });
    $$("[data-apple]").forEach(function (a) { a.href = R.appleMaps; });
    $$("[data-osm]").forEach(function (a) { a.href = R.osm; });
    $$("[data-ig]").forEach(function (a) { a.href = R.instagram; });
    $$("[data-fb]").forEach(function (a) { a.href = R.facebook; });
    $$("[data-addr]").forEach(function (p) { p.innerHTML = U.esc(R.address) + "<br>" + U.esc(R.city); });
    $$("[data-foot-addr]").forEach(function (p) { p.textContent = R.address + ", " + R.city + " · " + R.phone + " · " + R.email; });
    $$("[data-lunch]").forEach(function (p) { p.textContent = R.lunch; });
    $$("[data-cater]").forEach(function (a) {
      a.href = "mailto:" + R.email + "?subject=" + encodeURIComponent("Catering of feest bij Rumi") +
        "&body=" + encodeURIComponent("Dag Rumi,\n\nWe denken aan:\nDatum:\nAantal personen:\nWaar:\nWat we in gedachten hebben:\n\nNaam:\nTelefoon:\n");
    });
  }

  /* ---------- status en uren ---------- */
  function status() {
    var now = new Date();
    var h = U.hoursOn(now), m = now.getHours() * 60 + now.getMinutes();
    var t;
    if (h && m >= U.mins(h[0]) && m < U.mins(h[1])) t = "Nu open, tot " + h[1] + ".";
    else if (h && m < U.mins(h[0])) t = "Vanavond open van " + h[0] + " tot " + h[1] + ".";
    else {
      var n = U.nextOpen(now);
      if (n) {
        var diff = Math.round((n - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5);
        t = "Nu gesloten. " + (diff === 1 ? "Morgen" : U.cap(DAYS[n.getDay()])) + " weer open vanaf " + U.hoursOn(n)[0] + ".";
      } else t = "Nu gesloten.";
    }
    var el = $("[data-status]"); if (el) el.textContent = t;
    var today = $("[data-today]");
    if (today) {
      var nx = U.nextOpen(now);
      today.textContent = h
        ? "Vandaag, " + U.nice(now) + ": open van " + h[0] + " tot " + h[1] + "."
        : "Vandaag, " + U.nice(now) + ": gesloten." + (nx ? " De volgende avond is " + U.nice(nx) + ", vanaf " + U.hoursOn(nx)[0] + "." : "");
    }
    var tb = $("[data-hours]");
    if (tb) {
      var order = [1, 2, 3, 4, 5, 6, 0], d0 = now.getDay();
      tb.innerHTML = "<tbody>" + order.map(function (d) {
        var hh = R.hours[d];
        return '<tr class="' + (hh ? "" : "closed") + (d === d0 ? " now" : "") + '"><td>' + U.cap(DAYS[d]) + "</td><td>" + (hh ? hh[0] + " tot " + hh[1] : "gesloten") + "</td></tr>";
      }).join("") + "</tbody>";
    }
  }

  /* ---------- nav ---------- */
  function nav() {
    var n = $("[data-nav]");
    function on() { n.classList.toggle("scrolled", window.scrollY > 40); }
    window.addEventListener("scroll", on, { passive: true }); on();
    var links = $$(".nav-links a");
    var map = {};
    links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (e) {
        if (e.isIntersecting && map[e.target.id]) {
          links.forEach(function (l) { l.classList.remove("on"); });
          map[e.target.id].classList.add("on");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
  }

  /* ---------- foto's: vier op de pagina, de rest in het venster ---------- */
  function gallery() {
    var g = $("[data-gallery]"); if (!g) return;
    var n = R.gallery.length;
    g.innerHTML = R.gallery.slice(0, 4).map(function (p, i) {
      return '<button type="button" data-i="' + i + '" aria-label="Foto vergroten: ' + U.esc(p[1]) + '"><img src="' + p[0] + '" alt="' + U.esc(p[1]) + '" loading="lazy"></button>';
    }).join("");
    var all = $("[data-allphotos]");
    all.textContent = "Alle " + n + " foto's";
    all.addEventListener("click", function () { lightbox(0, all); });
    g.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-i]");
      if (b) lightbox(+b.dataset.i, b);
    });
  }

  var lbIndex = 0, lbOpener = null;
  function lightbox(i, opener) {
    var lb = $("[data-lightbox]"), th = $("[data-lb-thumbs]");
    lbIndex = i; lbOpener = opener || null;
    if (!th.children.length) {
      th.innerHTML = R.gallery.map(function (p, k) { return '<button type="button" data-t="' + k + '" aria-label="' + U.esc(p[1]) + '"><img src="' + p[0] + '" alt=""></button>'; }).join("");
    }
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    show();
    $("[data-lb-x]").focus();
  }
  function show() {
    var n = R.gallery.length;
    lbIndex = (lbIndex + n) % n;
    var p = R.gallery[lbIndex], im = $("[data-lb-img]");
    im.style.animation = "none"; void im.offsetWidth; im.style.animation = "";
    im.src = p[0]; im.alt = p[1]; $("[data-lb-cap]").textContent = p[1] + ", " + (lbIndex + 1) + " van " + n;
    $$("[data-t]").forEach(function (b, k) {
      b.classList.toggle("on", k === lbIndex);
      if (k === lbIndex) { var t = b.parentNode; t.scrollTo({ left: b.offsetLeft - t.clientWidth / 2 + b.offsetWidth / 2, behavior: reduce ? "auto" : "smooth" }); }
    });
  }
  function closeLb() {
    var lb = $("[data-lightbox]"); if (lb.hidden) return;
    lb.hidden = true; document.body.style.overflow = "";
    if (lbOpener) lbOpener.focus();
  }
  function lbInit() {
    var lb = $("[data-lightbox]"), x0 = null;
    $("[data-lb-x]").addEventListener("click", closeLb);
    $$("[data-lb]").forEach(function (b) { b.addEventListener("click", function () { lbIndex += +b.dataset.lb; show(); }); });
    $("[data-lb-thumbs]").addEventListener("click", function (e) { var b = e.target.closest("[data-t]"); if (b) { lbIndex = +b.dataset.t; show(); } });
    lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });
    /* vegen op gsm */
    var fig = $("figure", lb);
    fig.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    fig.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var d = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(d) > 40) { lbIndex += d < 0 ? 1 : -1; show(); }
    }, { passive: true });
    document.addEventListener("keydown", function (e) {
      if (lb.hidden) return;
      if (e.key === "Escape") closeLb();
      if (e.key === "ArrowRight") { lbIndex++; show(); }
      if (e.key === "ArrowLeft") { lbIndex--; show(); }
    });
  }

  /* ---------- versturen (demo, Web3Forms of mail) ---------- */
  var modalOpener = null;
  function openModal(kicker, title, body, note) {
    var m = $("[data-modal]");
    modalOpener = document.activeElement;
    $("[data-modal-kicker]").textContent = kicker;
    $("[data-modal-title]").textContent = title;
    $("[data-modal-body]").textContent = body;
    $("[data-modal-body]").hidden = !body;
    $("[data-modal-note]").textContent = note || "";
    m.hidden = false;
    document.body.style.overflow = "hidden";
    $("[data-modal-x]").focus();
  }
  function closeModal() {
    var m = $("[data-modal]"); if (m.hidden) return;
    m.hidden = true; document.body.style.overflow = "";
    if (modalOpener && modalOpener.focus) modalOpener.focus();
  }
  function modalInit() {
    var m = $("[data-modal]");
    $("[data-modal-x]").addEventListener("click", closeModal);
    m.addEventListener("click", function (e) { if (e.target === m) closeModal(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeModal(); });
  }
  function send(subject, body, done) {
    var preview = "Aan: " + R.email + "\nOnderwerp: " + subject + "\n\n" + body;
    if (R.demo) {
      openModal("Demo, er is niets verstuurd", "Zo komt het binnen bij Rumi", preview,
        "Op de echte site komt dit meteen als mail binnen in de inbox van " + R.email + ". De klant hoeft niets te installeren.");
      if (done) done(true);
      return;
    }
    var mailto = function () { location.href = "mailto:" + R.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body); if (done) done(true); };
    if (!R.web3formsKey) return mailto();
    fetch("https://api.web3forms.com/submit", {
      method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ access_key: R.web3formsKey, subject: subject, from_name: "Website Rumi", message: body })
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (j && j.success) { openModal("Verstuurd", "Bedankt, je aanvraag is bij Rumi", "", "Rumi bevestigt zo snel mogelijk, meestal per telefoon. Dringend? Bel " + R.phone + "."); if (done) done(true); }
      else mailto();
    }).catch(mailto);
  }

  /* ---------- verschijnen bij scrollen ---------- */
  function reveal() {
    var els = $$(".reveal");
    if (reduce || !("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -10% 0px" });
    els.forEach(function (e) { io.observe(e); });
  }

  function demoBar() {
    var b = $(".demo-bar"); if (!b) return;
    try { if (sessionStorage.getItem("rumi-demo-x")) b.hidden = true; } catch (e) {}
    $("[data-demo-x]").addEventListener("click", function () {
      b.hidden = true;
      try { sessionStorage.setItem("rumi-demo-x", "1"); } catch (e) {}
    });
  }

  /* niet inzoomen met twee vingers (iOS negeert de viewport-regel) */
  ["gesturestart", "gesturechange"].forEach(function (n) { document.addEventListener(n, function (e) { e.preventDefault(); }, { passive: false }); });

  fill(); status(); setInterval(status, 60000);
  nav(); gallery(); lbInit(); modalInit(); demoBar();
  document.addEventListener("DOMContentLoaded", reveal);
  if (document.readyState !== "loading") reveal();
})();
