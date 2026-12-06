// Contrôle des données canoniques — Déjeuner Montréal.
// Compare site/ et README.md à COMPANY-INFORMATION.md (le fichier maître tranche).
// Aucune dépendance. Usage : node scripts/check.mjs
import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const racine = join(dirname(fileURLToPath(import.meta.url)), "..");
const lire = (p) => readFileSync(join(racine, p), "utf8");
const maitre = lire("COMPANY-INFORMATION.md");
const readme = lire("README.md");
const site = lire("site/index.html");

const erreurs = [];
const exiger = (ok, msg) => { if (!ok) erreurs.push(msg); };

// Adresses : lues dans le fichier maître, retrouvées partout ailleurs.
const adresses = [
  { nom: "NDG", rue: "6280 av. Somerled", cp: "H3X 2B6" },
  { nom: "Saint-Léonard", rue: "5839 rue Jean-Talon E", cp: "H1S 1M4" },
  { nom: "Hochelaga", rue: "3583 rue Sainte-Catherine E", cp: "H1W 2E6" },
];
for (const a of adresses) {
  exiger(maitre.includes(a.rue), `maître : rue absente (${a.nom})`);
  if (a.nom !== "Saint-Léonard") exiger(maitre.includes(a.cp), `maître : code postal ${a.cp} absent (${a.nom})`);
  exiger(site.includes(a.rue), `site : rue absente (${a.nom})`);
  exiger(site.includes(a.cp), `site : code postal ${a.cp} absent (${a.nom})`);
  exiger(readme.includes(a.rue), `README : rue absente (${a.nom})`);
  exiger(readme.includes(a.cp), `README : code postal ${a.cp} différent du maître (${a.nom})`);
}

// Téléphone, heures, courriel de marque.
exiger(maitre.includes("+1 450-999-4999"), "maître : téléphone absent");
exiger(site.includes("450-999-4999") && site.includes("+14509994999"), "site : téléphone absent");
exiger(maitre.includes("11:00 – 23:00"), "maître : heures absentes");
exiger(site.includes("11:00 à 23:00") || site.includes("11:00-23:00"), "site : heures 11:00–23:00 absentes");
exiger(!/16:00/.test(site) && !/(^|[^0-9])3:00/.test(site),"site : l'exception 16:00–3:00 est réservée à PPP NDG");
exiger(maitre.includes("ooeufdejeuner@gmail.com") && site.includes("ooeufdejeuner@gmail.com"), "courriel de marque absent");

// Année d'établissement : 2019 (règle générale ; 2025 = PPP NDG seulement).
exiger(site.includes('"foundingDate": "2019"') && !site.includes("2025"), "site : année d'établissement doit être 2019");

// Nom public vs entité légale (la légale reste hors des pages publiques).
exiger(site.includes("Groupe TAKATAK"), "site : nom public « Groupe TAKATAK » absent");
exiger(!site.includes("Quadro"), "site : entité légale Quadro à ne pas afficher hors documents légaux");

// Interdits.
exiger(!/24\s*\/\s*7|24h\/24/i.test(site), "site : « 24/7 » interdit");
const interdits = [/wordpress|wp-content|wp-json/i, /mongo/i];
for (const f of readdirSync(join(racine, "site"))) {
  const t = lire(`site/${f}`);
  for (const re of interdits) exiger(!re.test(t), `site/${f} : motif interdit ${re}`);
}

if (erreurs.length) {
  console.error("ÉCHEC :\n- " + erreurs.join("\n- "));
  process.exit(1);
}
console.log("OK — site et README conformes à COMPANY-INFORMATION.md");
