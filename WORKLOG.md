# WORKLOG — Déjeuner Montréal (DEJETDINNER.CA)

Signé : Taktak.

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
