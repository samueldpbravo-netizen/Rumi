(function () {
  "use strict";
  var R = window.RUMI, U = window.RUMI_U, $ = U.$, $$ = U.$$;
  var T = {
    nl: { eyebrow: "Diner, woensdag tot zondag", title: "De kaart", pp: "p.p.", limited: "Elke dag beperkt", dishes: "gerechten", rice: "2 soorten rijst en salade",
      note: "<b>Allergie?</b> Vraag in het restaurant welke allergenen in een gerecht zitten.<br>Lunch enkel voor groepen, op aanvraag." },
    en: { eyebrow: "Dinner, Wednesday to Sunday", title: "The menu", pp: "p.p.", limited: "Limited every day", dishes: "dishes", rice: "2 kinds of rice and salad",
      note: "<b>Allergies?</b> Ask in the restaurant which allergens a dish contains.<br>Lunch for groups only, on request." },
    fr: { eyebrow: "Dîner, du mercredi au dimanche", title: "La carte", pp: "p.p.", limited: "Quantité limitée chaque jour", dishes: "plats", rice: "2 sortes de riz et une salade",
      note: "<b>Allergies ?</b> Demandez au restaurant quels allergènes contient un plat.<br>Déjeuner uniquement pour les groupes, sur demande." }
  };
  var lang = "nl";
  try { lang = localStorage.getItem("rumi-lang") || ""; } catch (e) { lang = ""; }
  if (!T[lang]) lang = "nl";

  function tr(o) { return o[lang] || o.nl; }
  function price(n) { return "€" + n; }

  
  function render() {
    var t = T[lang], box = $("[data-menu]"), sec = $("#kaart");
    sec.setAttribute("lang", lang);
    $("[data-k=eyebrow]").textContent = t.eyebrow;
    $("[data-k=title]").textContent = t.title;
    $$("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.lang === lang ? "true" : "false"); });
    box.innerHTML = R.menu.map(function (c) {
      var h = '<div class="cat fade" data-cat="' + c.id + '"><h3>' + U.esc(tr(c.title)) + "</h3>";
      if (c.intro) h += '<p class="cat-intro">' + U.esc(tr(c.intro)) + "</p>";
      h += '<ul class="items">' + c.items.map(function (it) {
        return '<li class="item"><div class="item-top"><h4>' + U.esc(tr(it.name)) + "</h4>" +
          (it.limited ? '<span class="tag">' + t.limited + "</span>" : "") +
          '<span class="dots" aria-hidden="true"></span><span class="price">' + price(it.price) + (it.pp ? "<small>" + t.pp + "</small>" : "") + "</span></div>" +
          "<p>" + U.esc(tr(it.desc)) + "</p>" +
          "</li>";
      }).join("") + "</ul>";
      return h + "</div>";
    }).join("") + '<p class="kaart-note">' + t.note + "</p>";
  }

  $$("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () {
      lang = b.dataset.lang;
      try { localStorage.setItem("rumi-lang", lang); } catch (e) {}
      render();
    });
  });
  render();
})();
