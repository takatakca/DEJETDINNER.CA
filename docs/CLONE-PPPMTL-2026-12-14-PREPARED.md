# Clone pppmtl → DEJETDINNER.CA (Déjeuner & Dinner) — préparé 2026-12-14, approuvé Matt — Taktak

## 20 décembre 2026 — garde du répertoire cible

Le bootstrap construit désormais le candidat dans un répertoire temporaire voisin et termine les validations avant tout remplacement de la cible. `--check-only` exerce le générateur et conserve la cible octet pour octet. En cas d’échec pendant le remplacement, le script restaure les éléments sauvegardés et conserve la sauvegarde si le retour arrière échoue. `.git`, `README.md` et `COMPANY-INFORMATION.md` sont conservés.

Quatre tests locaux couvrent la validation seule, une entrée invalide, un échec injecté pendant le remplacement et un remplacement réussi sur des répertoires jetables. La validation seule a aussi réussi avec les fichiers pertinents des deux sources épinglées. Cette vérification porte sur le générateur de clone. La construction complète attend les workflows requis et une CI verte au SHA généré.

— signé Codex / TAKATAK

## Préparation du 14 décembre

- Source re-pinnée : `takatakca/pppmtl` main `a3fbf33ece369690876ec3c7f129208b0a2b6404` (healthz live pppmtl.com = même SHA) ; recette `takatakca/BMBD.CA` `f3d61954bb458e9a1d957f804b48da31f5c90d83`.
- Payload poussé sur `clone-pppmtl-2026-12-14` : `.clone-bootstrap/apply_clone.py` + `locations-72.json` assainies (67 confirmés affichés, 5 pending « à venir » sans adresse, aucune adresse inventée, aucune référence fiscale, aucun candidat) + `clone-bootstrap.yml.txt` + `ci.yml.txt`.
- Canoniques : 450-999-4999, livraison 5,00 $, menu/prix source intacts, marque par défaut `dejeuner`, domaine `dejeunermontreal.ca`. README + COMPANY-INFORMATION préservés byte-identiques par le script. Exclusions : QUADRO-HOLDINGS/, mobile/, workflows ppp seulement.
- Blocage vérifié en direct 2026-12-15 : créer `.github/workflows/*` via l'app GitHub du connecteur = 403 « Resource not accessible by integration » (permission workflows toujours absente malgré l'approbation). Aucun contournement, aucun paiement, aucun courriel, aucun domaine déplacé.
- Geste exact (session GitHub Matt, 2 fichiers, contenu = les .txt du payload) : créer `.github/workflows/ci.yml` puis `.github/workflows/clone-bootstrap.yml` sur cette branche — https://github.com/takatakca/DEJETDINNER.CA/new/clone-pppmtl-2026-12-14?filename=.github/workflows/clone-bootstrap.yml — le push du bootstrap déclenche le clone (binaires inclus), puis CI de la PR ; merger seulement CI verte, mergeable revérifié juste avant.
- Alternative durable : accorder « Workflows: Read and write » à l'app GitHub sur takatakca, puis Taktak crée les 2 fichiers et suit les runs.

— Taktak
