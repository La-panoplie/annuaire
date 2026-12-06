var CATEGORIES = {
  lecture: "Lecture et synthèse vocale",
  ecriture: "Écriture et correction",
  dictee: "Dictée vocale et transcription",
  polices: "Polices adaptées",
  vision: "Déficience visuelle",
  audition: "Déficience auditive",
  caa: "Communication (CAA) et TSA",
  moteur: "Handicap moteur",
  maths: "Mathématiques et dyscalculie",
  organisation: "Organisation et attention",
  "adaptation-scolaire": "Adaptation scolaire",
  polyhandicap: "Polyhandicap"
};
var HANDICAPS = {
  dyslexie: "Dyslexie",
  dysorthographie: "Dysorthographie",
  dyspraxie: "Dyspraxie",
  dyscalculie: "Dyscalculie",
  dysphasie: "Dysphasie",
  tdah: "TDAH",
  tsa: "TSA",
  cecite: "Cécité",
  malvoyance: "Malvoyance",
  surdite: "Surdité",
  "handicap-moteur": "Handicap moteur",
  polyhandicap: "Polyhandicap"
};
var USECASES = {
  "lecture-vocale": "Lire un texte à voix haute",
  "lecture-epub": "Lire des livres numériques",
  "adaptation-texte": "Adapter visuellement un texte",
  "simplification-texte": "Simplifier un texte complexe",
  "correction": "Corriger l'orthographe et la grammaire",
  "prediction-de-mots": "Prédire les mots pendant la frappe",
  "dictee-vocale": "Dicter du texte",
  "transcription": "Transcrire de l'audio en texte",
  "sous-titrage-live": "Sous-titrer en direct",
  "appels-sous-titres": "Téléphoner avec sous-titres",
  "police-lisible": "Police adaptée à la lecture",
  "lecteur-ecran": "Lire l'écran (cécité)",
  "agrandissement-ecran": "Agrandir l'écran",
  "braille": "Sortie braille",
  "vision-ia": "Décrire l'environnement par caméra",
  "navigation-audio": "Se déplacer avec l'audio",
  "caa-pictogrammes": "Communiquer avec des pictogrammes",
  "caa-texte": "Communiquer en tapant du texte",
  "planches-pictos": "Créer des supports en pictogrammes",
  "routines-visuelles": "Emplois du temps et routines visuelles",
  "saisie-alternative": "Saisir sans clavier standard",
  "commande-oculaire": "Piloter au regard",
  "souris-tete": "Contrôler le pointeur avec la tête",
  "controle-environnement": "Contrôler son environnement",
  "cause-a-effet": "Relation cause à effet",
  "calculatrice": "Calculer",
  "entrainement-nombres": "Entraîner le sens des nombres",
  "visualisation-maths": "Visualiser les maths",
  "ecriture-maths": "Écrire les maths au clavier",
  "gestion-taches": "Gérer tâches et rappels",
  "suivi-habitudes": "Suivre des habitudes",
  "concentration": "Soutenir la concentration",
  "cartes-mentales": "Organiser les idées en cartes",
  "notes-audio": "Structurer des notes audio",
  "notes-manuscrites": "Prendre des notes manuscrites",
  "exercices-adaptes": "Exercices scolaires adaptés",
  "agenda-scolaire": "Organisation scolaire"
};
var OS = [
  ["windows", "Windows"],
  ["macos", "macOS"],
  ["linux", "Linux"],
  ["ios", "iOS"],
  ["android", "Android"]
];
var tools = [];

function el(id) { return document.getElementById(id); }

function initSelect(id, map) {
  var sel = el(id);
  var keys = Object.keys(map);
  for (var i = 0; i < keys.length; i++) {
    var o = document.createElement("option");
    o.value = keys[i];
    o.textContent = map[keys[i]];
    sel.appendChild(o);
  }
}

