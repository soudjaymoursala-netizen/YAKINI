# YAKINI — Langues (architecture bilingue FR/EN)

Source Drive : `YAKINI_Langues.txt` (07_1 Site WEB / Docs IA / 02 - Docs Claude)

---

Mise à jour du 31 juillet 2026 — portée revue à la baisse par rapport à la version initiale de ce document (qui prévoyait trois langues intégrales). Décision actée avec le fondateur : le comorien n'est pas une langue de traduction intégrale du site, seulement une signature culturelle ponctuelle (voir `communication.md`, section 16). Ce document ne couvre donc que l'architecture FR/EN, réellement implémentée.

Le système bilingue est construit autour d'une architecture i18n professionnelle.

Toutes les chaînes de caractères du site sont externalisées dans un fichier de contenu structuré et typé (aucun texte en dur dans les composants) — voir `src/lib/content.ts` (`PageContent`) dans ce dépôt.

Les contenus sont disponibles en :

- Français (langue de référence)
- Anglais

Les URLs sont localisées :

- /fr
- /en

La langue choisie est mémorisée d'une navigation à l'autre au sein du site.

Le sélecteur de langue est visible dans l'en-tête, sur mobile comme sur desktop, et bascule instantanément sans rechargement complet perçu.

Le système reste conçu pour permettre l'ajout futur d'une langue supplémentaire sans modification majeure du code — mais aucune troisième langue n'est prévue au calendrier actuel.

Aucun texte n'est codé en dur dans les composants.

---

*Document lié : communication.md — Pour l'implémentation technique actuelle (routing, `Locale`/`LOCALES`/`DEFAULT_LOCALE`), voir le `CLAUDE.md` racine de ce dépôt, section i18n.*
