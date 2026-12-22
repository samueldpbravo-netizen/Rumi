/*
  Laadscherm. De gouden handtekening wordt geschreven terwijl de site laadt en glijdt daarna naar haar plaats in de hero.
  Alleen bij het openen van de startpagina, nooit bij "minder beweging". Het scriptje in de <head> zet de klasse "laadt"
  en haalt ze na 6,5 seconden hoe dan ook weg.
*/
(function () {
  "use strict";
  var DUUR = 1700, WEG = 1150;
  var d = document.documentElement, box = document.querySelector("[data-laad]");
  if (!d.classList.contains("laadt") || !box) return;
  function $(s) { return box.querySelector(s); }
  function deel(v, a, b) { return Math.max(0, Math.min(1, (v - a) / (b - a))); }

  /* wat er echt geladen moet zijn: letters, de beelden bovenaan en de rest van de pagina */
  var taken = [], t0 = 0, vorig = 0, vol = 0;
  function taak(p) { var n = taken.push(0) - 1, ok = function () { taken[n] = 1; }; p.then(ok, ok); }
  if (document.fonts && document.fonts.ready) taak(document.fonts.ready);
  taak(new Promise(function (ok) { if (document.readyState === "complete") ok(); else window.addEventListener("load", ok); }));

  var pen = ["stok", "lus", "rest", "punt"].map(function (n) { return $("[data-pen=" + n + "]"); });
  function zacht(v) { return v * v * (3 - 2 * v); }
  function teken(v) {
    [[0, .26], [.22, .66], [.62, .96], [.95, 1]].forEach(function (t, i) { var k = zacht(deel(v, t[0], t[1])); pen[i].style.strokeDashoffset = 1 - k; pen[i].style.opacity = k ? 1 : 0; });
    if (v === 1) $("[data-pen=alles]").style.opacity = 1;
  }
  function open() {
    /* van het midden naar de plaats van het logo */
    var doel = document.querySelector("#rumi-goud"), hier = $("svg use"), a = hier.getBoundingClientRect(), b = doel.getBoundingClientRect(), svg = $("svg"), o = svg.getBoundingClientRect(), k = b.width / a.width;
    svg.style.transformOrigin = (a.left - o.left) + "px " + (a.top - o.top) + "px";
    svg.style.transform = "translate(" + (b.left - a.left) + "px," + (b.top - a.top) + "px) scale(" + k + ")";
    setTimeout(function () { d.classList.add("goud"); svg.style.visibility = "hidden"; }, 960);
  }

  function beeld(nu) {
    if (!d.classList.contains("laadt")) return;
    if (!t0) t0 = vorig = nu;
    var echt = taken.reduce(function (a, b) { return a + b; }, 0) / taken.length, tijd = Math.min(1, (nu - t0) / DUUR);
    var doel = echt >= 1 ? tijd : Math.min(tijd, .2 + .6 * echt);
    vol = Math.max(vol, Math.min(doel, vol + (nu - vorig) / DUUR * 1.8)); vorig = nu;
    teken(vol, (nu - t0) / 1000);
    if (vol < 1) return requestAnimationFrame(beeld);
    d.classList.add("opent"); d.classList.remove("laadt");
    document.dispatchEvent(new Event("site-open"));
    open();
    setTimeout(function () { d.classList.remove("opent"); box.remove(); }, WEG);
  }
  requestAnimationFrame(beeld);
})();
