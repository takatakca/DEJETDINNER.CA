# État au 10 décembre 2026

NON FINALISÉ. Le domaine canonique renvoie NXDOMAIN. Le serveur Node compilé, TypeScript et 285 tests locaux sont vérifiés. Quatorze tests dépendant de PostgreSQL ont été ignorés en local. Les résultats de la CI, les essais navigateur et les prochaines actions sont dans le [journal de la PR nº 1](https://github.com/takatakca/DEJETDINNER.CA/pull/1) et dans [la passation](AGENT_HANDOFF.md).

# État du projet (2026-12-09) — vérifié

**Vérifié en direct** (dépendances verrouillées `bun install --frozen-lockfile`) : `tsc` **0 erreur** (les 45 erreurs vues plus tôt venaient d'un `npm install` local avec @tanstack/react-start 1.170.1 au lieu de 1.168.32 du lockfile ; la CI ne les voyait pas) ; vitest 275 réussis / 14 ignorés / 0 échec ; `vite build` OK ; ESLint 0 erreur (21 avertissements hérités) ; CI GitHub verte sur la PR #1.

**Existe** : clone complet rebrandé, marque « dejeuner » par défaut, 2 cuisines (NDG, Saint-Léonard), menu limité aux plats Déjeuner (prix et photos Clover), offres, logo-texte, métadonnées/SEO/manifeste/pages légales sans PPP, tenant PostgreSQL par défaut `dejeunermontreal`, aucune publication sociale inventée.

**Règle de prix** : le site affiche les prix Clover (prix en succursale). Les multiplicateurs ×1,20 (livraison) et ×1,15 (ramassage DoorDash) du fichier maître s'appliquent aux **marchés tiers** (Uber/DoorDash), pas à ce site : non implémentés ici. Suppléments DUO +2,50 $ / TRIO +5 $ / COMBO +7 $ : portés par les groupes de modificateurs Clover (données déjà synchronisées) et désormais verrouillés par un test (`src/lib/__tests__/supplements.test.ts`). Analyse concurrent : docs/COMPETITOR_ANALYSIS.md.

**NON vérifié / non fonctionnel (dépend de Matt)** : domaine, déploiement Coolify, PostgreSQL de production, identifiants Clover LIVE (aucun paiement réel testé), vrai logo, vraies photos, liens Google/réseaux/livraison.

Noms internes hérités laissés volontairement (renommer casserait les migrations) : schéma `ppp`, rôle `ppp_app`, variable `PPP_TENANT_ID`, identifiants de code `PPP*`.
