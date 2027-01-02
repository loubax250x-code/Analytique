/* Analytique NEXO : le tableau de bord du serveur NEXO.
   Sécurité :
   - un seul compte existe, créé une fois avec le code donné par le serveur ; 3 passages, un code chacun. Les codes ne sont jamais gardés ici.
   - ce téléphone ne garde qu'un « jeton d'appareil » : sans le code 1, il n'ouvre rien, et 5 erreurs le rendent inutile.
   - tout ce qui vient du serveur (pseudos, messages…) est affiché avec textContent : un pseudo piégé ne peut pas exécuter de script ici.
   - l'appli se verrouille après 10 minutes d'absence.
   - aucune clé d'API n'arrive jamais ici : le serveur dit seulement si elle est là. */
(function () {
  "use strict";

  // ------------------------------------------------------------------ outils
  const $ = id => document.getElementById(id);
  function h(tag, cls, text, parent) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = String(text);
    if (parent) parent.appendChild(n);
    return n;
  }
  function svgIcon(path, parent) {
    const ns = "http://www.w3.org/2000/svg", s = document.createElementNS(ns, "svg"), p = document.createElementNS(ns, "path");
    for (const [k, v] of Object.entries({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" })) s.setAttribute(k, v);
    p.setAttribute("d", path);
    s.appendChild(p);
    if (parent) parent.appendChild(s);
    return s;
  }
  function btn(label, cls, onClick, parent) {
    const b = h("button", "btn " + (cls || ""), label, parent);
    b.type = "button";
    b.addEventListener("click", onClick);
    return b;
  }
  const nf = new Intl.NumberFormat("fr-FR");
  const nombre = n => nf.format(Math.round(n || 0));
  const s_ = (n, mot) => `${nombre(n)} ${mot}${Math.abs(n) >= 2 ? "s" : ""}`;
  // Les API sont facturées en dollars. Les petites sommes gardent assez de chiffres pour être lues.
  const dollars = (v, min, max) => (Number(v) || 0).toLocaleString("fr-FR", { minimumFractionDigits: min, maximumFractionDigits: max }) + "\u00a0$";        // espace insécable : le $ ne passe jamais à la ligne
  function usd(v) {
    v = Number(v) || 0;
    const d = v === 0 ? 0 : v < 0.01 ? 4 : v < 1 ? 3 : 2;
    return v > 0 && v < 0.0001 ? "moins de 0,0001 $" : dollars(v, d, d);
  }
  const gros = v => v > 0 && v < 0.01 ? usd(v) : dollars(v, 2, 2);          // les grands nombres et les budgets
  const prix = v => dollars(v, 2, 4);
  const pct = (a, b) => b > 0 ? Math.min(100, Math.round(a / b * 100)) : 0;
  const MOIS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
  const pad = n => String(n).padStart(2, "0");
  const hm = ts => { const d = new Date(ts); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
  const quand = ts => { const d = new Date(ts); return `${d.getDate()} ${MOIS[d.getMonth()]} ${d.getFullYear()} à ${hm(ts)}`; };
  const jourCourt = j => `${+j.slice(8)} ${MOIS[+j.slice(5, 7) - 1]}`;
  const moisCourt = m => `${MOIS[+m.slice(5, 7) - 1]} ${m.slice(2, 4)}`;
  function ago(ts) {
    const s = Math.max(0, (Date.now() - ts) / 1000);
    if (s < 45) return "à l'instant";
    if (s < 3600) return `il y a ${Math.round(s / 60)} min`;
    const d = new Date(ts), now = new Date(), hier = new Date(now);
    hier.setDate(now.getDate() - 1);
    if (d.toDateString() === now.toDateString()) return `aujourd'hui à ${hm(ts)}`;
    if (d.toDateString() === hier.toDateString()) return `hier à ${hm(ts)}`;
    return `${d.getDate()} ${MOIS[d.getMonth()]} à ${hm(ts)}`;
  }
  function duree(s) {
    s = Math.max(0, Math.round(s));
    if (s < 60) return `${s} s`;
    if (s < 3600) return `${Math.round(s / 60)} min`;
    if (s < 86400) return `${Math.floor(s / 3600)} h ${pad(Math.floor((s % 3600) / 60))}`;
    return `${Math.floor(s / 86400)} j ${Math.floor((s % 86400) / 3600)} h`;
  }
  function toast(msg) {
    const t = $("toast");
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(() => { t.hidden = true; }, 3000);
  }
  // Une couleur par IA, toujours la même
  const IAS = { zephyr: ["ZÉPHYR", "--s1"], oxygene: ["OXYGÈNE", "--s2"], elisa: ["ELISA", "--s3"], quyn: ["QUYN", "--s4"], secretaire: ["Petite IA", "--s5"] };
  const ORDRE = Object.keys(IAS);
  const iaNom = id => (IAS[id] || [id])[0];
  const iaCoul = id => `var(${(IAS[id] || ["", "--axis"])[1]})`;
  const EFFORT = { faible: "Faible", moyen: "Moyen", eleve: "Élevé" };
  const unite = (ia, n) => ia === "elisa" ? s_(n, "crédit") : ia === "images" ? s_(n, "image") : s_(n, "token");

  // ------------------------------------------------------------------ ce qui reste sur ce téléphone
  const STORE = "nexo_analytique_v3";                 // { url, appareil } : jamais un code
  const SESSION = "nexo_analytique_session";          // le temps que l'onglet reste ouvert
  const THEME = "nexo_analytique_theme";
  const ABSENCE = 10 * 60 * 1000;
  ["nexo_analytique_v1", "nexo_analytique_v2"].forEach(k => localStorage.removeItem(k));     // l'ancien serveur : ces jetons n'ouvrent plus rien
  try { indexedDB.deleteDatabase("nexo_analytique"); } catch (e) { /* rien à effacer */ }
  function stored() { try { return JSON.parse(localStorage.getItem(STORE) || "null") || {}; } catch (e) { return {}; } }
  function keep(change) { localStorage.setItem(STORE, JSON.stringify(Object.assign(stored(), change))); }
  function keepSession() {
    if (S.token) sessionStorage.setItem(SESSION, JSON.stringify({ t: S.token, n: S.name, vu: Date.now() }));
    else sessionStorage.removeItem(SESSION);
  }
  const deviceName = () => {
    const u = navigator.userAgent;
    const os = /iPhone/.test(u) ? "iPhone" : /iPad/.test(u) ? "iPad" : /Android/.test(u) ? "Téléphone Android" : /Windows/.test(u) ? "PC Windows" : /Mac/.test(u) ? "Mac" : /Linux/.test(u) ? "PC Linux" : "Appareil";
    return os + (/Firefox/.test(u) ? " · Firefox" : /Edg\//.test(u) ? " · Edge" : /Chrome|CriOS/.test(u) ? " · Chrome" : /Safari/.test(u) ? " · Safari" : "");
  };

  // ------------------------------------------------------------------ état
  const S = { url: "", token: "", name: "", page: "accueil", gestion: "mod", jours: 30, events: [], lastId: 0, unseen: 0, filtre: "tout", q: "", tri: "recent", accueil: null, aTraiter: null, timers: [], hiddenAt: 0, gen: 0 };

  // ------------------------------------------------------------------ API
  class ApiError extends Error { constructor(status, body) { super((body && body.message) || (status ? "Erreur " + status : "Serveur injoignable")); this.status = status; this.body = body; } }
  async function api(path, method, body, libre) {          // libre : pages de connexion, sans session
    const opts = { method: method || "GET", cache: "no-store", credentials: "omit", referrerPolicy: "no-referrer", headers: {} };
    if (S.token) opts.headers.Authorization = "Bearer " + S.token;
    if (body !== undefined) { opts.headers["Content-Type"] = "application/json"; opts.body = JSON.stringify(body); }
    let r, j = null;
    try { r = await fetch(S.url + "/admin/api" + path, opts); }
    catch (e) { setOnline(false, "Hors ligne"); throw new ApiError(0); }
    try { j = await r.json(); } catch (e) { j = null; }
    if (r.status === 401 && !libre) { if (S.token) lock("Session terminée : entre ton code."); throw new ApiError(401, j); }
    if (!r.ok) throw new ApiError(r.status, j);
    if (S.token) keepSession();
    return j;
  }
  // Une action : elle part, puis on dit si ça a marché
  async function faire(path, method, body, ok) {
    try { const j = await api(path, method, body); if (ok) toast(ok); return j || true; }
    catch (e) { toast(e.message); return null; }
  }

  // ------------------------------------------------------------------ connexion / verrouillage
  const L = { mode: "", ticket: "", step: 1, min: 8 };
  function field(label, opts, parent) {
    const box = parent || $("login-fields"), f = h("div", "field", null, box), lb = h("label", null, label, f), i = h("input", "input", null, f);
    i.id = "f" + Math.random().toString(36).slice(2, 9);
    lb.htmlFor = i.id;
    Object.assign(i, { type: "password", autocomplete: "off", spellcheck: false, maxLength: 64 }, opts);
    i.setAttribute("autocapitalize", "off");
    return i;
  }
  function screen(mode, title, sub, o) {
    o = o || {};
    L.mode = mode;
    $("app").hidden = true;
    $("login").hidden = false;
    $("login-title").textContent = title;
    $("login-sub").textContent = sub || "";
    $("login-fields").textContent = "";
    $("login-error").textContent = o.error || "";
    $("login-btn").hidden = !o.btn;
    $("login-btn").textContent = o.btn || "";
    const other = $("login-other");
    other.hidden = !o.other;
    other.textContent = o.other ? o.other[0] : "";
    other.onclick = o.other ? o.other[1] : null;
    $("passages").hidden = !o.step;
    [...$("passages").children].forEach((li, i) => {
      li.className = i + 1 < o.step ? "done" : i + 1 === o.step ? "now" : "";
      li.setAttribute("aria-label", `Passage ${i + 1}` + (i + 1 < o.step ? " réussi" : ""));
    });
  }
  const focusFirst = () => { const i = $("login-fields").querySelector("input"); if (i) setTimeout(() => i.focus(), 60); };

  async function start(error) {               // choisit le bon écran d'après l'état du serveur
    S.url = stored().url || "https://api.nexoagi.fr";
    $("f-url").value = S.url;
    screen("wait", "Connexion au serveur…", "", { error });
    let e;
    try { e = await api("/auth/etat", "GET", undefined, true); }
    catch (err) {
      return screen("off", "Serveur injoignable", err.status === 403 ? "Ce serveur n'accepte pas ce site. Ajoute son adresse dans SITES_ADMIN, dans reglages.py."
        : err.status === 429 ? err.message : "Vérifie que le serveur NEXO est lancé et que le tunnel Cloudflare marche.", { error, other: ["Réessayer", () => start()] });
    }
    L.min = e.code_min || 8;
    if (!e.compte) return askCreate(e, error);
    if (stored().appareil) return askReturn(error);
    askPassage(1, "", error);
  }
  function askCreate(e, error) {
    if (!e.creation) return screen("closed", "Aucun compte pour l'instant", "Sur la machine du serveur, lance : python3 serveur.py code-admin. Il te donne un code qui marche une seule fois, pendant 1 heure.", { error, other: ["J'ai mon code", () => start()] });
    screen("create", "Crée ton compte unique", `C'est le seul compte : ensuite, personne ne pourra en créer un autre. Choisis 3 codes différents de ${L.min} caractères ou plus, et note-les.`, { btn: "Créer mon compte", error });
    L.install = field("Code d'installation (donné par le serveur)", { type: "text", placeholder: "XXXX-XXXX-XXXX-XXXX" });
    L.name = field("Ton pseudo", { type: "text", maxLength: 24 });
    L.codes = [1, 2, 3].map(n => field(`Code du passage ${n}`, { type: "text" }));
    const ck = h("label", "check", null, $("login-fields"));
    L.noted = h("input", null, null, ck); L.noted.type = "checkbox";
    ck.appendChild(document.createTextNode("J'ai noté mes 3 codes"));
    focusFirst();
  }
  function askPassage(step, ticket, error) {
    L.ticket = ticket; L.step = step;
    screen("passage", `Passage ${step} sur 3`, ["Entre ton premier code.", "Bien. Maintenant, le deuxième.", "Dernier code."][step - 1], { btn: step === 3 ? "Entrer" : "Continuer", step, error });
    L.codes = [field(`Code ${step}`)];
    focusFirst();
  }
  function askReturn(error) {
    screen("return", "Te revoilà", "Cet appareil est connu : ton premier code suffit.", { btn: "Entrer", error, other: ["Oublier cet appareil", () => { keep({ appareil: "" }); start(); }] });
    L.codes = [field("Code 1")];
    focusFirst();
  }
  function opened(j) {
    if (j.appareil) keep({ url: S.url, appareil: j.appareil });
    S.token = j.session;
    S.name = j.nom;
    keepSession();
    $("login-fields").textContent = "";
    startApp();
  }
  $("login-form").addEventListener("submit", async ev => {
    ev.preventDefault();
    const err = $("login-error"), b = $("login-btn"), codes = (L.codes || []).map(i => i.value.trim());
    if (b.hidden || b.disabled) return;
    err.textContent = "";
    if (L.mode === "create") {
      const faux = !L.install.value.trim() ? "Entre le code d'installation donné par le serveur." : !L.name.value.trim() ? "Choisis un pseudo."
        : codes.some(c => c.length < L.min) ? `Chaque code doit avoir ${L.min} caractères ou plus.` : new Set(codes.map(c => c.toLowerCase())).size < 3 ? "Les 3 codes doivent être différents."
        : !L.noted.checked ? "Note tes 3 codes, puis coche la case : personne ne pourra te les redonner." : "";
      if (faux) { err.textContent = faux; return; }
    } else if (!codes[0]) return;
    b.disabled = true;
    try {
      if (L.mode === "create") {
        opened(await api("/auth/creer", "POST", { code_installation: L.install.value, nom: L.name.value.trim(), codes, appareil: deviceName() }, true));
        toast("Ton compte unique est créé");
      } else if (L.mode === "return") opened(await api("/auth/reprise", "POST", { appareil: stored().appareil, code: codes[0] }, true));
      else {
        const j = await api("/auth/passage", "POST", { code: codes[0], ticket: L.ticket || undefined, appareil: deviceName() }, true);
        if (j.session) opened(j); else askPassage(j.etape, j.ticket);
      }
    } catch (e) {
      const why = e.body && e.body.error;
      if (e.status === 410) { keep({ appareil: "" }); askPassage(1, "", e.message); }
      else if (why === "ticket" || (why === "code" && L.mode === "passage" && L.step > 1)) askPassage(1, "", e.message);
      else if (e.status === 409) start(e.message);
      else { err.textContent = e.message; if (L.mode !== "create" && L.codes) { L.codes[0].value = ""; focusFirst(); } }
    } finally { b.disabled = false; }
  });
  $("f-url-ok").addEventListener("click", () => {
    const url = $("f-url").value.trim().replace(/\/+$/, "");
    if (!/^https:\/\/[^\s/]+$/.test(url) && !/^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/.test(url)) { $("login-error").textContent = "L'adresse doit commencer par https://"; return; }
    keep(url === stored().url ? { url } : { url, appareil: "" });      // un autre serveur ne reçoit pas le jeton de celui-ci
    $("login-url").open = false;
    start();
  });
  function lock(msg, oublier) {
    if (S.token) api("/auth/quitter", "POST", { oublier: !!oublier }, true).catch(() => { /* la session s'éteint aussi toute seule */ });
    if (oublier) keep({ appareil: "" });
    S.token = "";
    keepSession();
    S.timers.forEach(clearInterval);
    S.timers = []; S.accueil = null; S.events = [];
    closeSheet();
    $("main").textContent = "";
    start(msg);
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { S.hiddenAt = Date.now(); return; }
    if (S.token && S.hiddenAt && Date.now() - S.hiddenAt > ABSENCE) lock("Verrouillé après 10 minutes d'absence.");
    else if (S.token) { chargeAccueil(); suivre(); }
  });

  // ------------------------------------------------------------------ thème
  function applyTheme(t) { if (t === "light" || t === "dark") document.documentElement.dataset.theme = t; else delete document.documentElement.dataset.theme; }
  applyTheme(localStorage.getItem(THEME));
  $("btn-theme").addEventListener("click", () => {
    const cur = document.documentElement.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"), next = cur === "dark" ? "light" : "dark";
    localStorage.setItem(THEME, next);
    applyTheme(next);
    render();
  });

  // ------------------------------------------------------------------ navigation
  const PAGES = { accueil: ["Accueil", pageAccueil], depenses: ["Dépenses", pageDepenses], limites: ["Limites", pageLimites], direct: ["En direct", pageDirect], comptes: ["Comptes", pageComptes], gestion: ["Gestion", pageGestion] };
  function aller(p, sous) { S.page = p; if (sous) S.gestion = sous; if (p === "direct") S.unseen = 0; badges(); render(); window.scrollTo(0, 0); }
  document.querySelectorAll(".nav button").forEach(b => b.addEventListener("click", () => aller(b.dataset.page)));
  function setOnline(ok, text, tone) { $("srv-dot").className = "dot " + (ok ? (tone || "") : "bad"); $("srv-text").textContent = text; }
  function badges() {
    const a = S.aTraiter, n = a ? a.signalements + a.messages : 0;
    $("badge-live").hidden = !S.unseen || S.page === "direct";
    $("badge-live").textContent = S.unseen > 99 ? "99+" : S.unseen;
    $("badge-manage").hidden = !n;
    $("badge-manage").textContent = n;
  }
  function startApp() {
    $("login").hidden = true;
    $("app").hidden = false;
    S.events = []; S.lastId = 0; S.unseen = 0;
    S.timers.forEach(clearInterval);
    S.timers = [setInterval(() => { if (!document.hidden) suivre(); }, 5000), setInterval(() => { if (!document.hidden) chargeAccueil(); }, 15000)];
    suivre();
    chargeAccueil();
    render();
  }
  async function chargeAccueil() {
    try {
      const o = S.accueil = await api("/overview");
      S.aTraiter = o.a_traiter;
      setOnline(true, o.argent.arret ? "Budget atteint" : o.argent.economie ? "Économie" : "En ligne", o.argent.arret ? "bad" : o.argent.economie ? "warn" : "");
      badges();
      if (S.page === "accueil" && !document.querySelector(".tip:not([hidden])")) pageAccueil();
    } catch (e) { if (S.token && S.page === "accueil" && !S.accueil) rate(page(), e); }
  }
  function render() {
    document.querySelectorAll(".nav button").forEach(b => b.setAttribute("aria-current", b.dataset.page === S.page ? "page" : "false"));
    $("page-title").textContent = PAGES[S.page][0];
    PAGES[S.page][1]();
  }
  function page() { S.gen++; const main = $("main"); main.textContent = ""; return h("div", "page", null, main); }
  // Charge une page : si on a changé d'onglet entre-temps, la réponse est oubliée
  async function charge(path, dessine) {
    const p = page(), gen = S.gen;
    h("div", "empty", "Chargement…", p);
    try { const j = await api(path); if (gen !== S.gen) return; p.textContent = ""; dessine(p, j); }
    catch (e) { if (gen === S.gen && S.token) { p.textContent = ""; rate(p, e); } }
  }
  function rate(p, e) { const c = h("div", "empty", e.message, p); h("br", null, null, c); btn("Réessayer", "sm", render, c); }
  function card(parent, title, sub) {
    const c = h("section", "card", null, parent);
    if (title) { const head = h("div", "card-head", null, c), d = h("div", null, null, head); h("h3", null, title, d); if (sub) h("p", null, sub, d); c.head = head; }
    return c;
  }
  const vide = (parent, text) => h("div", "empty", text, parent);
  function tuiles(parent, L2) { const t = h("div", "tiles", null, parent); L2.forEach(([a, b, c]) => { const x = h("div", "tile", null, t); h("div", "label", a, x); h("div", "value", b, x); if (c) h("div", "sub", c, x); }); }
  function jauge(parent, fait, max, gauche, droite) {
    const m = h("div", "meter", null, parent), t = h("div", "meter-track", null, m), p = pct(fait, max), f = h("div", "meter-fill" + (p >= 100 ? " bad" : p >= 80 ? " warn" : ""), null, t), l = h("div", "meter-legend", null, m);
    t.setAttribute("role", "img"); t.setAttribute("aria-label", `${gauche}, ${p} %`);
    f.style.width = p + "%";
    h("span", null, gauche, l); h("span", null, droite || p + " %", l);
  }
  function bandeau(parent, ton, titre, texte, icone, clic) {
    const b = h("div", "banner " + ton, null, parent), i = svgIcon(icone, b), d = h("div", null, null, b);
    i.setAttribute("class", "icon");
    h("span", null, titre, d); h("small", null, texte, d);
    if (clic) { b.style.cursor = "pointer"; b.addEventListener("click", clic); }
  }
  const ALERTE = "M12 3l10 18H2zM12 10v5M12 18v.5", RONDOK = "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8 12.5l3 3 5-6";
  function seg(parent, items, current, onPick, cls) {
    const s = h("div", cls || "seg", null, parent), puce = !!cls;
    items.forEach(([key, label]) => {
      const b = h("button", puce ? "chip" : null, label, s);
      b.type = "button";
      b.setAttribute(puce ? "aria-pressed" : "aria-selected", key === current ? "true" : "false");
      if (!puce) b.setAttribute("role", "tab");
      b.addEventListener("click", () => onPick(key));
    });
    if (!puce) s.setAttribute("role", "tablist");
    return s;
  }
  const chips = (p, items, cur, pick) => seg(p, items, cur, pick, "chips");
  function table(parent, tetes, lignes) {
    const w = h("div", "scroll-x", null, parent), t = h("table", "dtable", null, w), hr = h("tr", null, null, h("thead", null, null, t)), tb = h("tbody", null, null, t);
    tetes.forEach(x => h("th", null, x, hr));
    lignes.forEach(l => { const tr = h("tr", null, null, tb); l.forEach(c => h("td", null, c, tr)); });
  }

  // ------------------------------------------------------------------ ACCUEIL
  function argentCarte(p, a) {
    const c = card(p), g = h("div", "two", null, c);
    const un = h("div", null, null, g), deux = h("div", null, null, g);
    h("div", "muted small", "Dépensé aujourd'hui", un); h("div", "hero", gros(a.jour), un);
    jauge(un, a.jour, a.plafond_jour, `Budget du jour : ${gros(a.plafond_jour)}`);
    h("div", "muted small", "Dépensé ce mois-ci", deux); h("div", "hero", gros(a.mois), deux);
    jauge(deux, a.mois, a.plafond_mois, `Budget du mois : ${gros(a.plafond_mois)}`);
    h("p", "note", `À ce rythme, le mois finira vers ${gros(a.prevision_mois)}.`, c);
    return c;
  }
  function etatIa(i) { return !i.cle ? ["Clé absente", "bad"] : i.pause ? ["En pause", "off"] : i.panne ? ["En panne", "bad"] : ["Marche", ""]; }
  function pageAccueil() {
    const p = page(), o = S.accueil;
    if (!o) { vide(p, "Chargement…"); return; }
    const a = o.argent, t = o.aujourdhui, y = o.hier, at = o.a_traiter;
    if (a.arret) bandeau(p, "bad", "Budget atteint : les IA sont arrêtées", "Elles reviennent demain, ou dès que tu montes le budget.", ALERTE, () => aller("limites"));
    else if (a.economie) bandeau(p, "warn", "Mode économie", `${Math.round(a.prudence * 100)} % du budget du jour est utilisé : tout le monde est en effort Faible.`, ALERTE, () => aller("limites"));
    o.ias.filter(i => !i.cle || i.panne).forEach(i => bandeau(p, "bad", `${i.nom} ne répond pas`, i.cle ? `${i.nom} est en panne chez son fournisseur. Le serveur réessaie tout seul.` : "Sa clé manque dans le fichier .env du serveur.", ALERTE));
    if (at.signalements + at.messages) bandeau(p, "warn", "À regarder", [at.signalements && s_(at.signalements, "signalement"), at.messages && `${s_(at.messages, "message")} de personnes suspendues`].filter(Boolean).join(" et "), "M4 21V4h12l-2 4 2 4H4", () => aller("gestion", "mod"));
    argentCarte(p, a);
    const hier = (x, f) => `Hier : ${(f || nombre)(x)}`;
    tuiles(p, [["Demandes", nombre(t.demandes), hier(y.demandes)], ["Personnes", nombre(t.personnes), hier(y.personnes)], ["Images créées", nombre(t.images), hier(y.images)], ["Erreurs", nombre(t.erreurs), hier(y.erreurs)]]);
    const c1 = card(p, "Demandes par heure", "Aujourd'hui, heure de Paris");
    NexoCharts.columns(h("div", null, null, c1), { title: "Demandes par heure", xTitle: "Heure", labels: o.heures.map((_, i) => i), series: [{ name: "Demandes", color: "--s1", values: o.heures }], fmtLabel: i => i + " h", fmtLong: i => `${i} h à ${i + 1} h` });
    const c2 = card(p, "Les IA", "Touche une IA pour la mettre en pause");
    o.ias.forEach(i => {
      const r = h("button", "ia", null, c2), sw = h("span", "swatch", null, r), m = h("span", "main", null, r), d = h("span", "side", null, r), [etat, ton] = etatIa(i);
      r.type = "button"; sw.style.background = iaCoul(i.id);
      const ti = h("span", "title", i.nom + " ", m), st = h("span", "state", null, ti);
      h("span", "dot " + ton, null, st).style.cssText = "display:inline-block;margin-right:6px"; st.appendChild(document.createTextNode(etat));
      h("div", "desc", (i.id === "secretaire" ? "En coulisse : résumés et traductions · " : i.id === "quyn" ? "En coulisse : regarde les images · " : "") + `${s_(i.demandes, "demande")}${i.ms ? ` · ${(i.ms / 1000).toLocaleString("fr-FR", { maximumFractionDigits: 1 })} s en moyenne` : ""}${i.erreurs ? ` · ${s_(i.erreurs, "erreur")}` : ""}`, m);
      h("b", null, usd(i.cout), d); d.appendChild(document.createTextNode("aujourd'hui"));
      r.addEventListener("click", () => ficheIa(i));
    });
    const c3 = card(p, "Les dernières nouvelles");
    if (S.events.length) S.events.slice(0, 5).forEach(e => evRow(e, c3)); else vide(c3, "Rien pour l'instant.");
    btn("Tout voir", "sm", () => aller("direct"), h("div", "actions", null, c3));
    h("p", "note", `Serveur NEXO ${o.version}, lancé ${ago(o.demarre)} · ${s_(o.comptes, "compte")} · ${s_(o.en_cours, "réponse")} en cours`, p);
  }
  function prixTexte(x) { return x.megapixel != null ? `${prix(x.megapixel)} par mégapixel` : `${prix(x.entree)} par million de tokens lus, ${prix(x.sortie)} écrits`; }
  function ficheIa(i) {
    openSheet(sh => {
      h("h3", null, i.nom, sh);
      const k = h("dl", "kv", null, sh), [etat] = etatIa(i);
      [["État", etat], ["Service", { groq: "Groq", deepseek: "DeepSeek", fal: "fal.ai" }[i.service] || i.service], ["Modèle", i.modele], ["Prix en ce moment", prixTexte(i.prix)], ["Aujourd'hui", `${s_(i.demandes, "demande")}, ${usd(i.cout)}`]].forEach(([a, b]) => { h("dt", null, a, k); h("dd", null, b, k); });
      const act = h("div", "actions", null, sh);
      if (i.id !== "secretaire") btn(i.pause ? "Remettre en marche" : "Mettre en pause", i.pause ? "primary" : "danger", async () => {
        if (await faire(`/ias/${i.id}`, "PUT", { pause: !i.pause }, i.pause ? `${i.nom} marche de nouveau` : `${i.nom} est en pause`)) { closeSheet(); chargeAccueil(); }
      }, act);
      btn("Fermer", "ghost", closeSheet, act);
      if (i.id !== "secretaire" && !i.pause) h("p", "note", i.id === "quyn" ? "En pause, ZÉPHYR et OXYGÈNE ne peuvent plus recevoir d'images. Le reste marche toujours." : "En pause, le site affiche « En pause pour le moment » et personne ne peut lui écrire.", sh);
    });
  }

  // ------------------------------------------------------------------ DÉPENSES
  const TACHES = { message: "Réponses aux messages", relecture: "Relecture en effort Élevé", correction: "Corrections du code", suite: "Suites de réponses trop longues", resume: "Résumés des discussions quittées", image: "Images créées", prompt: "Traduction des demandes d'images", regard: "Images regardées par QUYN", essai: "Essais de clés" };
  function pageDepenses() {
    charge(`/depenses?jours=${S.jours}`, (p, j) => {
      chips(p, [[7, "7 jours"], [30, "30 jours"], [90, "90 jours"]], S.jours, k => { S.jours = k; render(); });
      argentCarte(p, j.argent);
      const total = j.ias.reduce((a, x) => a + x.cout, 0), dem = j.ias.reduce((a, x) => a + x.demandes, 0);
      const c = card(p, "Dépenses par jour", `${usd(total)} sur ${S.jours} jours, ${s_(dem, "demande")}`);
      NexoCharts.columns(h("div", null, null, c), { title: "Dépenses par jour", xTitle: "Jour", left: 46, labels: j.jours.map(x => x.jour), fmtLabel: jourCourt, fmtLong: jourCourt, fmtV: usd,
        fmtY: v => v.toLocaleString("fr-FR", { maximumFractionDigits: 4 }) + " $", series: ORDRE.map(k => ({ name: iaNom(k), color: IAS[k][1], values: j.jours.map(x => x.ias[k] || 0) })).filter(s => s.values.some(Boolean)) });
      if (!total) { vide(c, "Aucune dépense sur cette période."); }
      const c2 = card(p, "Par IA", "La barre montre sa part des dépenses");
      j.ias.forEach(x => {
        const r = h("div", "ia", null, c2), sw = h("span", "swatch", null, r), m = h("div", "main", null, r), d = h("div", "side", null, r);
        sw.style.background = iaCoul(x.id);
        h("div", "title", x.nom, m);
        h("div", "desc", x.id === "elisa" ? s_(x.images, "image") : `${nombre(x.entree)} tokens lus, ${nombre(x.sortie)} écrits${x.economise > 0.0001 ? ` · ${usd(x.economise)} économisés grâce au cache` : ""}`, m);
        const b = h("div", null, null, h("div", "part", null, m)); b.style.width = pct(x.cout, total) + "%"; b.style.background = iaCoul(x.id);
        h("b", null, usd(x.cout), d); d.appendChild(document.createTextNode(pct(x.cout, total) + " %"));
      });
      if (!j.ias.length) vide(c2, "Rien pour l'instant.");
      const ef = j.ias.filter(x => Object.values(x.efforts).some(y => y.demandes));
      if (ef.length) {
        const c3 = card(p, "Ce que coûte une réponse", "En moyenne, selon l'effort");
        table(c3, ["IA", "Faible", "Moyen", "Élevé"], ef.map(x => [iaNom(x.id)].concat(Object.keys(EFFORT).map(e => { const y = x.efforts[e]; return y && y.demandes ? usd(y.cout / y.demandes) : "—"; }))));
      }
      const g = h("div", "grid2", null, p);
      const c4 = card(g, "À quoi sert l'argent");
      j.taches.forEach(x => { const r = h("div", "row", null, c4); h("div", "main", TACHES[x.tache] || x.tache, r); h("div", "side", usd(x.cout), r); });
      if (!j.taches.length) vide(c4, "Rien pour l'instant.");
      const c5 = card(g, "Comptes qui coûtent le plus");
      j.comptes.forEach(x => { const r = h("div", "row click", null, c5), m = h("div", "main", null, r); h("div", "title", x.pseudo, m); h("div", "desc", s_(x.demandes, "demande"), m); h("div", "side", usd(x.cout), r); r.addEventListener("click", () => ouvreCompte(x.id)); });
      if (!j.comptes.length) vide(c5, "Rien pour l'instant.");
      if (j.mois.length > 1) NexoCharts.columns(h("div", null, null, card(p, "Mois par mois")), { title: "Dépenses par mois", xTitle: "Mois", left: 46, labels: j.mois.map(x => x.mois), fmtLabel: moisCourt, fmtLong: moisCourt, fmtV: usd, fmtY: v => v.toLocaleString("fr-FR", { maximumFractionDigits: 2 }) + " $", series: [{ name: "Dépenses", color: "--s1", values: j.mois.map(x => x.cout) }] });
      const c6 = card(p, "Prix des API", "Pour 1 million de tokens, réglés dans reglages.py");
      table(c6, ["IA", "Lu", "Déjà lu", "Écrit"], j.prix.filter(x => x.prix.megapixel == null).flatMap(x => [[iaNom(x.id), prix(x.prix.entree), prix(x.prix.cache), prix(x.prix.sortie)]].concat(x.plein ? [[iaNom(x.id) + ", heures pleines", prix(x.plein.entree), prix(x.plein.cache), prix(x.plein.sortie)]] : [])));
      j.prix.filter(x => x.prix.megapixel != null).forEach(x => h("p", "note", `${iaNom(x.id)} : ${prix(x.prix.megapixel)} par mégapixel, donc le même prix en Faible, Moyen et Élevé. Une image fait un peu moins de 1 mégapixel.`, c6));
      h("p", "note", "Le total exact est sur les sites de Groq, DeepSeek et fal.ai. Ici, c'est calculé par ton serveur à partir des tokens qu'ils annoncent.", c6);
    });
  }

  // ------------------------------------------------------------------ LIMITES
  function pageLimites() { charge("/limites", dessineLimites); }
  function dessineLimites(p, j) {
    const v = j.valeurs, d = j.defaut, champs = {};
    const ligne = (c, k, nom, aide) => {
      const r = h("div", "lim", null, c), l = h("label", null, nom, r), i = h("input", "input", null, r);
      i.id = "lim-" + k; l.htmlFor = i.id; i.type = "text"; i.inputMode = k.startsWith("budget") ? "decimal" : "numeric"; i.autocomplete = "off"; i.value = nf.format(v[k]);
      h("small", null, aide + (v[k] !== d[k] ? ` (au départ : ${nf.format(d[k])})` : ""), r);
      champs[k] = i;
    };
    const enregistre = async (cles, b) => {
      const corps = {};
      for (const k of cles) {
        const t = champs[k].value.replace(/[\s\u00a0\u202f$]/g, "").replace(",", "."), n = Number(t);
        if (!t || !Number.isFinite(n)) { toast("Entre un nombre."); champs[k].focus(); return; }
        if (n !== v[k]) corps[k] = k.startsWith("budget") ? n : Math.round(n);
      }
      if (!Object.keys(corps).length) { toast("Rien n'a changé."); return; }
      b.disabled = true;
      const r = await faire("/limites", "PUT", corps, "Enregistré");
      b.disabled = false;
      if (r) { const p2 = page(); dessineLimites(p2, r); chargeAccueil(); }
    };
    const pied = (c, cles) => {
      const act = h("div", "actions", null, c), b = btn("Enregistrer", "primary", () => enregistre(cles, b), act);
      if (cles.some(k => v[k] !== d[k])) btn("Valeurs de départ", "ghost", async () => { const r = await faire("/limites", "PUT", Object.fromEntries(cles.map(k => [k, null])), "Valeurs de départ remises"); if (r) { const p2 = page(); dessineLimites(p2, r); chargeAccueil(); } }, act);
    };
    const c1 = card(p, "Budget, tout le monde réuni", "Le garde-fou : quand il est atteint, les IA s'arrêtent, même si quelqu'un contourne sa limite");
    jauge(c1, j.argent.jour, v.budget_jour, `Aujourd'hui : ${usd(j.argent.jour)}`); jauge(c1, j.argent.mois, v.budget_mois, `Ce mois-ci : ${usd(j.argent.mois)}`);
    h("div", null, null, c1).style.height = "8px";
    ligne(c1, "budget_jour", "Par jour, en $", "À 80 %, tout le monde passe en effort Faible. À 100 %, les IA s'arrêtent jusqu'à minuit.");
    ligne(c1, "budget_mois", "Par mois, en $", "À 100 %, les IA s'arrêtent jusqu'au mois prochain.");
    pied(c1, ["budget_jour", "budget_mois"]);
    const c2 = card(p, "Limites par personne et par jour", `Elles repartent à zéro à minuit, dans ${duree((j.revient - Date.now()) / 1000)}`);
    const pire = Object.values(j.pire_personne).reduce((a, b) => a + b, 0);
    ["zephyr", "oxygene"].forEach(k => ligne(c2, k, `${iaNom(k)}, en tokens`, `Au pire, une personne coûte ${usd(j.pire_personne[k])} par jour`));
    const cr = j.credits_image;
    ligne(c2, "elisa", "ELISA, en crédits", `Une image : ${cr.faible} en Faible, ${cr.moyen} en Moyen, ${cr.eleve} en Élevé. Au pire, ${usd(j.pire_personne.elisa)} par jour`);
    ligne(c2, "images", "Images envoyées", "Toutes les IA réunies");
    pied(c2, ["zephyr", "oxygene", "elisa", "images"]);
    h("p", "note", `Une personne qui utilise tout, partout, coûte au maximum ${usd(pire)} par jour. Le site affiche les nouvelles limites tout seul.`, c2);
    const c3 = card(p, "Où en sont les gens aujourd'hui");
    table(c3, ["IA", "Personnes", "Moyenne", "À la limite"], Object.keys(j.resume).map(k => [iaNom(k), nombre(j.resume[k].personnes), nombre(j.resume[k].moyenne), nombre(j.resume[k].finis)]));
    const c4 = card(p, "Proches de leur limite", "60 % ou plus");
    j.proches.forEach(x => { const r = h("div", "row click", null, c4), m = h("div", "main", null, r); h("div", "title", x.pseudo, m); jauge(m, x.utilise, x.max, `${iaNom(x.ia)} : ${nombre(x.utilise)} sur ${unite(x.ia, x.max)}`); r.addEventListener("click", () => ouvreCompte(x.compte)); });
    if (!j.proches.length) vide(c4, "Personne pour l'instant.");
    const a = j.anti_contournement, c5 = card(p, "Contre les tricheurs", "Réglé dans reglages.py"), k = h("dl", "kv", null, c5);
    [["Limites comptées", "par appareil, par compte et par connexion Internet, en même temps"], ["Nouveaux comptes", `tous ceux créés aujourd'hui sur une même connexion partagent ${s_(a.compte_du_jour, "limite")}`], ["Dès le lendemain", `une connexion a droit à ${s_(a.compte_ancien, "limite")}`],
      ["Créations", `${s_(a.comptes_reseau, "compte")} par connexion et ${s_(a.comptes_jour, "compte")} en tout, par jour`]].forEach(([x, y]) => { h("dt", null, x, k); h("dd", null, y, k); });
  }

  // ------------------------------------------------------------------ EN DIRECT
  const EV = {
    compte: ["Compte", "good", "M9 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM2 21a7 7 0 0 1 14 0M19 8v6M16 11h6"],
    signalement: ["Signalement", "warn", "M4 21V4h12l-2 4 2 4H4"],
    suspension: ["Suspension", "bad", "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM5.6 5.6l12.8 12.8"],
    chat: ["Message d'une personne suspendue", "warn", "M4 5h16v11H9l-5 4z"],
    avertissement: ["Avertissement envoyé", "warn", ALERTE],
    attaque: ["Trop de demandes", "bad", "M13 2L4 14h7l-1 8 9-12h-7z"],
    robot: ["Vérification anti-robot ratée", "bad", "M7 8h10v10H7zM12 8V4M9 12v1M15 12v1M4 12v3M20 12v3"],
    securite: ["Sécurité", "warn", "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"],
    panne: ["Panne", "bad", ALERTE],
    budget_fini: ["Budget atteint", "bad", ALERTE],
    budget_prudence: ["Budget", "warn", ALERTE],
    reglage: ["Réglage", "", "M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4"],
    annonce: ["Annonce publiée", "", "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM16 8a5 5 0 0 1 0 8"],
    like: ["J'aime", "good", "M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z"],
  };
  const GROUPES = { tout: ["Tout", null], comptes: ["Comptes", ["compte", "like"]], moderation: ["Modération", ["signalement", "suspension", "chat", "avertissement"]], securite: ["Sécurité", ["attaque", "robot", "securite"]], serveur: ["Serveur", ["panne", "budget_fini", "budget_prudence", "reglage", "annonce"]] };
  const PREVENIR = new Set(["signalement", "chat", "panne", "attaque", "budget_fini", "budget_prudence"]);
  function evRow(e, parent, neuf) {
    const [label, ton, icone] = EV[e.type] || [e.type, "", ALERTE], r = h("div", "ev" + (neuf ? " new" : ""), null, parent);
    svgIcon(icone, h("div", "ev-icon " + (ton ? "tone-" + ton : ""), null, r));
    const b = h("div", "main", null, r);
    h("div", "who", e.pseudo || label, b);
    h("div", "what", e.texte, b);
    h("div", "when", (e.pseudo ? label + " · " : "") + ago(e.ts), b);
    if (e.compte) { r.style.cursor = "pointer"; r.addEventListener("click", () => ouvreCompte(e.compte)); }
  }
  async function suivre() {
    if (suivre.occupe || !S.token) return;
    suivre.occupe = true;
    try {
      const premier = !S.lastId, j = await api("/events" + (premier ? "" : `?after_id=${S.lastId}`));
      S.aTraiter = j.a_traiter;
      if (j.evenements.length) {
        S.lastId = Math.max(S.lastId, j.evenements[0].id);
        S.events = j.evenements.concat(S.events).slice(0, 500);
        if (!premier) {
          if (S.page !== "direct") S.unseen += j.evenements.length;
          const g = j.evenements.find(e => PREVENIR.has(e.type));
          if (g && S.page !== "direct") toast(`${EV[g.type][0]} : ${g.texte}`.slice(0, 120));
        }
        if (S.page === "direct") pageDirect(new Set(premier ? [] : j.evenements.map(e => e.id)));
        else if (S.page === "accueil" && premier) pageAccueil();
      }
      badges();
    } catch (e) { /* affiché en haut */ } finally { suivre.occupe = false; }
  }
  function pageDirect(neufs) {
    const p = page(), g = GROUPES[S.filtre][1], L2 = S.events.filter(e => !g || g.includes(e.type));
    chips(p, Object.entries(GROUPES).map(([k, x]) => [k, x[0]]), S.filtre, k => { S.filtre = k; pageDirect(); });
    const c = card(p);
    L2.forEach(e => evRow(e, c, neufs instanceof Set && neufs.has(e.id)));
    if (!L2.length) vide(c, "Rien pour l'instant.");
    if (S.events.length >= 60 && !S.fini) btn("Voir plus ancien", "sm", async () => {
      const j = await faire(`/events?before_id=${S.events[S.events.length - 1].id}`);
      if (j) { S.events = S.events.concat(j.evenements); S.fini = j.evenements.length < 60; if (S.page === "direct") pageDirect(); }
    }, h("div", "actions", null, c));
    h("p", "note", "Le contenu des messages n'est jamais affiché ici : le serveur ne l'enregistre pas.", p);
  }

  // ------------------------------------------------------------------ COMPTES
  function avatar(a, parent) {
    const v = h("div", "avatar", null, parent);
    if (/^data:image\/(png|jpeg|webp);base64,/.test(a.avatar || "")) { const i = h("img", null, null, v); i.alt = ""; i.src = a.avatar; } else v.textContent = (a.pseudo || "?").trim().charAt(0).toUpperCase() || "?";
  }
  function pageComptes() {
    const p = page(), bar = h("div", "toolbar", null, p), i = h("input", "input", null, bar), tri = h("select", "input", null, bar), c = card(p);
    i.type = "search"; i.placeholder = "Pseudo"; i.value = S.q; i.setAttribute("aria-label", "Chercher un pseudo"); tri.setAttribute("aria-label", "Trier");
    [["recent", "Vus récemment"], ["nouveau", "Nouveaux"], ["cout", "Plus coûteux ce mois-ci"], ["messages", "Plus de messages"]].forEach(([k, l]) => { const o = h("option", null, l, tri); o.value = k; o.selected = k === S.tri; });
    let n = 0, tour = 0;
    async function liste(suite) {
      const t = ++tour;
      n = suite ? n + 1 : 0;
      try {
        const j = await api(`/accounts?q=${encodeURIComponent(S.q)}&tri=${S.tri}&page=${n}`);
        if (t !== tour) return;
        if (!suite) { c.textContent = ""; h("p", "muted small", s_(j.total, "compte"), c).style.margin = "0 0 4px"; } else c.lastChild.remove();
        j.comptes.forEach(a => {
          const r = h("div", "row click", null, c); avatar(a, r);
          const m = h("div", "main", null, r), ti = h("div", "title", a.pseudo + " ", m); if (a.ban) h("span", "state tone-bad", "Suspendu", ti);
          h("div", "desc", `${s_(a.messages, "message")} · vu ${ago(a.vu)}`, m);
          h("div", "side", usd(a.cout), r).title = "ce mois-ci";
          r.addEventListener("click", () => ouvreCompte(a.id));
        });
        if (!j.total) vide(c, S.q ? "Aucun pseudo ne correspond." : "Aucun compte pour l'instant.");
        if (j.suite) btn("Voir la suite", "sm", () => liste(true), h("div", "actions", null, c));
      } catch (e) { if (t === tour && !suite) { c.textContent = ""; vide(c, e.message); } }
    }
    let att = 0;
    i.addEventListener("input", () => { S.q = i.value.trim(); clearTimeout(att); att = setTimeout(() => liste(), 300); });
    tri.addEventListener("change", () => { S.tri = tri.value; liste(); });
    liste();
  }
  async function ouvreCompte(id) {
    const a = await faire(`/accounts/${id}`);
    if (!a) return;
    openSheet(sh => {
      const tete = h("div", "row", null, sh); avatar(a, tete);
      const m = h("div", "main", null, tete); h("h3", null, a.pseudo, m); h("div", "desc", `Compte n° ${a.id}, créé le ${quand(a.cree)}`, m);
      if (a.ban) bandeau(sh, "bad", a.ban.message, a.ban.fin > Date.now() + 3e11 ? "Suspendu pour toujours" : `Jusqu'au ${quand(a.ban.fin)}`, EV.suspension[2]);
      h("div", "section-title", "Aujourd'hui", sh);
      Object.entries(a.limites).forEach(([k, x]) => jauge(sh, x.utilise, x.max, `${k === "images" ? "Images envoyées" : iaNom(k)} : ${nombre(x.utilise)} sur ${unite(k, x.max)}`));
      h("div", "section-title", "Ce qu'il coûte, sur 30 jours", sh);
      NexoCharts.columns(h("div", null, null, sh), { title: "Coût par jour", xTitle: "Jour", left: 46, height: 140, labels: a.jours.map(x => x.jour), fmtLabel: jourCourt, fmtLong: jourCourt, fmtV: usd, fmtY: v => v.toLocaleString("fr-FR", { maximumFractionDigits: 4 }) + " $", series: [{ name: "Coût", color: "--s1", values: a.jours.map(x => x.cout) }] });
      const k = h("dl", "kv", null, sh);
      [["Coût total", usd(a.cout_total)], ["Messages", nombre(a.messages)], ["Par IA", a.ias.map(x => `${iaNom(x.ia)} ${usd(x.cout)}`).join(", ") || "rien"], ["Vu", ago(a.vu)], ["Appareils", nombre(a.appareils)], ["Même connexion", a.meme_reseau ? s_(a.meme_reseau, "autre compte").replace("autre comptes", "autres comptes") : "aucun autre compte"],
        ["Mémoire", a.dossiers ? s_(a.dossiers, "dossier") + " (contenu privé)" : "vide"], ["Suspensions", nombre(a.bans)]].forEach(([x, y]) => { h("dt", null, x, k); h("dd", null, y, k); });
      const act = h("div", "actions", null, sh), fini = () => { closeSheet(); if (S.page !== "accueil") render(); chargeAccueil(); };
      btn("Avertir", "", () => ecrire(`Avertir ${a.pseudo}`, "Le message s'affiche sur son écran.", 300, "Envoyer", t => faire(`/accounts/${a.id}/warn`, "POST", { texte: t }, "Avertissement envoyé")), act);
      btn("Rendre ses limites", "", async () => { if (await faire(`/accounts/${a.id}/rendre`, "POST", {}, "Sa journée repart à zéro")) fini(); }, act);
      if (a.ban) btn("Lever la suspension", "", async () => { if (await faire(`/bans/${a.ban.id}/lift`, "POST", {}, "Suspension levée")) fini(); }, act);
      else btn("Suspendre", "danger", () => suspendre(a, fini), act);
      btn("Supprimer", "danger", () => confirmer(`Supprimer ${a.pseudo} ?`, "Son compte, sa mémoire et ses discussions sont effacés, sur le serveur et sur son appareil. C'est définitif.", "Supprimer", async () => { if (await faire(`/accounts/${a.id}/delete`, "POST", {}, "Compte supprimé")) fini(); }), act);
    });
  }

  // ------------------------------------------------------------------ fenêtres du bas
  function openSheet(build) {
    closeSheet();
    const avant = document.activeElement, bg = h("div", "sheet-bg", null, $("sheet-root")), sh = h("div", "sheet", null, bg);
    sh.setAttribute("role", "dialog"); sh.setAttribute("aria-modal", "true"); sh.tabIndex = -1;
    h("div", "grip", null, sh);
    bg.addEventListener("click", e => { if (e.target === bg) closeSheet(); });
    document.addEventListener("keydown", escClose);
    closeSheet.retour = avant;
    build(sh);
    if (!sh.contains(document.activeElement)) sh.focus({ preventScroll: true });
  }
  function escClose(e) { if (e.key === "Escape") closeSheet(); }
  function closeSheet() { $("sheet-root").textContent = ""; document.removeEventListener("keydown", escClose); if (closeSheet.retour && closeSheet.retour.isConnected) closeSheet.retour.focus({ preventScroll: true }); closeSheet.retour = null; }
  function confirmer(titre, texte, ok, action) {
    openSheet(sh => { h("h3", null, titre, sh); h("p", "muted", texte, sh); const act = h("div", "actions", null, sh), b = btn(ok, "danger", async () => { b.disabled = true; await action(); b.disabled = false; }, act); btn("Annuler", "ghost", closeSheet, act); });
  }
  function ecrire(titre, aide, max, ok, action, depart) {
    openSheet(sh => {
      h("h3", null, titre, sh); h("p", "muted small", aide, sh);
      const t = h("textarea", "input", null, sh), act = h("div", "actions", null, sh);
      t.maxLength = max; t.value = depart || ""; t.setAttribute("aria-label", titre);
      if (max > 1000) t.style.minHeight = "50dvh";
      const b = btn(ok, "primary", async () => { if (!t.value.trim()) return; b.disabled = true; if (await action(t.value.trim())) closeSheet(); b.disabled = false; }, act);
      btn("Annuler", "ghost", closeSheet, act);
      if (max <= 1000) t.focus();
    });
  }
  function suspendre(a, fini) {
    openSheet(sh => {
      h("h3", null, `Suspendre ${a.pseudo}`, sh);
      const f = h("div", "field", null, sh), lb = h("label", null, "Durée", f), d = h("select", "input", null, f); d.id = "ban-duree"; lb.htmlFor = d.id;
      [[1, "1 heure"], [24, "24 heures"], [168, "7 jours"], [720, "30 jours"], [876000, "Pour toujours"]].forEach(([v, l]) => { const o = h("option", null, l, d); o.value = v; o.selected = v === 24; });
      const msg = field("Raison, affichée à la personne", { type: "text", maxLength: 200, placeholder: "Ex. : insultes dans les signalements" }, sh);
      const l = h("label", "check", null, sh), r = h("input", null, null, l); r.type = "checkbox"; l.appendChild(document.createTextNode("Bloquer aussi toute sa connexion Internet"));
      const act = h("div", "actions", null, sh), b = btn("Suspendre", "danger", async () => { b.disabled = true; if (await faire(`/accounts/${a.id}/ban`, "POST", { heures: Number(d.value), message: msg.value.trim(), reseau: r.checked }, `${a.pseudo} est suspendu`)) fini(); b.disabled = false; }, act);
      btn("Annuler", "ghost", closeSheet, act);
    });
  }

  // ------------------------------------------------------------------ GESTION
  function pageGestion() {
    const onglets = { mod: ["Modération", gestionMod], ann: ["Annonces", gestionAnn], txt: ["Consignes", gestionTxt], sec: ["Sécurité", gestionSec] };
    const p = page(), gen = S.gen;
    seg(p, Object.entries(onglets).map(([k, x]) => [k, x[0]]), S.gestion, k => { S.gestion = k; render(); });
    const z = h("div", "page", null, p);
    vide(z, "Chargement…");
    onglets[S.gestion][1](() => { if (gen !== S.gen) throw new ApiError(0, { message: "" }); z.textContent = ""; return z; }).catch(e => { if (gen === S.gen && S.token) { z.textContent = ""; rate(z, e); } });
  }
  const MOTIFS = { "bug-interface": "Bug de l'interface", "bug-ia": "Bug d'une IA", discrimination: "Discrimination", violation: "Violation des règles", donnees: "Données personnelles", discussion: "Une discussion" };
  async function gestionMod(zone) {
    const [s, b] = await Promise.all([api("/reports"), api("/bans")]), z = zone();
    const c = card(z, "Signalements", "Ce que les gens envoient avec « Un problème ? »");
    s.signalements.forEach(x => {
      const r = h("div", "ev", null, c), m = h("div", "main", null, r);
      h("div", "who", MOTIFS[x.motif] || x.motif, m); h("div", "what", x.texte, m).style.whiteSpace = "pre-wrap"; h("div", "when", `${x.pseudo || "Sans compte"} · ${ago(x.ts)}`, m);
      const act = h("div", "actions", null, m);
      btn("C'est réglé", "sm", async () => { if (await faire(`/reports/${x.id}/resolve`, "POST", {}, "Classé")) { render(); chargeAccueil(); } }, act);
      if (x.compte) btn("Voir le compte", "sm ghost", () => ouvreCompte(x.compte), act);
    });
    if (!s.signalements.length) vide(c, "Aucun signalement à traiter.");
    const c2 = card(z, "Suspensions en cours");
    b.bans.forEach(x => {
      const r = h("div", "ev", null, c2), m = h("div", "main", null, r), toujours = x.fin > Date.now() + 3e11;
      h("div", "who", x.pseudo || "Sans compte", m);
      h("div", "what", `${x.message} · ${toujours ? "pour toujours" : "encore " + duree((x.fin - Date.now()) / 1000)}${x.auto ? " · automatique" : ""}${x.reseau ? " · toute la connexion" : ""}`, m);
      x.chat.forEach(y => { const u = h("div", "bubble " + (y.qui === "admin" ? "admin" : "user"), y.texte, m); h("small", null, ago(y.ts), u); });
      const act = h("div", "actions", null, m);
      btn("Répondre", "sm", () => ecrire(`Répondre à ${x.pseudo || "cette personne"}`, "Elle verra ta réponse sur l'écran de suspension.", 500, "Envoyer", async t => { const ok = await faire(`/bans/${x.id}/chat`, "POST", { texte: t }, "Réponse envoyée"); if (ok) { render(); chargeAccueil(); } return ok; }), act);
      btn("Lever", "sm ghost", async () => { if (await faire(`/bans/${x.id}/lift`, "POST", {}, "Suspension levée")) { render(); chargeAccueil(); } }, act);
    });
    if (!b.bans.length) vide(c2, "Personne n'est suspendu.");
  }
  async function reduireImage(f) {                       // la photo est réduite ici : elle part plus vite, et sans sa position GPS
    const b = await createImageBitmap(f), k = Math.min(1, 1000 / Math.max(b.width, b.height)), cv = document.createElement("canvas");
    cv.width = Math.round(b.width * k); cv.height = Math.round(b.height * k);
    cv.getContext("2d").drawImage(b, 0, 0, cv.width, cv.height);
    return cv.toDataURL("image/jpeg", .85);
  }
  async function gestionAnn(zone, deja) {
    const j = deja || await api("/annonces"), z = zone(), c = card(z, "Nouvelle annonce", "Elle s'affiche une fois à chaque personne. La précédente est remplacée.");
    const ti = field("Titre", { type: "text", maxLength: 80 }, c), f = h("div", "field", null, c), lb = h("label", null, "Texte", f), te = h("textarea", "input", null, f); te.id = "ann-texte"; lb.htmlFor = te.id; te.maxLength = 1500;
    const im = field("Image (facultatif)", { type: "file", accept: "image/png,image/jpeg,image/webp" }, c), act = h("div", "actions", null, c);
    const b = btn("Publier", "primary", async () => {
      if (!ti.value.trim() || !te.value.trim()) { toast("Il faut un titre et un texte."); return; }
      b.disabled = true;
      let image; try { image = im.files[0] ? await reduireImage(im.files[0]) : undefined; } catch (e) { toast("Cette image ne s'ouvre pas."); b.disabled = false; return; }
      if (await faire("/annonces", "POST", { titre: ti.value.trim(), texte: te.value.trim(), image }, "Annonce publiée")) render();
      b.disabled = false;
    }, act);
    const c2 = card(z, "Annonces");
    j.annonces.forEach(x => {
      const r = h("div", "ev", null, c2), m = h("div", "main", null, r), w = h("div", "who", x.titre + " ", m); if (x.active) h("span", "state tone-good", "Affichée", w);
      h("div", "what", x.texte, m).style.whiteSpace = "pre-wrap";
      if (/^data:image\//.test(x.image || "")) { const g = h("img", "ann-img", null, m); g.alt = ""; g.src = x.image; }
      h("div", "when", `${ago(x.ts)} · ${s_(x.vues, "vue")}`, m);
      const a2 = h("div", "actions", null, m);
      btn(x.active ? "Masquer" : "Afficher", "sm", async () => { if (await faire(`/annonces/${x.id}`, "PUT", { active: !x.active })) render(); }, a2);
      if (x.vues) btn("Qui l'a vue", "sm ghost", async () => { const v = await faire(`/annonces/${x.id}/views`); if (v) openSheet(sh => { h("h3", null, "Qui l'a vue", sh); v.vues.forEach(y => { const q = h("div", "row", null, sh); h("div", "main", y.pseudo || "Sans compte", q); h("div", "side", ago(y.ts), q); }); }); }, a2);
      btn("Effacer", "sm ghost", () => confirmer("Effacer cette annonce ?", x.titre, "Effacer", async () => { if (await faire(`/annonces/${x.id}`, "DELETE", undefined, "Annonce effacée")) { closeSheet(); render(); } }), a2);
    });
    if (!j.annonces.length) vide(c2, "Aucune annonce.");
  }
  async function gestionTxt(zone) {
    const j = await api("/prompts"), z = zone(), c = card(z, "Les consignes des IA", "Ce que chaque IA lit avant de répondre. Un changement marche tout de suite.");
    j.prompts.forEach(x => {
      const r = h("div", "row click", null, c), m = h("div", "main", null, r), t = h("div", "title", x.nom + " ", m); if (x.change) h("span", "state", "Modifié", t);
      h("div", "desc", `${nombre(x.texte.length)} caractères`, m);
      r.addEventListener("click", () => {
        ecrire(x.nom, "Garde les mots entre accolades, comme {date} : le serveur les remplace.", 16000, "Enregistrer", async t2 => { const ok = await faire(`/prompts/${x.id}`, "PUT", { texte: t2 }, "Consignes enregistrées"); if (ok) render(); return ok; }, x.texte);
        if (x.change) btn("Texte de départ", "ghost", async () => { if (await faire(`/prompts/${x.id}`, "DELETE", undefined, "Texte de départ remis")) { closeSheet(); render(); } }, document.querySelector(".sheet .actions"));
      });
    });
    const c2 = card(z, "Dossiers de connaissances", "L'IA voit seulement ces noms et ouvre celui qu'il lui faut. Ils sont dans le dossier connaissances/ du serveur.");
    j.dossiers.forEach(x => { const r = h("div", "row", null, c2); h("div", "main", x, r); });
  }
  async function gestionSec(zone) {
    const [s, d] = await Promise.all([api("/security"), api("/auth/appareils")]), z = zone();
    tuiles(z, [["Demandes refusées", nombre(Object.values(s.refuses).reduce((a, b) => a + b, 0)), "depuis le lancement"], ["Attaques", nombre(s.attaques_7j), "sur 7 jours"], ["Suspensions", nombre(s.suspensions_7j), "sur 7 jours"], ["Robots bloqués", nombre(s.robots), "en ce moment"]]);
    const c = card(z, "Connexions ignorées", "Elles ont envoyé beaucoup trop de demandes. Leur adresse n'est pas connue, seulement son empreinte.");
    s.prison.forEach(x => { const r = h("div", "row", null, c); h("div", "main", `Empreinte ${x.reseau}`, r); h("div", "side", `encore ${duree(x.reste_s)}`, r); });
    if (!s.prison.length) vide(c, "Aucune."); else btn("Tout libérer", "sm", async () => { if (await faire("/security/liberer", "POST", {}, "Libérées")) render(); }, h("div", "actions", null, c));
    const c2 = card(z, "Tes appareils", "Ils peuvent ouvrir Analytique avec ton premier code");
    d.appareils.forEach(x => {
      const r = h("div", "row", null, c2), m = h("div", "main", null, r); h("div", "title", x.nom + (x.moi ? " (celui-ci)" : ""), m); h("div", "desc", `Vu ${ago(x.vu)}`, m);
      if (!x.moi) btn("Oublier", "sm", async () => { if (await faire(`/auth/appareils/${x.id}`, "DELETE", undefined, "Appareil oublié")) render(); }, r);
    });
    const c3 = card(z, "Serveur"), k = h("dl", "kv", null, c3), sv = s.sauvegarde;
    [["Base de données", `${nf.format(s.base_mo)} Mo`], ["Dernière copie", sv ? (typeof sv === "number" ? ago(sv) : typeof sv === "string" ? sv : sv.ts ? ago(sv.ts) : "faite") : "la première sera faite cette nuit"]].forEach(([x, y]) => { h("dt", null, x, k); h("dd", null, y, k); });
    const c4 = card(z, `Ton compte : ${S.name || "administrateur"}`), act = h("div", "actions", null, c4);
    btn("Changer mes codes", "", changerCodes, act);
    btn("Verrouiller", "", () => lock("Verrouillé."), act);
    btn("Se déconnecter et oublier cet appareil", "ghost", () => lock("Cet appareil est oublié.", true), act);
  }
  function changerCodes() {
    openSheet(sh => {
      h("h3", null, "Changer tes 3 codes", sh); h("p", "muted small", "Tes autres appareils devront refaire les 3 passages.", sh);
      const a = [1, 2, 3].map(n => field(`Code actuel ${n}`, {}, sh)), b = [1, 2, 3].map(n => field(`Nouveau code ${n}`, { type: "text" }, sh)), err = h("div", "error-text", null, sh), act = h("div", "actions", null, sh);
      const ok = btn("Changer", "primary", async () => {
        const codes = b.map(i => i.value.trim());
        if (codes.some(c => c.length < L.min)) { err.textContent = `Chaque code doit avoir ${L.min} caractères ou plus.`; return; }
        ok.disabled = true;
        try { await api("/auth/changer", "POST", { anciens: a.map(i => i.value.trim()), codes }); toast("Codes changés : note-les bien"); closeSheet(); render(); } catch (e) { err.textContent = e.message; }
        ok.disabled = false;
      }, act);
      btn("Annuler", "ghost", closeSheet, act);
    });
  }

  // ------------------------------------------------------------------ départ
  let avant = null;
  try { avant = JSON.parse(sessionStorage.getItem(SESSION) || "null"); } catch (e) { /* rien */ }
  if (avant && avant.t && Date.now() - avant.vu < ABSENCE) { S.url = stored().url || "https://api.nexoagi.fr"; S.token = avant.t; S.name = avant.n || ""; startApp(); }
  else start();
  let largeur = window.innerWidth, rt = 0;
  window.addEventListener("resize", () => { if (window.innerWidth === largeur) return; largeur = window.innerWidth; clearTimeout(rt); rt = setTimeout(() => { if (S.token && !$("sheet-root").firstChild && ["accueil", "depenses"].includes(S.page)) render(); }, 250); });
})();
