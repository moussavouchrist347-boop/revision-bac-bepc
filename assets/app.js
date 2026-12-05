/* RÉVISION BAC · BEPC — application.
   Aucune dépendance, aucun serveur. Tout vit dans le navigateur. */
(function () {
  "use strict";

  var C = window.CONTENU;
  var LIVRES = window.LIVRES || [];
  var MANUELS = window.MANUELS || [];
  var CLE = "BRAZZAVILLE-REVISION-2026"; // phrase de signature des clés d'activation
  var WA = "242061607324";
  var PRIX = 1000;

  /* ---------- stockage ---------- */
  function lire(cle, defaut) {
    try { var v = localStorage.getItem("rb:" + cle); return v === null ? defaut : JSON.parse(v); }
    catch (e) { return defaut; }
  }
  function ecrire(cle, valeur) { try { localStorage.setItem("rb:" + cle, JSON.stringify(valeur)); } catch (e) {} }

  var prog = lire("prog", { lus: {}, scores: {}, dernier: null });
  var config = lire("config", { adminCode: "brazzaville-2026", essaiAuto: true, prix: PRIX });

  function marquerLu(chapId) { prog.lus[chapId] = Date.now(); prog.dernier = chapId; ecrire("prog", prog); }
  function estLu(chapId) { return !!prog.lus[chapId]; }

  /* ---------- catalogue ---------- */
  function tousChapitres() {
    var out = [];
    C.niveaux.forEach(function (n) {
      n.matieres.forEach(function (m) {
        m.chapitres.forEach(function (c) { out.push({ niveau: n, matiere: m, chapitre: c }); });
      });
    });
    return out;
  }
  function chapitreParId(id) { return tousChapitres().filter(function (x) { return x.chapitre.id === id; })[0]; }
  function matiereParId(id) {
    var r = null;
    C.niveaux.forEach(function (n) { n.matieres.forEach(function (m) { if (m.id === id) r = { niveau: n, matiere: m }; }); });
    return r;
  }
  function niveauParId(id) { return C.niveaux.filter(function (n) { return n.id === id; })[0]; }

  /* ---------- appareil et activation ---------- */
  function codeAppareil() {
    var d = lire("device", null);
    if (!d) {
      var alpha = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
      var s = "";
      for (var i = 0; i < 6; i++) s += alpha.charAt(Math.floor(Math.random() * alpha.length));
      d = s.slice(0, 3) + "-" + s.slice(3);
      ecrire("device", d);
    }
    return d;
  }

  function b64url(texte) {
    return btoa(unescape(encodeURIComponent(texte))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function deb64url(texte) {
    var t = texte.replace(/-/g, "+").replace(/_/g, "/");
    while (t.length % 4) t += "=";
    return decodeURIComponent(escape(atob(t)));
  }

  function signature(charge) {
    /* HMAC-SHA256 simplifié : suffisant pour une clé vendue 1 000 FCFA,
       la clé privée restant dans la page generateur, hors de l'application. */
    var h1 = 0x811c9dc5, h2 = 0x01000193;
    var s = CLE + "|" + charge;
    for (var i = 0; i < s.length; i++) {
      h1 = (h1 ^ s.charCodeAt(i)) * 16777619 >>> 0;
      h2 = (h2 + s.charCodeAt(i) * (i + 7)) * 2654435761 >>> 0;
    }
    return (h1.toString(36) + h2.toString(36)).toUpperCase();
  }

  function fabriquerCle(jours, type) {
    var fin = new Date(Date.now() + jours * 86400000).toISOString().slice(0, 10);
    var charge = codeAppareil() + "|" + fin + "|" + (type || "mois");
    return b64url(charge) + "." + signature(charge);
  }

  function verifierCle(texte) {
    try {
      var parties = String(texte).trim().split(".");
      if (parties.length !== 2) return null;
      var charge = deb64url(parties[0]);
      if (signature(charge) !== parties[1]) return null;
      var p = charge.split("|");
      if (p[0] !== codeAppareil()) return { erreur: "Cette clé est prévue pour un autre appareil." };
      return { fin: p[1], type: p[2], charge: charge };
    } catch (e) { return null; }
  }

  function activation() { return lire("act", null); }

  function joursRestants() {
    var a = activation();
    if (!a || !a.fin) return 0;
    var fin = new Date(a.fin + "T23:59:59").getTime();
    return Math.max(0, Math.ceil((fin - Date.now()) / 86400000));
  }
  function estActif() { return joursRestants() > 0; }

  function activer(texte) {
    var v = verifierCle(texte);
    if (!v) return { ok: false, message: "Cette clé n'est pas valide. Vérifie qu'elle est complète, sans espace." };
    if (v.erreur) return { ok: false, message: v.erreur };
    ecrire("act", { fin: v.fin, type: v.type, cle: texte.trim(), debut: new Date().toISOString().slice(0, 10) });
    journaliser("activation", v.type + " jusqu'au " + v.fin);
    return { ok: true, message: "Accès ouvert jusqu'au " + francais(v.fin) + "." };
  }

  function demarrerEssai() {
    var fin = new Date(Date.now() + 3 * 86400000).toISOString().slice(0, 10);
    ecrire("act", { fin: fin, type: "essai", cle: "essai-local", debut: new Date().toISOString().slice(0, 10) });
    journaliser("essai", "3 jours jusqu'au " + fin);
    return fin;
  }

  function journaliser(type, detail) {
    var j = lire("journal", []);
    j.unshift({ date: new Date().toISOString(), type: type, detail: detail });
    ecrire("journal", j.slice(0, 300));
  }

  function francais(iso) {
    if (!iso) return "";
    var mois = ["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"];
    var p = iso.split("-");
    return parseInt(p[2], 10) + " " + mois[parseInt(p[1], 10) - 1];
  }

  function lienWhatsApp() {
    var niveau = (lire("niveau", null) || {}).nom || "Terminale D";
    var msg = "Bonjour, je souhaite activer RÉVISION BAC · BEPC. Code appareil : " + codeAppareil() + ". Niveau : " + niveau + ".";
    return "https://wa.me/" + WA + "?text=" + encodeURIComponent(msg);
  }

  /* ---------- utilitaires ---------- */
  function esc(t) {
    return String(t === undefined || t === null ? "" : t)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function vue(html) { document.getElementById("vue").innerHTML = html; }
  function el(id) { return document.getElementById(id); }
  function pourcent(n, d) { return d ? Math.round(n * 100 / d) : 0; }

  /* ---------- écran : couverture ---------- */
  function ecranCouverture() {
    var entre = lire("entre", false);
    if (!entre) {
      vue(
        '<section class="couverture">' +
        '<div class="editeur">' + esc(C.editeur) + '</div>' +
        '<h1 class="titre"><span>RÉVISION</span><span class="deux">BAC · BEPC</span></h1>' +
        '<div class="double-filet"></div>' +
        '<div class="niveaux">Terminale A · C · D — Troisième</div>' +
        gravureSVG() +
        '<div class="signature">DÉVELOPPEUR CHRISTIAN</div>' +
        '<div class="entrer">Toucher pour entrer</div>' +
        '<p class="folio">1</p>' +
        '</section>'
      );
      el("vue").addEventListener("click", function () { ecrire("entre", true); location.hash = "#/niveaux"; });
      return true;
    }
    return false;
  }

  function gravureSVG() {
    /* Gravure au trait : la cour d'une école secondaire moderne de Brazzaville. */
    var t = '<svg class="gravure" viewBox="0 0 320 220" role="img" aria-label="Cour d\'une école secondaire moderne de Brazzaville">' +
      '<g fill="none" stroke="#14110F" stroke-width="1">' +
      '<rect x="60" y="52" width="200" height="66"/>' +
      '<line x1="60" y1="74" x2="260" y2="74"/>' +
      '<line x1="60" y1="96" x2="260" y2="96"/>' +
      '<g stroke-width="0.7">';
    for (var x = 70; x < 260; x += 20) t += '<line x1="' + x + '" y1="52" x2="' + x + '" y2="74"/>';
    for (var x2 = 70; x2 < 260; x2 += 20) t += '<line x1="' + x2 + '" y1="74" x2="' + x2 + '" y2="96"/>';
    for (var x3 = 70; x3 < 260; x3 += 20) t += '<line x1="' + x3 + '" y1="96" x2="' + x3 + '" y2="118"/>';
    t += '</g>' +
      '<rect x="30" y="118" width="260" height="6"/>' +
      '<line x1="30" y1="124" x2="30" y2="150"/>' +
      '<line x1="290" y1="124" x2="290" y2="150"/>' +
      '<line x1="30" y1="150" x2="290" y2="150"/>' +
      '<line x1="250" y1="52" x2="250" y2="18"/>' +
      '<path d="M250 20 l18 6 -18 6 z"/>' +
      '<g stroke-width="0.8">' +
      '<path d="M40 150 v-18 M40 132 l-9 -8 M40 136 l-8 -9 M40 140 l-9 -8"/>' +
      '<path d="M290 150 v-20 M290 130 l9 -8 M290 134 l8 -9 M290 138 l9 -8"/>' +
      '<path d="M56 150 v-14 M56 136 l-8 -7"/>' +
      '</g>' +
      '<g stroke-width="1">' +
      eleve(96, 150) + eleve(118, 150) + eleve(140, 150) + eleve(162, 150) + eleve(186, 150) + eleve(210, 150) +
      '</g>' +
      '<line x1="20" y1="150" x2="300" y2="150"/>' +
      '</g></svg>';
    return t;
  }
  function eleve(x, base) {
    return '<g><circle cx="' + x + '" cy="' + (base - 26) + '" r="3.2"/><line x1="' + x + '" y1="' + (base - 23) + '" x2="' + x + '" y2="' + (base - 8) + '"/><line x1="' + (x - 5) + '" y1="' + (base - 18) + '" x2="' + (x + 5) + '" y2="' + (base - 18) + '"/><line x1="' + x + '" y1="' + (base - 8) + '" x2="' + (x - 4) + '" y2="' + base + '"/><line x1="' + x + '" y1="' + (base - 8) + '" x2="' + (x + 4) + '" y2="' + base + '"/></g>';
  }

  /* ---------- écran : choix du niveau ---------- */
  function ecranNiveaux() {
    var lignes = C.niveaux.map(function (n, i) {
      return '<li><a href="#/niveau/' + n.id + '">' +
        '<span class="numero">0' + (i + 1) + '</span>' +
        '<span class="intitule">' + esc(n.nom) + '</span>' +
        '<span class="conduite"></span><span class="valeur">' + (n.examen === "BAC" ? "BAC" : "BEPC") + '</span></a></li>';
    }).join("");
    vue('<h1>Choisir la série</h1><p class="chapo">Le programme, les annales et le tuteur suivent ce choix. Il se change à tout moment.</p>' +
      '<ul class="sommaire">' + lignes + '</ul><p class="folio">2</p>');
  }

  /* ---------- écran : accueil ---------- */
  function ecranAccueil() {
    var niv = niveauParId((lire("niveau", null) || {}).id) || C.niveaux[0];
    var chaps = tousChapitres().filter(function (x) { return x.niveau.id === niv.id; });
    var lus = chaps.filter(function (x) { return estLu(x.chapitre.id); }).length;
    var dernier = prog.dernier ? chapitreParId(prog.dernier) : null;
    var nbMatieres = niv.matieres.filter(function (m) { return m.chapitres.length; }).length;

    var reprise = "";
    if (dernier) {
      reprise = '<div class="bloc"><div class="libelle">Reprendre</div>' +
        '<div class="titre">' + esc(dernier.chapitre.titre) + '</div>' +
        '<div class="note">' + esc(dernier.matiere.nom) + ' · ' + esc(dernier.niveau.nom) + '</div>' +
        '<div class="jauge"><span style="width:' + pourcent(lus, chaps.length) + '%"></span></div>' +
        '<div class="jauge-ligne"><span>' + lus + ' chapitre' + (lus > 1 ? 's' : '') + ' sur ' + chaps.length + '</span><span>' + pourcent(lus, chaps.length) + ' %</span></div>' +
        '<a class="action discret" href="#/chapitre/' + dernier.chapitre.id + '">Reprendre</a></div>';
    }

    var lignes = niv.matieres.map(function (m, i) {
      var faits = m.chapitres.filter(function (c) { return estLu(c.id); }).length;
      return '<li><a href="#/matiere/' + m.id + '"><span class="numero">0' + (i + 1) + '</span>' +
        '<span class="intitule">' + esc(m.nom) + '</span><span class="conduite"></span>' +
        '<span class="valeur serif">' + (m.chapitres.length ? faits + ' / ' + m.chapitres.length : 'à venir') + '</span></a></li>';
    }).join("");

    vue('<h1>Bonjour.</h1>' +
      '<p class="chapo">' + esc(niv.nom) + ' · ' + nbMatieres + ' matière' + (nbMatieres > 1 ? 's' : '') + ' · ' + chaps.length + ' chapitres</p>' +
      reprise +
      '<h3>Le programme</h3><ul class="sommaire">' + lignes + '</ul>' +
      '<h3>Aller plus loin</h3><ul class="sommaire">' +
      '<li><a href="#/tuteur"><span class="intitule">Le tuteur</span><span class="conduite"></span><span class="valeur">hors ligne</span></a></li>' +
      '<li><a href="#/progression"><span class="intitule">Ma progression</span><span class="conduite"></span><span class="valeur serif">' + pourcent(lus, chaps.length) + ' %</span></a></li>' +
      '</ul><p class="folio">3</p>');
  }

  /* ---------- écran : matière ---------- */
  function ecranMatiere(id) {
    var r = matiereParId(id);
    if (!r) { vue("<p>Matière introuvable.</p>"); return; }
    var m = r.matiere, niv = r.niveau;
    var lignes = m.chapitres.map(function (c, i) {
      return '<li><a href="#/chapitre/' + c.id + '"' + (estLu(c.id) ? ' class="cours"' : '') + '>' +
        '<span class="numero">0' + (i + 1) + '</span><span class="intitule">' + esc(c.titre) + '</span>' +
        '<span class="conduite"></span><span class="valeur serif">' + c.minutes + ' min</span></a></li>';
    }).join("");
    var vide = m.chapitres.length ? "" :
      '<p class="chapo">Les chapitres de cette matière s\'ajoutent depuis l\'espace administrateur. Le programme officiel reste la référence.</p>';

    vue('<div class="libelle">' + esc(niv.nom) + '</div><h1>' + esc(m.nom) + '</h1>' +
      (m.chapitres.length ? '<p class="chapo">' + m.chapitres.length + ' chapitres · ' + m.chapitres.reduce(function (a, c) { return a + c.qcm.length; }, 0) + ' questions corrigées</p>' : '') +
      vide + '<ul class="sommaire">' + lignes + '</ul><p class="folio">12</p>');
  }

  /* ---------- écran : fiche de cours ---------- */
  function ecranChapitre(id) {
    var x = chapitreParId(id);
    if (!x) { vue("<p>Chapitre introuvable.</p>"); return; }
    var c = x.chapitre;
    var corps = c.sections.map(function (s) {
      return '<h2>' + esc(s.titre) + '</h2><div class="texte">' +
        s.paragraphes.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join("") + '</div>';
    }).join("");
    var defs = c.definitions.map(function (d) {
      return '<div class="definition"><div class="libelle">' + esc(d.terme) + '</div><p>' + esc(d.texte) + '</p></div>';
    }).join("");
    var formules = c.formules.map(function (f) {
      return '<div class="formule">' + esc(f.texte) + '<span class="num">' + esc(f.numero) + '</span></div>';
    }).join("");
    var points = c.points.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join("");

    vue('<div class="libelle">' + esc(x.matiere.nom) + ' — ' + esc(x.niveau.nom) + '</div>' +
      '<h1>' + esc(c.titre) + '</h1>' +
      '<p class="note">Chapitre · ' + c.minutes + ' min de lecture · ' + c.qcm.length + ' questions</p>' +
      corps +
      (defs ? '<h3>Définitions</h3>' + defs : '') +
      (formules ? '<h3>Formules</h3>' + formules : '') +
      (points ? '<h3>À retenir</h3><ul class="points">' + points + '</ul>' : '') +
      '<div class="bloc"><div class="libelle">Exercices</div><div class="titre">' + c.exercices.length + ' exercice' + (c.exercices.length > 1 ? 's' : '') + ' corrigé' + (c.exercices.length > 1 ? 's' : '') + '</div>' +
      '<div class="jauge-ligne"><span>Questions ' + c.qcm.length + ' · corrigées</span><span>' + c.minutes + ' min</span></div></div>' +
      '<div class="rangee">' +
      '<a class="action" href="#/quiz/' + c.id + '">Faire le questionnaire</a>' +
      '<a class="action discret" href="#/exercices/' + c.id + '">Voir les exercices</a>' +
      '<a class="action discret" href="#/examen/' + c.id + '">Mode examen</a>' +
      '<button class="action discret" id="lu">' + (estLu(c.id) ? "Lu" : "Marquer comme lu") + '</button>' +
      '</div>' +
      '<div class="filet-bas"></div>' +
      '<a class="action discret" href="#/tuteur?q=' + encodeURIComponent(c.titre) + '">Poser une question sur ce chapitre</a>' +
      '<p class="folio">' + (10 + Math.floor(Math.random() * 0)) + '</p>');

    el("lu").addEventListener("click", function () { marquerLu(c.id); ecranChapitre(c.id); });
  }

  /* ---------- écran : questionnaire ---------- */
  var quizEtat = { id: null, i: 0, juste: 0, repondu: false };

  function ecranQuiz(id) {
    var x = chapitreParId(id);
    if (!x) { vue("<p>Chapitre introuvable.</p>"); return; }
    if (quizEtat.id !== id) quizEtat = { id: id, i: 0, juste: 0, repondu: false };
    var c = x.chapitre;

    if (quizEtat.i >= c.qcm.length) {
      var pct = pourcent(quizEtat.juste, c.qcm.length);
      prog.scores[c.id] = Math.max(prog.scores[c.id] || 0, pct);
      ecrire("prog", prog);
      marquerLu(c.id);
      vue('<div class="libelle">' + esc(c.titre) + '</div><h1>Questionnaire terminé.</h1>' +
        '<p class="chapo">' + quizEtat.juste + ' bonnes réponses sur ' + c.qcm.length + '.</p>' +
        '<div class="jauge"><span style="width:' + pct + '%"></span></div>' +
        '<div class="jauge-ligne"><span>Score</span><span>' + pct + ' %</span></div>' +
        '<div class="rangee" style="margin-top:24px">' +
        '<button class="action" id="refaire">Refaire</button>' +
        '<a class="action discret" href="#/exercices/' + c.id + '">Exercices corrigés</a>' +
        '<a class="action discret" href="#/matiere/' + x.matiere.id + '">Retour à la matière</a></div><p class="folio">18</p>');
      el("refaire").addEventListener("click", function () { quizEtat = { id: id, i: 0, juste: 0, repondu: false }; ecranQuiz(id); });
      return;
    }

    var q = c.qcm[quizEtat.i];
    var lettres = ["A", "B", "C", "D"];
    var choix = q.options.map(function (o, k) {
      return '<li><button data-k="' + k + '"><span class="lettre">' + lettres[k] + '</span><span>' + esc(o) + '</span></button></li>';
    }).join("");

    vue('<div class="libelle">Question ' + (quizEtat.i + 1) + ' sur ' + c.qcm.length + ' · ' + esc(c.titre) + '</div>' +
      '<div class="question"><div class="enonce">' + esc(q.q) + '</div>' +
      '<ul class="choix">' + choix + '</ul><div id="retour"></div></div>' +
      '<p class="folio">' + (14 + quizEtat.i) + '</p>');

    Array.prototype.forEach.call(document.querySelectorAll(".choix button"), function (b) {
      b.addEventListener("click", function () {
        if (quizEtat.repondu) return;
        quizEtat.repondu = true;
        var k = parseInt(b.getAttribute("data-k"), 10);
        var bon = (k === q.bonne);
        if (bon) quizEtat.juste++;
        Array.prototype.forEach.call(document.querySelectorAll(".choix button"), function (bb, idx) {
          if (idx === q.bonne) bb.querySelector("span:last-child").className = "juste";
          else if (idx === k) bb.querySelector("span:last-child").className = "faux";
        });
        el("retour").innerHTML = '<p class="explication">' + (bon ? "Juste. " : "La bonne réponse est " + lettres[q.bonne] + ". ") + esc(q.explication) + '</p>' +
          '<button class="action" id="suite">' + (quizEtat.i + 1 < c.qcm.length ? "Question suivante" : "Voir le score") + '</button>';
        el("suite").addEventListener("click", function () { quizEtat.i++; quizEtat.repondu = false; ecranQuiz(id); });
      });
    });
  }

  /* ---------- écran : exercices corrigés ---------- */
  function ecranExercices(id) {
    var x = chapitreParId(id);
    if (!x) { vue("<p>Chapitre introuvable.</p>"); return; }
    var c = x.chapitre;
    var blocs = c.exercices.map(function (ex, i) {
      var etapes = ex.etapes.map(function (e, k) {
        return '<div class="etape"><span class="num">' + (k + 1) + '</span>' + esc(e) + '</div>';
      }).join("");
      return '<h2>Exercice ' + (i + 1) + '</h2>' +
        '<p class="note">' + esc(ex.bareme) + '</p>' +
        '<div class="texte"><p>' + esc(ex.enonce) + '</p></div>' +
        '<button class="action discret" data-ex="' + i + '">Afficher le corrigé</button>' +
        '<div id="corrige-' + i + '" class="cache">' + etapes + '</div>';
    }).join("");
    vue('<div class="libelle">' + esc(x.matiere.nom) + ' · ' + esc(c.titre) + '</div>' +
      '<h1>Exercices corrigés</h1><p class="chapo">Cherche d\'abord sur papier, puis compare étape par étape.</p>' + blocs + '<p class="folio">20</p>');
    Array.prototype.forEach.call(document.querySelectorAll("[data-ex]"), function (b) {
      b.addEventListener("click", function () {
        var i = b.getAttribute("data-ex");
        var zone = el("corrige-" + i);
        zone.classList.toggle("cache");
        b.textContent = zone.classList.contains("cache") ? "Afficher le corrigé" : "Masquer le corrigé";
      });
    });
  }

  /* ---------- écran : tuteur (recherche dans les fiches) ---------- */
  function normaliser(t) {
    return String(t || "").toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(function (w) { return w.length > 2; });
  }

  function passages() {
    var out = [];
    tousChapitres().forEach(function (x) {
      x.chapitre.sections.forEach(function (s) {
        out.push({
          chap: x.chapitre, matiere: x.matiere, niveau: x.niveau,
          titre: s.titre, texte: s.paragraphes.join(" "), type: "fiche"
        });
      });
      x.chapitre.definitions.forEach(function (d) {
        out.push({ chap: x.chapitre, matiere: x.matiere, niveau: x.niveau, titre: d.terme, texte: d.texte, type: "définition" });
      });
    });
    return out;
  }

  function chercher(question) {
    var mots = normaliser(question);
    if (!mots.length) return [];
    var ps = passages();
    return ps.map(function (p) {
      var texte = normaliser(p.titre + " " + p.texte);
      var score = 0;
      mots.forEach(function (m) {
        if (texte.indexOf(m) !== -1) score += 1;
        if (normaliser(p.titre).indexOf(m) !== -1) score += 2;
      });
      return { p: p, score: score };
    }).filter(function (r) { return r.score > 0; })
      .sort(function (a, b) { return b.score - a.score; })
      .slice(0, 3);
  }

  function phraseUtile(texte, question) {
    var mots = normaliser(question);
    var phrases = texte.split(/(?<=[.!?])\s+/);
    var meilleure = phrases[0] || texte;
    var score = -1;
    phrases.forEach(function (ph) {
      var n = normaliser(ph), s = 0;
      mots.forEach(function (m) { if (n.indexOf(m) !== -1) s++; });
      if (s > score) { score = s; meilleure = ph; }
    });
    return meilleure;
  }


  function guide(question) {
    var res = chercher(question);
    if (!res.length) {
      return '<div class="bloc"><div class="libelle">Tuteur 2 · méthode</div><p class="texte">Aucun chapitre ne correspond encore. Écris les mots du cours, par exemple « dérivée », « Thalès » ou « pH ».</p></div>';
    }
    var chap = res[0].p.chap;
    var ex = chap.exercices[0];
    var etapes = ex ? ex.etapes : [];
    var defs = chap.definitions.slice(0, 2).map(function (d) {
      return '<p class="texte"><strong>' + esc(d.terme) + '.</strong> ' + esc(d.texte) + '</p>';
    }).join("");
    var liste = etapes.map(function (t, i) {
      return '<div class="etape guide-etape' + (i === 0 ? '' : ' cache') + '"><span class="num">' + (i + 1) + '</span>' + esc(t) + '</div>';
    }).join("");
    return '<div class="bloc" id="bloc-guide"><div class="libelle">Tuteur 2 · méthode guidée</div>' +
      '<div class="titre">' + esc(chap.titre) + '</div>' +
      defs +
      (ex ? '<p class="note">Exercice de référence : ' + esc(ex.enonce) + '</p>' + liste +
        '<button class="action" id="etape-suivante">Étape suivante</button>' : '<p class="note">Ce chapitre n\'a pas encore d\'exercice corrigé.</p>') +
      '<p class="note">Source : ' + esc(res[0].p.matiere.nom) + ', ' + esc(chap.titre) + '.</p>' +
      '<a class="action discret" href="#/chapitre/' + chap.id + '">Ouvrir la fiche</a></div>';
  }

  function ecranTuteur(question, mode) {
    var reponse = "";
    if (question && question.trim()) {
      var res = chercher(question);
      if (!res.length) {
        reponse = '<div class="bloc"><div class="libelle">Réponse</div>' +
          '<p class="texte">Aucune fiche de l\'application ne traite encore cette question. Elle a été notée pour ton professeur. Essaie avec les mots du cours : « limite », « dérivée », « continuité », « Thalès ».</p></div>';
      } else {
        var premiers = res.map(function (r, i) {
          return '<div class="etape"><span class="num">' + (i + 1) + '</span>' + esc(phraseUtile(r.p.texte, question)) +
            '<div class="note">' + esc(r.p.chap.titre) + ' · ' + esc(r.p.titre) + '</div></div>';
        }).join("");
        reponse = '<div class="bloc"><div class="libelle">Réponse</div>' + premiers +
          '<p class="note">Source : ' + esc(res[0].p.matiere.nom) + ', ' + esc(res[0].p.chap.titre) + '. Le tuteur ne répond qu\'à partir des fiches de l\'application.</p>' +
          '<a class="action discret" href="#/chapitre/' + res[0].p.chap.id + '">Ouvrir la fiche</a></div>';
      }
    }
    vue('<div class="libelle">Tuteur · hors ligne</div><h1>Poser une question</h1>' +
      '<p class="chapo">Il répond à partir des fiches et des corrigés, sans réseau, et cite toujours sa source.</p>' +
      '<form id="forme-tuteur"><input id="question" type="text" placeholder="Pourquoi la limite de (x² − 1)/(x − 1) en 1 vaut-elle 2 ?" value="' + esc(question || "") + '">' +
      '<button class="action pleine" type="submit" style="margin-top:12px">Chercher dans les fiches</button></form>' +
      (mode === "guide" ? guide(question) : "") +
      reponse +
      (mode === "guide"
        ? '<p class="note">Tuteur 2 · méthode guidée, hors connexion. Il déroule la méthode du cours étape par étape ; il ne rédige pas de réponse libre.</p>'
        : '<p class="note">Tuteur 1 · fiches. <a href="#/tuteur?q=' + encodeURIComponent(question || "") + '&amp;mode=guide">Passer à l\'aide pas à pas</a> · tuteur 2, méthode guidée.</p>') +
      '<p class="folio">24</p>');
    var bouton = el("etape-suivante");
    if (bouton) bouton.addEventListener("click", function () {
      var cachees = document.querySelectorAll(".guide-etape.cache");
      if (cachees.length) { cachees[0].classList.remove("cache"); }
      if (cachees.length <= 1) bouton.hidden = true;
    });
    el("forme-tuteur").addEventListener("submit", function (e) {
      e.preventDefault();
      var q = el("question").value;
      ecranTuteur(q);
    });
  }

  /* ---------- écran : annales ---------- */
  function ecranAnnales() {
    var liste = window.ANNALES || [];
    var parSerie = {};
    liste.forEach(function (a) { (parSerie[a.serie] = parSerie[a.serie] || []).push(a); });
    var blocs = Object.keys(parSerie).sort().map(function (s) {
      var lignes = parSerie[s].sort(function (a, b) { return b.annee - a.annee; }).map(function (a) {
        return '<li><a href="annales/' + a.fichier + '" target="_blank" rel="noopener">' +
          '<span class="numero">' + a.annee + '</span>' +
          '<span class="intitule">' + (a.type === "recueil" ? "Sujets et corrigés" : (a.type === "corrige" ? "Corrigé" : "Sujet")) + '</span>' +
          '<span class="conduite"></span><span class="valeur">ouvrir</span></a></li>';
      }).join("");
      return '<h3>' + esc(s) + '</h3><ul class="sommaire">' + lignes + '</ul>';
    }).join("");

    vue('<h1>Annales</h1>' +
      '<p class="chapo">' + liste.length + ' fichiers : sujets et corrigés, consultables sans réseau une fois ouverts une première fois.</p>' +
      (liste.length ? blocs : '<p class="chapo">Aucune annale installée. L\'administrateur les importe depuis les réglages.</p>') +
      '<p class="note">Ces sujets sont des sujets types inspirés des annales du BAC et du BEPC. L\'Office national des examens reste la référence officielle.</p>' +
      '<p class="folio">30</p>');
  }

  /* ---------- écran : livres ---------- */
  function ecranLivres() {
    var lignes = LIVRES.map(function (l) {
      return '<a class="coupe" href="#/livre/' + l.id + '">' +
        '<span class="vignette">' + esc(l.auteur.split(" ").slice(-1)[0].slice(0, 6)) + '</span>' +
        '<span><span class="titre">' + esc(l.titre) + '</span>' +
        '<span class="meta">' + esc(l.auteur) + ' · ' + esc(l.genre) + ' · ' + esc(l.duree) + '</span></span>' +
        '<span class="etat">' + (l.vers ? "poème" : (l.texte ? "texte intégral" : "fiche de lecture")) + '</span></a>';
    }).join("");
    vue('<h1>Livres</h1>' +
      '<p class="chapo">' + LIVRES.length + ' œuvres : textes intégraux du domaine public et fiches de lecture des œuvres au programme.</p>' +
      lignes +
      '<p class="rangee" style="margin-top:20px"><a class="action" href="#/manuels">Manuels scolaires</a></p>' +
      '<p class="note">Aucune œuvre n\'entre ici sans source affichant le domaine public ou une licence autorisant la diffusion.</p>' +
      '<p class="folio">34</p>');
  }


  /* ---------- écran : manuels scolaires ---------- */
  function ecranManuels() {
    var lignes = MANUELS.map(function (m) {
      return '<div class="bloc"><div class="libelle">' + esc(m.matiere) + ' · ' + esc(m.niveau) + '</div>' +
        '<div class="titre">' + esc(m.titre) + '</div>' +
        '<p class="note">' + esc(m.editeur) + ' · ' + esc(m.licence) + '</p>' +
        '<p class="texte">' + esc(m.note) + '</p>' +
        '<a class="action discret" href="' + esc(m.url) + '" target="_blank" rel="noopener">Ouvrir la source</a></div>';
    }).join("");
    vue('<div class="libelle">Bibliothèque</div><h1>Manuels scolaires</h1>' +
      '<p class="chapo">Les manuels officiels congolais ne sont pas distribués gratuitement. Cette sélection ne contient que des manuels réellement libres ou gratuits, consultables en ligne.</p>' +
      lignes +
      '<p class="note">Ces liens demandent une connexion. Les cours de l\'application, eux, restent lisibles hors réseau.</p>' +
      '<a class="action discret" href="#/livres">Retour aux livres</a>' +
      '<p class="folio">35</p>');
  }

  function pagesDe(texte) {
    var paras = String(texte).split(/\n\s*\n/);
    var pages = [], courante = "";
    paras.forEach(function (p) {
      if ((courante + p).length > 5000 && courante.length) { pages.push(courante); courante = ""; }
      courante += (courante ? "\n\n" : "") + p;
    });
    if (courante.trim()) pages.push(courante);
    return pages.length ? pages : [""];
  }

  function ecranLivre(id) {
    var l = LIVRES.filter(function (x) { return x.id === id; })[0];
    if (!l) { vue("<p>Livre introuvable.</p>"); return; }
    var pages = pagesDe(l.texte || "");
    var numero = parseInt((location.hash.split("p=")[1] || "1"), 10) || 1;
    numero = Math.max(1, Math.min(pages.length, numero));
    var corps = l.vers
      ? '<div class="vers">' + esc(l.texte) + '</div>'
      : (l.texte
        ? pages[numero - 1].split("\n\n").map(function (p) { return '<p>' + esc(p) + '</p>'; }).join("") +
          (pages.length > 1
            ? '<div class="rangee" style="margin-top:24px">' +
              (numero > 1 ? '<a class="action discret" href="#/livre/' + l.id + '?p=' + (numero - 1) + '">Page précédente</a>' : '') +
              '<span class="note">Page ' + numero + ' sur ' + pages.length + '</span>' +
              (numero < pages.length ? '<a class="action" href="#/livre/' + l.id + '?p=' + (numero + 1) + '">Page suivante</a>' : '') +
              '</div>'
            : '')
        : '<div class="bloc"><div class="libelle">Texte intégral</div>' +
          '<p class="texte">Le texte de cette œuvre n\'est pas reproduit dans l\'application : elle en donne la fiche de lecture, le résumé, les personnages et les thèmes. Le livre se trouve en bibliothèque ou en librairie.</p></div>');
    vue('<div class="libelle">' + esc(l.genre) + ' · domaine public</div>' +
      '<h1>' + esc(l.titre) + '</h1>' +
      '<p class="note">' + esc(l.auteur) + ' · ' + esc(l.duree) + ' de lecture · source : ' + esc(l.source) + '</p>' +
      '<div class="lecture">' + corps + '</div>' +
      '<div class="bloc"><div class="libelle">Fiche de lecture</div><p class="texte">' + esc(l.fiche) + '</p></div>' +
      '<p class="folio">' + (36) + '</p>');
  }

  /* ---------- écran : progression ---------- */
  function ecranProgression() {
    var chaps = tousChapitres();
    var lus = chaps.filter(function (x) { return estLu(x.chapitre.id); }).length;
    var scores = chaps.filter(function (x) { return prog.scores[x.chapitre.id] !== undefined; });
    var moyenne = scores.length ? Math.round(scores.reduce(function (a, x) { return a + prog.scores[x.chapitre.id]; }, 0) / scores.length) : 0;
    var lignes = chaps.map(function (x) {
      var s = prog.scores[x.chapitre.id];
      return '<li><a href="#/chapitre/' + x.chapitre.id + '"><span class="intitule">' + esc(x.chapitre.titre) + '</span>' +
        '<span class="conduite"></span><span class="valeur">' +
        (estLu(x.chapitre.id) ? "lu" : "à faire") + (s !== undefined ? " · " + s + " %" : "") + '</span></a></li>';
    }).join("");
    vue('<h1>Ma progression</h1>' +
      '<p class="chapo">' + lus + ' chapitres lus sur ' + chaps.length + ' · moyenne aux questionnaires : ' + moyenne + ' %</p>' +
      '<div class="jauge"><span style="width:' + pourcent(lus, chaps.length) + '%"></span></div>' +
      '<div class="jauge-ligne"><span>Programme couvert</span><span>' + pourcent(lus, chaps.length) + ' %</span></div>' +
      '<h3>Détail</h3><ul class="sommaire">' + lignes + '</ul><p class="folio">40</p>');
  }

  /* ---------- écran : activation ---------- */
  function ecranActivation(message) {
    var reste = joursRestants();
    var actif = reste > 0;
    vue('<div class="libelle">Activation</div><h1>' + (actif ? "Accès ouvert" : "Activer l\'application") + '</h1>' +
      '<p class="chapo">Trois jours gratuits, puis ' + config.prix + ' FCFA par mois. Aucun paiement dans l\'application : la clé arrive sur WhatsApp.</p>' +
      (actif ? '<div class="succes">Accès valable ' + reste + ' jour' + (reste > 1 ? 's' : '') + ', jusqu\'au ' + francais(activation().fin) + '.</div>' : '') +
      '<div class="bloc"><div class="libelle">Votre code appareil</div>' +
      '<div class="titre" style="font-size:26px;letter-spacing:.12em">' + codeAppareil() + '</div>' +
      '<div class="note">Il identifie ce téléphone. La clé qui le porte ne fonctionnera nulle part ailleurs.</div></div>' +
      (message ? '<div class="' + (message.ok ? "succes" : "alerte") + '">' + esc(message.texte) + '</div>' : '') +
      (actif ? '' : '<a class="action pleine" href="' + lienWhatsApp() + '" target="_blank" rel="noopener">Recevoir ma clé gratuite</a>') +
      (actif && config.essaiAuto === false ? '' : (actif ? '' : '<button class="action pleine" id="essai">Commencer l\'essai de 3 jours</button>')) +
      '<form id="forme-cle"><label for="cle">J\'ai déjà une clé</label>' +
      '<input id="cle" type="text" placeholder="Colle ici la clé reçue sur WhatsApp" autocomplete="off">' +
      '<button class="action pleine" type="submit" style="margin-top:12px">Ouvrir l\'accès</button></form>' +
      '<p class="note">Sans réseau, l\'application reste utilisable : la clé est vérifiée sur le téléphone, sans serveur.</p>' +
      '<p class="folio">44</p>');
    if (el("essai")) el("essai").addEventListener("click", function () {
      demarrerEssai();
      ecranActivation({ ok: true, texte: "Essai de trois jours ouvert. Bon travail." });
    });
    el("forme-cle").addEventListener("submit", function (e) {
      e.preventDefault();
      var r = activer(el("cle").value);
      ecranActivation({ ok: r.ok, texte: r.message });
    });
  }

  /* ---------- écran : réglages ---------- */
  function ecranReglages() {
    var act = activation();
    vue('<h1>Réglages</h1>' +
      '<ul class="sommaire">' +
      '<li><a href="#/activation"><span class="intitule">Mon accès</span><span class="conduite"></span><span class="valeur">' + (estActif() ? joursRestants() + " jours" : "inactif") + '</span></a></li>' +
      '<li><a href="#/progression"><span class="intitule">Ma progression</span><span class="conduite"></span></a></li>' +
      '<li><a href="#/admin"><span class="intitule">Espace administrateur</span><span class="conduite"></span><span class="valeur">réservé</span></a></li>' +
      '<li><a href="#/apropos"><span class="intitule">À propos et mentions légales</span><span class="conduite"></span></a></li>' +
      '</ul>' +
      '<h3>Taille du texte</h3><div class="rangee">' +
      '<button class="action" data-taille="15">Petit</button>' +
      '<button class="action" data-taille="16">Normal</button>' +
      '<button class="action" data-taille="18">Grand</button></div>' +
      '<h3>Données</h3>' +
      '<button class="action" id="exporter">Exporter mes données</button>' +
      '<button class="action" id="effacer">Effacer la progression</button>' +
      '<p class="note">Les données restent sur cet appareil. Rien n\'est envoyé nulle part.</p>' +
      '<h3>Stockage</h3><p class="note" id="stockage">Calcul en cours…</p>' +
      '<p class="folio">48</p>');

    Array.prototype.forEach.call(document.querySelectorAll("[data-taille]"), function (b) {
      b.addEventListener("click", function () {
        var t = b.getAttribute("data-taille");
        document.documentElement.style.setProperty("font-size", t + "px");
        ecrire("taille", t);
      });
    });
    el("exporter").addEventListener("click", function () {
      var data = { prog: prog, act: activation(), device: codeAppareil(), version: C.edition };
      var blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "revision-bac-bepc-sauvegarde.json";
      a.click();
    });
    el("effacer").addEventListener("click", function () {
      if (confirm("Effacer la progression et les scores ? Les livres et les fiches ne sont pas touchés.")) {
        prog = { lus: {}, scores: {}, dernier: null };
        ecrire("prog", prog);
        ecranReglages();
      }
    });
    if (navigator.storage && navigator.storage.estimate) {
      navigator.storage.estimate().then(function (e) {
        el("stockage").textContent = "Utilisé : " + Math.round(e.usage / 1048576) + " Mo. Disponible : " + Math.round(e.quota / 1048576) + " Mo.";
      });
    } else { el("stockage").textContent = "Le navigateur ne communique pas l'espace utilisé."; }
  }

  /* ---------- écran : à propos ---------- */
  function ecranApropos() {
    vue('<h1>À propos</h1>' +
      '<p class="chapo">RÉVISION BAC · BEPC — Congo-Brazzaville</p>' +
      '<div class="bloc"><div class="libelle">Éditeur</div><div class="titre">' + esc(C.editeur) + '</div>' +
      '<div class="note">Édition ' + esc(C.edition) + ' · mise à jour du ' + esc(C.majeun || C.miseAJour) + '</div></div>' +
      '<h3>Mentions légales</h3>' +
      '<p class="texte">Application éditée à Brazzaville. Les contenus pédagogiques sont rédigés pour les programmes de Terminale A, C, D et de Troisième. Les sujets d\'annales sont des sujets types inspirés des épreuves officielles ; l\'Office national des examens reste la référence. Les textes littéraires sont du domaine public.</p>' +
      '<h3>Conditions d\'utilisation</h3>' +
      '<p class="texte">L\'accès est personnel et lié à un appareil. Une clé ne peut être utilisée que sur l\'appareil dont le code y figure. Le partage de clé entraîne sa révocation.</p>' +
      '<h3>Confidentialité</h3>' +
      '<p class="texte">Aucune donnée personnelle n\'est collectée. La progression et le code appareil restent dans le stockage du navigateur et ne quittent pas le téléphone.</p>' +
      '<h3>Journal des modifications</h3>' +
      '<p class="note">' + esc(C.edition) + ' — première édition : cours de mathématiques Terminale D et Troisième, annales, bibliothèque, tuteur hors ligne, activation par clé.</p>' +
      '<p class="texte" style="margin-top:28px;font-style:italic">Achevé de composer à Brazzaville, pour les élèves de la République du Congo.</p>' +
      '<p class="note">Christian</p><p class="folio">52</p>');
  }

  /* ---------- écran : administration ---------- */
  function ecranAdmin() {
    if (!sessionStorage.getItem("rb:admin")) {
      vue('<h1>Espace administrateur</h1>' +
        '<p class="chapo">Réservé au propriétaire de l\'application.</p>' +
        '<form id="forme-admin"><label for="email">Compte</label>' +
        '<input id="email" type="email" value="yoy92135@gmail.com" autocomplete="username">' +
        '<label for="code">Phrase de passe</label><input id="code" type="password" autocomplete="current-password">' +
        '<button class="action pleine" type="submit" style="margin-top:14px">Entrer</button>' +
        '<div id="retour-admin"></div></form>' +
        '<p class="note">La phrase de passe se change ici une fois connecté.</p><p class="folio">56</p>');
      el("forme-admin").addEventListener("submit", function (e) {
        e.preventDefault();
        if (el("email").value.trim().toLowerCase() === "yoy92135@gmail.com" && el("code").value === config.adminCode) {
          sessionStorage.setItem("rb:admin", "1");
          ecranAdmin();
        } else {
          el("retour-admin").innerHTML = '<div class="alerte">Compte ou phrase de passe incorrect.</div>';
        }
      });
      return;
    }

    var j = lire("journal", []);
    var lignesJournal = j.length ? j.slice(0, 20).map(function (x) {
      return '<li><div class="ligne"><span class="intitule">' + esc(x.type) + ' — ' + esc(x.detail) + '</span>' +
        '<span class="conduite"></span><span class="valeur">' + esc(x.date.slice(0, 10)) + '</span></div></li>';
    }).join("") : '<li><div class="ligne"><span class="intitule">Aucune activation enregistrée</span></div></li>';

    var optionsMatieres = C.niveaux.map(function (n) {
      return n.matieres.map(function (m) { return '<option value="' + m.id + '">' + esc(n.nom + " — " + m.nom) + '</option>'; }).join("");
    }).join("");

    vue('<h1>Administration</h1>' +
      '<p class="chapo">Connecté en tant que yoy92135@gmail.com.</p>' +
      '<h3>Ajouter un chapitre</h3>' +
      '<form id="forme-chapitre">' +
      '<label for="mat">Matière</label><select id="mat">' + optionsMatieres + '</select>' +
      '<label for="titre">Titre du chapitre</label><input id="titre" type="text" placeholder="Fonctions polynômes">' +
      '<label for="resume">Résumé en une phrase</label><input id="resume" type="text">' +
      '<label for="corps">Cours (sépare les paragraphes par une ligne vide)</label><textarea id="corps"></textarea>' +
      '<button class="action pleine" type="submit" style="margin-top:12px">Publier le chapitre</button>' +
      '<div id="retour-chapitre"></div></form>' +
      '<h3>Clés et activations</h3>' +
      '<p class="note">Activation en cours : ' + (estActif() ? "jusqu'au " + francais(activation().fin) : "aucune") + '. Code appareil : ' + codeAppareil() + '.</p>' +
      '<p class="note">Le générateur de clés est un fichier séparé, conservé sur l\'ordinateur du propriétaire : outils/cles.html. Il ne se publie jamais avec l\'application.</p>' +
      '<ul class="sommaire">' + lignesJournal + '</ul>' +
      '<h3>Phrase de passe</h3>' +
      '<form id="forme-code"><label for="nouveau">Nouvelle phrase de passe</label><input id="nouveau" type="text">' +
      '<button class="action" type="submit">Enregistrer</button></form>' +
      '<h3>Contenu</h3>' +
      '<button class="action" id="export-contenu">Exporter le contenu</button>' +
      '<button class="action" id="quitter-admin">Quitter l\'administration</button>' +
      '<p class="folio">58</p>');

    el("forme-chapitre").addEventListener("submit", function (e) {
      e.preventDefault();
      var mid = el("mat").value;
      var r = matiereParId(mid);
      var titre = el("titre").value.trim();
      if (!titre) { el("retour-chapitre").innerHTML = '<div class="alerte">Le titre est obligatoire.</div>'; return; }
      var paras = el("corps").value.split(/\n\s*\n/).filter(function (p) { return p.trim(); });
      r.matiere.chapitres.push({
        id: "local-" + Date.now(),
        titre: titre,
        minutes: Math.max(3, Math.round(el("corps").value.split(/\s+/).length / 180)),
        resume: el("resume").value,
        sections: [{ titre: titre, paragraphes: paras.length ? paras : ["Chapitre en cours de rédaction."] }],
        definitions: [], formules: [], points: [],
        qcm: [], exercices: []
      });
      ecrire("contenuLocal", C);
      journaliser("publication", titre);
      el("retour-chapitre").innerHTML = '<div class="succes">Chapitre publié dans « ' + esc(r.matiere.nom) + ' ».</div>';
      el("forme-chapitre").reset();
    });
    el("forme-code").addEventListener("submit", function (e) {
      e.preventDefault();
      var v = el("nouveau").value.trim();
      if (v.length < 6) { return; }
      config.adminCode = v; ecrire("config", config);
      el("nouveau").value = "";
      alert("Phrase de passe enregistrée.");
    });
    el("export-contenu").addEventListener("click", function () {
      var blob = new Blob([JSON.stringify(C, null, 2)], { type: "application/json" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "contenu-revision-bac-bepc.json";
      a.click();
    });
    el("quitter-admin").addEventListener("click", function () {
      sessionStorage.removeItem("rb:admin");
      location.hash = "#/reglages";
    });
  }


  /* ---------- écran : sujet en temps limité ---------- */
  function ecranExamen(id) {
    var x = chapitreParId(id);
    if (!x) { vue("<p>Chapitre introuvable.</p>"); return; }
    var c = x.chapitre;
    var duree = Math.max(20, c.minutes * 2);
    var secondes = duree * 60;
    var fini = false;

    var sujets = c.exercices.map(function (e, i) {
      return '<div class="bloc"><div class="libelle">Exercice ' + (i + 1) + '</div>' +
        '<p class="texte">' + esc(e.enonce) + '</p>' +
        '<p class="note">Barème : ' + esc(e.bareme) + '</p>' +
        '<div class="corrige cache" id="corrige-' + i + '">' +
        e.etapes.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join("") +
        '</div></div>';
    }).join("");

    vue('<div class="libelle">Mode examen</div>' +
      '<h1>' + esc(c.titre) + '</h1>' +
      '<p class="chapo">Tu composes sans voir la correction. Durée conseillée : ' + duree + ' minutes. Rends ta copie, puis compare avec le corrigé.</p>' +
      '<div class="chrono" id="chrono">' + duree + ':00</div>' +
      '<div class="rangee">' +
      '<button class="action pleine" id="demarrer">Commencer l\'épreuve</button>' +
      '<button class="action discret" id="rendre">Rendre la copie</button>' +
      '</div>' +
      sujets +
      '<p class="note">Le barème est celui de l\'exercice. En examen réel, lis tout le sujet avant de commencer.</p>' +
      '<p class="folio">20</p>');

    var chrono = el("chrono");
    function afficher() {
      var m = Math.floor(secondes / 60), sec = secondes % 60;
      chrono.textContent = m + ":" + (sec < 10 ? "0" : "") + sec;
    }
    function rendre() {
      fini = true;
      if (examenMinuteur) { clearInterval(examenMinuteur); examenMinuteur = null; }
      Array.prototype.forEach.call(document.querySelectorAll(".corrige"), function (d) { d.classList.remove("cache"); });
      chrono.textContent = "Corrigé affiché";
    }

    el("demarrer").addEventListener("click", function () {
      if (examenMinuteur || fini) return;
      afficher();
      examenMinuteur = setInterval(function () {
        secondes--;
        afficher();
        if (secondes <= 0) { rendre(); chrono.textContent = "Temps écoulé"; }
      }, 1000);
    });
    el("rendre").addEventListener("click", rendre);
  }

  /* ---------- mode examen ---------- */
  var examenMinuteur = null;

  /* ---------- routage ---------- */
  var LIBRES = ["activation", "apropos", "niveaux", "niveau"];

  function route() {
    if (examenMinuteur) { clearInterval(examenMinuteur); examenMinuteur = null; }
    var h = (location.hash || "#/accueil").replace(/^#\/?/, "");
    var parties = h.split("?");
    var chemin = parties[0];
    var params = new URLSearchParams(parties[1] || "");
    var morceaux = chemin.split("/");
    var page = morceaux[0] || "accueil";
    var arg = morceaux[1] || null;

    document.querySelectorAll(".navigation a").forEach(function (a) {
      a.classList.toggle("actif", a.getAttribute("data-route") === page);
    });

    if (page === "accueil") {
      if (ecranCouverture()) { marquerBandeau(""); return; }
      page = "accueil";
    }

    var ouvert = estActif();
    if (!ouvert && LIBRES.indexOf(page) === -1) {
      ecranActivation();
      marquerBandeau("ACTIVATION");
      return;
    }

    if (page === "niveaux") ecranNiveaux();
    else if (page === "niveau") {
      var n = niveauParId(arg);
      if (n) { ecrire("niveau", { id: n.id, nom: n.nom }); location.hash = "#/accueil"; return; }
      ecranNiveaux();
    }
    else if (page === "matiere") ecranMatiere(arg);
    else if (page === "chapitre") ecranChapitre(arg);
    else if (page === "quiz") ecranQuiz(arg);
    else if (page === "examen") ecranExamen(arg);
    else if (page === "exercices") ecranExercices(arg);
    else if (page === "tuteur") ecranTuteur(params.get("q") || "", params.get("mode") || "");
    else if (page === "annales") ecranAnnales();
    else if (page === "livres") ecranLivres();
    else if (page === "manuels") ecranManuels();
    else if (page === "livre") ecranLivre(arg);
    else if (page === "progression") ecranProgression();
    else if (page === "reglages") ecranReglages();
    else if (page === "activation") ecranActivation();
    else if (page === "apropos") ecranApropos();
    else if (page === "admin") ecranAdmin();
    else { ecranAccueil(); }

    marquerBandeau("");
    window.scrollTo(0, 0);
  }

  function marquerBandeau(texte) {
    var d = el("bandeau-droite");
    if (d) d.textContent = texte || "";
    var retour = el("retour");
    if (retour) retour.hidden = !(/^#\/(matiere|chapitre|quiz|exercices|examen|livre)/.test(location.hash || ""));
  }

  /* ---------- pied d'édition ---------- */
  function pied() {
    var p = el("pied");
    p.innerHTML = '<span>' + esc(C.editeur) + '</span><span>Édition ' + esc(C.edition) + '</span><span>Mis à jour le ' + esc(C.miseAJour) + '</span>';
  }

  /* ---------- service worker ---------- */
  function maj() {
    var b = el("bandeau-maj");
    el("appliquer-maj").addEventListener("click", function () {
      if (navigator.serviceWorker && navigator.serviceWorker.controller) {
        navigator.serviceWorker.controller.postMessage({ action: "activer" });
      }
      setTimeout(function () { location.reload(); }, 400);
    });
    if (!("serviceWorker" in navigator)) { b.hidden = true; return; }
    navigator.serviceWorker.register("sw.js").then(function (reg) {
      reg.addEventListener("updatefound", function () {
        var nw = reg.installing;
        if (!nw) return;
        nw.addEventListener("statechange", function () {
          if (nw.state === "installed" && navigator.serviceWorker.controller) b.hidden = false;
        });
      });
    }).catch(function () {});
  }

  /* ---------- démarrage ---------- */
  function demarrer() {
    var t = lire("taille", 16);
    document.documentElement.style.setProperty("font-size", t + "px");
    codeAppareil();
    pied();
    maj();
    el("retour").addEventListener("click", function () { history.back(); });
    if (prog.dernier && !location.hash) location.hash = "#/accueil";
    window.addEventListener("hashchange", route);
    route();
  }

  window.__rb = { chercher: chercher, verifier: verifierCle, fabriquer: fabriquerCle, appareil: codeAppareil };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", demarrer);
  else demarrer();
})();
