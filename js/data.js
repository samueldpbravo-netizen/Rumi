/* Alle gegevens van de site staan hier. Pas dit bestand aan, de rest volgt vanzelf.
   Bron: rumirestaurant.be (home, menu, info, reserveer), december 2026. */
window.RUMI = {
  name: "Rumi",
  tagline: "Afghan soulfood",
  address: "Kortrijksepoortstraat 220",
  city: "9000 Gent",
  phone: "+32 471 64 47 32",
  phoneHref: "tel:+32471644732",
  email: "info@rumirestaurant.be",
  instagram: "https://www.instagram.com/rumi_gent/",
  facebook: "https://www.facebook.com/p/Rumi-Soulfood-Gent-61558868218966/",
  maps: "https://www.google.com/maps/search/?api=1&query=Rumi%20Kortrijksepoortstraat%20220%20Gent",
  appleMaps: "https://maps.apple.com/?q=Rumi&address=Kortrijksepoortstraat%20220%2C%209000%20Gent",
  osm: "https://www.openstreetmap.org/search?query=Kortrijksepoortstraat%20220%2C%209000%20Gent",

  /* Online reserveren voor tafels tot 4 personen. Zet op null als er geen online systeem meer is:
     dan loopt alles via het aanvraagformulier. */
  booking: "https://www.rumirestaurant.be/reservations",
  groupFrom: 5, /* vanaf zoveel personen: per telefoon of mail */

  /* Formulieren. demo: true toont wat er zou binnenkomen, zonder iets te versturen.
     Live: zet demo op false en vul een Web3Forms-sleutel in (gratis), anders opent het mailprogramma. */
  demo: true,
  web3formsKey: "",

  /* Openingsuren. 0 = zondag, 1 = maandag, ... null = gesloten. */
  hours: {
    0: ["18:00", "22:00"],
    1: null,
    2: null,
    3: ["18:00", "22:00"],
    4: ["18:00", "22:00"],
    5: ["18:00", "22:00"],
    6: ["18:00", "22:00"]
  },
  /* Uitzonderingen, bv. "2027-01-01": null (dicht) of ["17:00", "23:00"]. */
  special: {},
  lunch: "Lunch enkel voor groepen, op aanvraag.",
  slots: ["18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00"],

  quote: "Let love fill your plate and satisfy your heart.",

  /* De kaart, in drie talen. Prijzen in euro. */
  menu: [
    {
      id: "rijsttafels", photo: "img/rijst.jpg",
      alt: { nl: "Rijst met wortel, rozijnen en pistache", en: "Rice with carrot, raisins and pistachio", fr: "Riz aux carottes, raisins secs et pistaches" },
      title: { nl: "Rijsttafels", en: "Rice tables", fr: "Rijsttafels" },
      intro: {
        nl: "Stel je eigen rijsttafel samen uit onze sharing dishes. Met vlees of vegetarisch. Elk vegetarisch gerecht kan ook vegan.",
        en: "Build your own rice table from our sharing dishes. With meat or vegetarian. Every vegetarian dish can also be made vegan.",
        fr: "Composez votre rijsttafel parmi nos plats à partager. Avec viande ou végétarien. Chaque plat végétarien existe aussi en version vegan."
      },
      items: [
        { id: "watani", name: { nl: "Watani" }, dishes: 3, pp: true, price: 35,
          desc: { nl: "3 verschillende gerechten, met twee soorten rijst en salade", en: "3 different dishes, with two kinds of rice and salad", fr: "3 plats différents, avec deux sortes de riz et une salade" } },
        { id: "rumi", name: { nl: "Rumi" }, dishes: 6, pp: true, price: 45,
          desc: { nl: "6 verschillende gerechten, met twee soorten rijst en salade", en: "6 different dishes, with two kinds of rice and salad", fr: "6 plats différents, avec deux sortes de riz et une salade" } }
      ]
    },
    {
      id: "grills", photo: "img/grill.jpg",
      alt: { nl: "Kababs en kip van de grill met tomaat en paprika", en: "Grilled kababs and chicken with tomato and pepper", fr: "Kebabs et poulet grillés, tomate et poivron" },
      title: { nl: "Grills", en: "From the grill", fr: "Grillades" },
      items: [
        { name: { nl: "Shami Kabab" }, price: 29,
          desc: { nl: "Kababs van fijngemalen vlees met traditionele kruiden", en: "Kababs of finely minced meat with traditional spices", fr: "Kebabs de viande finement hachée aux épices traditionnelles" } },
        { name: { nl: "Kabab e Murgh" }, price: 29,
          desc: { nl: "Kipfilet gemarineerd in saffraan en yoghurt", en: "Chicken fillet marinated in saffron and yoghurt", fr: "Filet de poulet mariné au safran et au yaourt" } },
        { name: { nl: "Lamskoteletjes", en: "Lamb chops", fr: "Côtelettes d'agneau" }, price: 35,
          desc: { nl: "Gemarineerde lamskoteletjes", en: "Marinated lamb chops", fr: "Côtelettes d'agneau marinées" } }
      ]
    },
    {
      id: "chef", photo: "img/gerechten-2.jpg",
      alt: { nl: "Borden met gerechten, klaar om op te dienen", en: "Plates of food, ready to serve", fr: "Assiettes prêtes à servir" },
      title: { nl: "Van de chef", en: "Chef's specials", fr: "Spécialités du chef" },
      items: [
        { name: { nl: "Mahicha" }, price: 39, limited: true,
          desc: { nl: "Langzaam gegaarde lamsschenkel, de specialiteit van onze chef", en: "Slow-cooked lamb shank, our chef's speciality", fr: "Souris d'agneau cuite lentement, la spécialité de notre chef" } },
        { name: { nl: "Rumi Kabab" }, price: 35,
          desc: { nl: "Mix van Shami, Kabab e Murgh en koteletjes", en: "A mix of Shami, Kabab e Murgh and lamb chops", fr: "Assortiment de Shami, Kabab e Murgh et côtelettes" } }
      ]
    },
    {
      id: "dessert", photo: "img/sheer-yakh.jpg",
      alt: { nl: "Sheer Yakh met pistache en rood fruit", en: "Sheer Yakh with pistachio and red berries", fr: "Sheer Yakh aux pistaches et fruits rouges" },
      title: { nl: "Dessert", en: "Dessert", fr: "Desserts" },
      items: [
        { name: { nl: "Sheer Yakh" }, price: 10,
          desc: { nl: "Traditioneel Afghaans ijs met kardemom en pistachenootjes", en: "Traditional Afghan ice cream with cardamom and pistachios", fr: "Glace afghane traditionnelle à la cardamome et aux pistaches" } },
        { name: { nl: "Cheesecake" }, price: 12,
          desc: { nl: "Luchtige kaastaart met rood fruit", en: "Light cheesecake with red berries", fr: "Cheesecake léger aux fruits rouges" } },
        { name: { nl: "Chocolademoelleux", en: "Chocolate moelleux", fr: "Moelleux au chocolat" }, price: 14,
          desc: { nl: "Chocoladecakeje met zachte kern en een bolletje traditioneel ijs", en: "Chocolate cake with a soft centre and a scoop of traditional ice cream", fr: "Petit gâteau au chocolat à cœur fondant, avec une boule de glace traditionnelle" } }
      ]
    }
  ],

  /* Seizoensmenu om af te halen. Zet op null om de sectie te verbergen. */
  takeaway: {
    kicker: "Kerstmenu om af te halen",
    title: "Kerst met Rumi, maar dan thuis",
    lead: "Kies 5 gerechtjes. Je krijgt er saffraanrijst, traditionele gekarameliseerde rijst en salade bij. De porties passen bij het aantal personen.",
    price: 40,
    pick: 5,
    dishes: [
      ["Dumplings met gehakt", false],
      ["Gegrilde aubergines", true],
      ["Sambosa", true],
      ["Pittige gehaktballetjes", false],
      ["Kipstoofpotje", false],
      ["Lamsstoofpotje", false],
      ["Okra in tomatensaus", true],
      ["Zoete pompoen", true],
      ["Gemarineerde kipfilet", false],
      ["Lamskoteletjes", false]
    ],
    extra: { name: "Traditionele rijstpap met saffraan", price: 5 },
    orderUntil: "2026-12-19", /* laatste besteldag ("bestellen vóór 20 december") */
    pickup: ["2026-12-24", "2026-12-25"]
  },

  gallery: [
    ["img/terras-nacht.jpg", "Buiten, 's avonds"],
    ["img/tuin-1.jpg", "De tuin"],
    ["img/gerechten-2.jpg", "Uit de keuken"],
    ["img/binnen-1.jpg", "Binnen"],
    ["img/gerechten-1.jpg", "Uit de keuken"],
    ["img/tuin-2.jpg", "De tuin, met bloemen"]
  ]
};
