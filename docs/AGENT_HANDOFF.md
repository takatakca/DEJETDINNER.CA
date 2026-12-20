## Annuaire public des centres — 2026-12-20

L’arbre de [la PR nº 1 déjà fusionnée](https://github.com/takatakca/DEJETDINNER.CA/pull/1) fournit le site Déjeuner Montréal, son menu de marque, l’alerte antifraude et les parcours d’assistance. La PR nº 2 ajoute l’annuaire à ce site. Les 67 adresses proviennent [du document assaini du brouillon](https://github.com/takatakca/DEJETDINNER.CA/blob/52323655cb8e8ad0894878077366b669d7b9f733/.clone-bootstrap/locations-72.json). La section expose sept champs par centre et le compte des cinq attentes.

Le rendu React isolé conserve intégralement l’affichage des deux cuisines et leurs liens. Les workflows, tests de sécurité et fichiers de commande et de paiement sont repris de main. Le bootstrap d’origine reste dans l’historique du brouillon. La CI exacte est à suivre sur la PR nº 2.

— Codex

---

# Passation — Déjeuner Montréal

Branche : `claude/site-statique-dejeuner-montreal` (PR #1, brouillon). Voir `docs/PROJECT_STATUS.md` (état vérifié) et `docs/TASK_QUEUE.md`.

Points d'entrée : `src/config/brands.ts` (marque, cuisines, menu), `src/config/business.ts`, `src/config/locations.ts`, `src/lib/menu-repository.ts` (liste des plats de la marque), `src/data/menu.ts` (offres). Ne pas éditer `src/routeTree.gen.ts`.

## Relève du 10 décembre 2026

Reprise depuis `7d3c91a3508a26c2dc83be37bafa92abbb3e77ca`. Les correctifs sont publiés sur la PR nº 1. Le commentaire daté de la PR et le journal Drive donnent le SHA du correctif et le résultat de la CI.

FAQ, soutien et suivi corrigés quand aucun service de livraison tiers n’est configuré. Métadonnées, horaires structurés et fiches NDG et Saint-Léonard alignés. Le répertoire des marques et les icônes utilisent le symbole technique existant. L’alerte antifraude propre à la marque a été retrouvée puis intégrée aux écrans de compte, de commande et de reçu. Le comparatif local est dans `docs/COMPETITOR_ANALYSIS.md`.

Production non certifiée. Google Public DNS a répondu NXDOMAIN pour `dejeunermontreal.ca` et `dejeuner.ooeuf.ca`. La console Coolify n’a pas permis d’identifier une application de production de la marque. Confirmer d’abord le domaine détenu et l’application Coolify (service, branche, SHA et cible DNS). Comparer ces valeurs à la PR nº 1 avant tout routage. Vérifier ensuite TLS, version servie, parcours public et accès PostgreSQL/Clover autorisés. Les photos de cuisine, l’identité graphique officielle, les informations allergènes et les liens marchands confirmés restent dans `docs/TASK_QUEUE.md`.

[PR nº 1](https://github.com/takatakca/DEJETDINNER.CA/pull/1) · [Journal de reprise Drive](https://docs.google.com/document/d/1wZsXpyaKbfJZX8smuT4coTVypQUIgdCbIlqOn32mZZQ/edit)
