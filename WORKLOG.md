2026-12-26 | Claude C6 | claude/c6-audit-minimatch → PR | done, non déployé | typescript-eslint 8.77.0 : 2 alertes minimatch modérées (dev) → 0 ; build, tsc, lint, 308/308 avec PostgreSQL 16 en local | fusion après CI verte ; aucun déploiement
2026-12-26 | Claude (lane Claude) | claude/deps-audit-20261226 → PR | done, non déployé | Dépendances : alerte haute zod corrigée (^4.6.7, aucun import direct), vitest 5.1.2 ; restent 2 modérées minimatch (dev). Build, typecheck, lint, tests, SQL + 14 tests PostgreSQL 16 en local. CI non lancée [skip ci] | rien côté dépendances
2026-12-25 | Claude (mission Matt) | claude/search-highlight-20261225 → PR | fusion, aucun déploiement | Surlignage de recherche décalé corrigé + 4 tests | rien à faire côté code

2026-12-25 | KLEAN | klean/xss-qx66-20261225 → PR | PR ouverte | Correctif XSS GHSA-qx66-fv34-fjm8 (react-start 1.168.60) | CI puis fusion; aucun déploiement fait

2026-12-20 | Codex | clone-pppmtl-2026-12-14 → PR #2 | brouillon | Annuaire public de 67 centres intégré au site Déjeuner de #1 avec compte 5 en attente | CI de l’arbre exact à suivre.

# WORKLOG — Déjeuner Montréal (DEJETDINNER.CA)

Signé : Taktak.

2026-12-16 | Claude | claude/site-statique-dejeuner-montreal → PR #1 | PR #1 (brouillon) | Test de portée du menu (12 plats) src/lib/__tests__/menu-scope.test.ts ; aucune preuve LIVE (domaine non acheté) | Matt/opérateur : voir docs/TASK_QUEUE.md

2026-12-10 | Codex | claude/site-statique-dejeuner-montreal → PR #1 | NON FINALISÉ | Reprise au SHA 7d3c91a. FAQ, soutien, suivi, alerte antifraude, référencement des deux succursales et icônes corrigés. La recherche du panier et la recherche globale sont désormais limitées aux plats disponibles de la marque. Build Node, TypeScript et 285 tests réussis. Domaine canonique NXDOMAIN et cible de déploiement en attente. Les formulaires d’infolettre inactifs et les liens de répertoires sans adresse ont été retirés. Contrastes corrigés sur les pages de commande et d’aide. Passation dans docs/AGENT_HANDOFF.md et dans la discussion de la PR nº 1.

2026-12-10 | Claude | claude/site-statique-dejeuner-montreal → PR #1 | PR #1 (brouillon), CI à confirmer | COMBO +7 $ retiré des frites (plats principaux seulement) + test | Matt : domaine, Coolify, PostgreSQL, Clover LIVE, logo/photos, allergènes, alerte fraude, CP Hochelaga

2026-12-10 | Claude | claude/site-statique-dejeuner-montreal → PR #1 | PR #1 (brouillon) | Analyse Chez Cora (docs/COMPETITOR_ANALYSIS.md) + test des suppléments DUO/TRIO/COMBO | Matt : domaine, Coolify, PostgreSQL, Clover LIVE, logo/photos, allergènes, alerte fraude, CP Hochelaga

2026-12-09 | Claude | claude/site-statique-dejeuner-montreal → PR #1 | PR #1 (brouillon), prêt à déployer côté code | tsc 0 erreur (lockfile bun), tests 275 verts, SEO/legal/tenant sans PPP | Matt : domaine, Coolify, PostgreSQL, Clover LIVE, logo/photos, alerte fraude, CP Hochelaga (docs/TASK_QUEUE.md)

2026-12-06 | Claude | claude/site-statique-dejeuner-montreal → PR #1 | PR #1 (brouillon), SHA 7b92475, CI verte | Clone pppmtl rebrandé Déjeuner Montréal : tests 275 verts, build OK | Matt : domaine, Clover LIVE, logo/photos ; voir docs/TASK_QUEUE.md

## 2026-12-06 — clone pppmtl finalisé (vérifié)

