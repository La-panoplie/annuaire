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
    s += '<span class="os' + (on ? " on" : "") + '" title="' + OS[i][1] + (on ? " : disponible" : " : non disponible") + '">' + OS[i][1].substring(0, 3) + "</span>";
  }
  return s;
}

function card(t) {
  var badges = "";
  for (var i = 0; i < t.handicaps.length; i++) {
    var h = t.handicaps[i];
    badges += '<span class="badge hand">' + (HANDICAPS[h] || h) + "</span>";
  }
  var site = t.website ? ' <a href="' + t.website + '">Site officiel</a>' : "";
  var oss = t.openSource
    ? '<span class="badge oss">Open source</span>'
    : '<span class="badge proprietary">Propriétaire</span>';
  var notes = t.notes ? '<p class="notes">' + t.notes + "</p>" : "";
  return '<article class="card">'
    + "<h2>" + t.name + "</h2>"
    + '<p class="cat">' + (CATEGORIES[t.category] || t.category) + "</p>"
    + "<p>" + t.description + "</p>"
    + '<p class="badges">' + badges + "</p>"
    + '<p class="platforms">' + platformsHtml(t) + "</p>"
    + '<p class="meta">' + oss + '<span class="badge">' + t.price + "</span>" + site + "</p>"
    + notes
    + "</article>";
}

function render() {
  var q = el("q").value.trim().toLowerCase();
  var cat = el("category").value;
  var hand = el("handicap").value;
  var os = el("os").value;
  var oss = el("oss").value;
  var shown = tools.filter(function (t) {
    if (q && (t.name + " " + t.description).toLowerCase().indexOf(q) === -1) return false;
    if (cat && t.category !== cat) return false;
    if (hand && t.handicaps.indexOf(hand) === -1) return false;
    if (os && !t.platforms[os]) return false;
    if (oss === "libre" && !t.openSource) return false;
    if (oss === "propriétaire" && t.openSource) return false;
    return true;
  });
  var grid = el("grid");
  grid.innerHTML = shown.map(card).join("");
  el("count").textContent = shown.length + " outil" + (shown.length > 1 ? "s" : "") + " affiché" + (shown.length > 1 ? "s" : "") + " sur " + tools.length;
}

fetch("data/tools.json")
  .then(function (r) { return r.json(); })
  .then(function (d) {
    tools = d.tools;
    initSelect("category", CATEGORIES);
    initSelect("handicap", HANDICAPS);
    ["q", "category", "handicap", "os", "oss"].forEach(function (id) {
      el(id).addEventListener("input", render);
    });
    render();
  })
  .catch(function () {
    el("grid").innerHTML = "<p>Impossible de charger les fiches.</p>";
  });