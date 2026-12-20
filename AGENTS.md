# AGENTS.md — Déjeuner Montréal (DEJETDINNER.CA)

Site de **Déjeuner Montréal**, cloné de la base de code `takatakca/pppmtl` (voir `docs/DECISIONS.md`). Notes signées Taktak.

## Règles du propriétaire (Matt) — toujours

- Aucun achat. Aucun envoi externe sans « oui » de Matt par item. **LIVE seulement, jamais de mode test.**
- Pas de WordPress. **MongoDB interdit** : PostgreSQL sur Coolify seulement.
- Données de CETTE marque seulement : téléphone **450-999-4999** partout ; NDG **6280 Somerled** (H3X 2B6) — O'Crêpe = 6284, autre marque ; Saint-Léonard **5839 Jean-Talon E** (H1S 1M4) ; Hochelaga **non publié** ; heures **11 h–23 h** tous les jours (16 h–3 h = PPP NDG seulement).
- Prix : menu maître v3 (livraison ×1,20 ; ramassage ×1,15 ; DUO +2,50 $ breuvage seulement ; TRIO +5 $ ; COMBO +7 $ plats principaux seulement). Mot **« breuvage »**, jamais « boisson ». Photos réelles seulement ; aucun prix dans les visuels ni les publications.
- Si bloqué : noter le blocage dans le dépôt et continuer.

## Avant de travailler

1. `head -40 WORKLOG.md` et les PR ouvertes ; si le même travail est `active`, continuer sa branche.
2. Lire `docs/AGENT_HANDOFF.md`, `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/DECISIONS.md`.
3. Ajouter une ligne `active` en tête de `WORKLOG.md` (format `YYYY-MM-DD | agent | branche → PR | statut | quoi | suite`) ; la mettre à jour avant d'arrêter.

## Technique

- Ne jamais éditer `src/routeTree.gen.ts` à la main (généré par `vite build`).
- Vérifier : `npx vitest run`, `npx tsc --noEmit -p .`, `npx vite build`.
- Ne jamais écrire d'identifiants de production dans le dépôt.
- Ne pas réécrire l'historique git publié.