- Fait : copie pppmtl (db018e1) + rebrand (nom, logo-texte, textes, 2 cuisines, 11 h–23 h, 450-999-4999, menu limité aux plats Déjeuner, « breuvage » avec test), Hochelaga retiré des marques sœurs, tests 275/275, build OK.
- Analyse concurrent : pierrettepatates.com (illisible : robots.txt), order.online (erreur), labelleprovince.com (permission non accordée). Aucune donnée concurrente inventée ; à refaire avec une URL de Matt.
- Blocage : connecteur Google Drive déconnecté (reconnexion requise) : notes Drive non écrites.
- Reste : voir docs/TASK_QUEUE.md.

— Taktak


## 2026-12-05 — reprise et site statique

### AVANT — état lu (vérifié en direct)

- Dépôt `takatakca/DEJETDINNER.CA` : `main` à `a96e4ba2` (COMPANY-INFORMATION v3, 2026-10-31). 4 commits, 0 PR, 0 issue, 1 branche. Contenu : `README.md`, `COMPANY-INFORMATION.md`. Aucun site, aucun code, aucune CI.
- Drive (fichier maître « 00 », INDEX B) : dossier Drive de la marque `1acBGHlbVst902C4eYoMt2MoO5YzYuPD4` ; domaine `dejeunermontreal.ca` jamais commandé (R-93 : paiement = geste de Matt seulement) ; courriel de marque `ooeufdejeuner@gmail.com`. Les briefs de construction de site (issue nº 1) ont été déposés pour six autres marques, pas pour celle-ci.

### PENDANT — fait

- `site/` : page statique (HTML + CSS) avec uniquement les données canoniques : 3 emplacements, 11:00–23:00 tous les jours, 450-999-4999, courriel de marque, « Groupe TAKATAK », JSON-LD Restaurant ×3 (fondé 2019). Pas de WordPress, pas de base de données, pas de script externe, pas de traceur.
- `scripts/check.mjs` + `.github/workflows/check.yml` : contrôle automatique site + README contre `COMPANY-INFORMATION.md`.
- README : code postal Hochelaga corrigé (voir écart ci-dessous) et section « Site et contrôle ».

### APRÈS — vérifié

- `node scripts/check.mjs` : OK (il échouait avant la correction du README, donc il détecte bien l'écart).

### Écart de donnée — décision de Matt demandée

- Hochelaga, 3583 rue Sainte-Catherine E : le README disait **H1W 3E4**, le fichier maître v3 dit **H1W 2E6**. Règle du fichier maître : il tranche, la copie se corrige. Le README et le site utilisent donc H1W 2E6. **Matt : confirme ce code postal** (un seul des deux est exact) ; en cas d'erreur, corriger `COMPANY-INFORMATION.md` d'abord, puis le reste.

### BLOCAGES (ne dépendent pas de ce dépôt)

1. **Domaine `dejeunermontreal.ca`** : jamais commandé. Achat interdit à l'agent : Matt seul. Tant que ce n'est pas fait : pas de DNS, pas de mise en ligne, pas de courriel de domaine.
2. **Menu** : la règle est « catalogue maître v3 seulement ». Aucun menu propre à Déjeuner Montréal n'a été trouvé dans les sources lues ; aucun prix ni plat n'a été inventé. La page n'a donc pas de section menu. À brancher quand Matt indique la source du catalogue pour cette marque.
3. **Alerte fraude « appel en cours »** : le paquet est décrit comme prêt (18/18) dans le Drive, mais son texte exact n'a pas été retrouvé ; non inventé, donc absent de la page.
4. **Déploiement** : cible Coolify non définie pour cette marque ; rien n'a été déployé, aucun envoi externe. Si une base de données devient nécessaire : PostgreSQL sur Coolify seulement (MongoDB interdit).
5. **Pas de mode test** : la page ne contient aucun contenu fictif ; elle ne doit être publiée qu'avec le domaine réel et l'oui de Matt.

### PROCHAIN GESTE

Matt : (a) confirmer le code postal Hochelaga, (b) acheter `dejeunermontreal.ca` quand il le décide, (c) indiquer la source du menu et le texte de l'alerte fraude. Ensuite : brancher menu + alerte, fusionner la PR, déployer sur Coolify et vérifier en production.

— Taktak
