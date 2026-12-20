# Analyse d'un concurrent direct — Chez Cora (chezcora.com)

Concurrent choisi : **Chez Cora**, chaîne de déjeuners/dîners avec plusieurs restaurants à Montréal ; même créneau « déjeuner/dîner ». Source : page d'accueil publique consultée le 2026-12-10 (une seule page : rien au-delà n'est affirmé). Les sites de Pierrette Patates, order.online et La Belle Province n'ont pas pu être lus (robots.txt / refus).

## Ce que Cora offre (vu sur la page publique)
- Commande en ligne via un site de commande dédié, plus un site distinct pour le traiteur ; la page ne précise pas livraison vs ramassage.
- Menu en 15 catégories (œufs, omelettes, pancakes, gaufres, crêpes, pain doré, sandwichs, fruits, cassolettes, boissons…), **menu enfants**, **menu « P'tits prix »**, menus saisonniers.
- **Programme de fidélité** (points, offres exclusives, promotions ponctuelles), **cartes-cadeaux**, section « Offres & concours ».
- **Valeurs nutritives et allergènes** en PDF téléchargeables (fichiers allergènes distincts pour le Québec).
- Site FR + EN ; plus de 125 restaurants avec recherche par province/lieu, adresses, téléphones, liens de commande ; franchise, carrières, infolettre, blogue, recettes, produits d'épicerie.

## Comparaison avec Déjeuner Montréal
| Fonction | Cora | Déjeuner Montréal (ce site) |
|---|---|---|
| Commande en ligne ramassage/livraison | oui (site dédié) | panier local sur /order, Clover LIVE à certifier |
| Fidélité | oui | écran /rewards, attribution de points en production à certifier |
| Cartes-cadeaux | oui | écran présent, émission et utilisation en production à certifier |
| Offres | oui | oui (/offers) |
| FR + EN | oui | oui |
| Trouver un restaurant | recherche multi-provinces | 2 cuisines, adresses et heures |
| Menu enfants / « petits prix » | oui | **non** (aucune donnée Clover de ce type) |
| Allergènes / valeurs nutritives | PDF | **non** (aucune donnée vérifiée) |
| Menus saisonniers | oui | non |
| Infolettre / blogue | oui | non |
| Franchise / carrières | oui | retirés (non applicable) |

## Écarts utiles et décisions
1. **Allergènes** : atout clair de Cora. Non ajouté : aucune donnée allergènes vérifiée pour nos plats ; l'inventer serait dangereux. → À fournir par Matt (fiche allergènes réelle), puis page `/allergenes`.
2. **Menu « petits prix »** : à construire seulement à partir de vrais prix Clover ; retiré l'ancienne suggestion de recherche « combo à moins de 16 $ » (prix hérité de PPP, non vérifié pour cette marque).
3. **Supplements DUO/TRIO/COMBO** : codés comme règle testée (`src/lib/__tests__/supplements.test.ts`) : DUO +2,50 $ (breuvage seulement), TRIO +5 $, COMBO +7 $ sur chaque plat de la marque.
4. **Menu enfants, menus saisonniers, infolettre** : possibles plus tard, dépendent de contenu réel de Matt.
5. Le site indique 11 h–23 h tous les jours. La fiche d’un plat offre les suppléments admissibles. La commande directe reste à certifier en production.

## Résolu le 2026-12-10
Le supplément COMBO (+7 $) n'est plus offert sur les frites (un accompagnement) : règle « plats principaux seulement » appliquée dans `src/data/menu.ts` (`isSideDish`) et verrouillée par `src/lib/__tests__/supplements.test.ts`. Le TRIO reste offert sur les frites. Les données Clover ne sont pas modifiées : seule l'offre côté site change.

## Comparaison du 10 décembre 2026 — La Belle Province, 719 boulevard Décarie

La carte publique de cette succursale présente les burgers, frites et poutines, avec un choix entre ramassage et livraison. La page indiquait une indisponibilité lors de la consultation. Ces catégories recoupent le menu actuel de Déjeuner Montréal. Pour le client, l’écart prioritaire demeure l’accès à une adresse publique où consulter le menu et connaître la disponibilité avant de commander. La capacité de compléter une commande chez l’un ou l’autre restaurant n’a pas été mesurée.

[Carte publique de La Belle Province, Décarie](https://order.online/store/restaurant-la-belle-province-montr%C3%A9al-1764459)