function platformsHtml(t) {
  var s = "";
  for (var i = 0; i < OS.length; i++) {
    var on = t.platforms[OS[i][0]];
    s += '<li class="os' + (on ? " on" : "") + '">'
      + '<span aria-hidden="true">' + OS[i][1].substring(0, 3) + "</span>"
      + '<span class="sr-only">' + OS[i][1] + (on ? ", disponible" : ", non disponible") + "</span>"
      + "</li>";
  }
  return s;
}

function card(t) {
  var badges = "";
  for (var i = 0; i < t.handicaps.length; i++) {
    var h = t.handicaps[i];
    badges += '<li class="badge hand">' + (HANDICAPS[h] || h) + "</li>";
  }
  var needs = "";
  for (var i = 0; i < t.usecases.length; i++) {
    var u = t.usecases[i];
    needs += '<li class="badge uc">' + (USECASES[u] || u) + "</li>";
  }
  var site = t.website ? ' <a href="' + t.website + '" target="_blank" rel="noopener noreferrer">Site officiel</a>' : "";
  var oss = t.openSource
    ? '<span class="badge oss">Open source</span>'
    : '<span class="badge proprietary">Propriétaire</span>';
  var notes = t.notes ? '<p class="notes">' + t.notes + "</p>" : "";
  return '<article class="card">'
    + "<h2>" + t.name + "</h2>"
    + '<p class="cat">' + (CATEGORIES[t.category] || t.category) + "</p>"
    + "<p>" + t.description + "</p>"
    + '<ul class="badges">' + badges + "</ul>"
    + '<ul class="badges needs" aria-label="Besoins couverts">' + needs + "</ul>"
    + '<ul class="platforms" aria-label="Plateformes disponibles">' + platformsHtml(t) + "</ul>"
    + '<p class="meta">' + oss + '<span class="badge">' + t.price + "</span>" + site + "</p>"
    + notes
    + "</article>";
}

function priceCategory(p) {
  p = (p || "").toLowerCase();
  if (p.indexOf("gratuit") === 0) return "gratuit";
  if (p.indexOf("freemium") === 0) return "freemium";
  if (p.indexOf("payant") === 0) return "payant";
  return "";
}

function render() {
  var q = el("q").value.trim().toLowerCase();
  var cat = el("category").value;
  var hand = el("handicap").value;
  var besoin = el("besoin").value;
  var os = el("os").value;
  var oss = el("oss").value;
  var prix = el("prix").value;
  var shown = tools.filter(function (t) {
    if (q && (t.name + " " + t.description).toLowerCase().indexOf(q) === -1) return false;
    if (cat && t.category !== cat) return false;
    if (hand && t.handicaps.indexOf(hand) === -1) return false;
    if (besoin && t.usecases.indexOf(besoin) === -1) return false;
    if (os && !t.platforms[os]) return false;
    if (oss === "libre" && !t.openSource) return false;
    if (oss === "propriétaire" && t.openSource) return false;
    if (prix && priceCategory(t.price) !== prix) return false;
    return true;
  });
  var grid = el("grid");
  grid.innerHTML = shown.map(card).join("");
  grid.setAttribute("aria-busy", "false");
  el("count").textContent = shown.length + " outil" + (shown.length > 1 ? "s" : "") + " affiché" + (shown.length > 1 ? "s" : "") + " sur " + tools.length;
}

function initFiltersMenu() {
  var toggle = el("filters-toggle");
  var panel = el("filters-panel");
  function setOpen(open) {
    panel.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  }
  toggle.addEventListener("click", function () {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();
    }
  });
}

fetch("data/tools.json")
  .then(function (r) { return r.json(); })
  .then(function (d) {
    tools = d.tools;
    initSelect("category", CATEGORIES);
    initSelect("handicap", HANDICAPS);
    initSelect("besoin", USECASES);
    initFiltersMenu();
    ["q", "category", "handicap", "besoin", "os", "oss", "prix"].forEach(function (id) {
      el(id).addEventListener("input", render);
    });
    render();
  })
  .catch(function () {
    el("grid").innerHTML = "<p>Impossible de charger les fiches.</p>";
    el("grid").setAttribute("aria-busy", "false");
  });
