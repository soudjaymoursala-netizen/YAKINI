# YAKINI — Charte Informatique

Dossier source Drive : `00 - YAKINI Gouvernance et Politiques / 00_04_YAKINI Charte Informatique`
Version : 1.1, socle minimal solo (07/08/2026) — Responsable : CEO

## Note de portée

Yakini fonctionne aujourd'hui avec un seul collaborateur (le fondateur). Cette charte reste volontairement minimale — elle sera étoffée (postes de travail multiples, comptes collaborateurs, droits d'accès différenciés) au moment du premier recrutement. Voir `direction-generale/developpement-entreprise.md` pour la trajectoire de croissance.

---

## 1. Outils de référence actuels

- Hébergement site web : Cloudflare Workers (Workers Builds, déploiement automatique sur push vers `main`)
- Code source : GitHub (dépôt `soudjaymoursala-netizen/YAKINI`)
- Documents et gouvernance : Google Drive (structure YOS)
- Gestionnaire de paquets : Bun
- Assistant IA (structuration documentaire, rédaction, recherche) : outil de travail quotidien du fondateur — gouvernance et principes d'usage détaillés dans `charte-ia.md`, non dupliqués ici

## 2. Règles minimales

- Aucune information client confidentielle n'est stockée hors des espaces désignés (Drive YAKINI, dépôts privés).
- Les identifiants d'accès (Cloudflare, GitHub, Drive) ne sont partagés avec personne sans validation du CEO.
- Le fichier `bun.lock` ne doit jamais être édité manuellement — toujours régénéré via `bun install` (leçon apprise lors du développement du site, voir `site-marketing/site-suivi.md`).
- Toute nouvelle technologie adoptée pour un projet client est documentée avant mise en production.

## 3. À mettre en place au premier recrutement

- Comptes nominatifs par outil, droits d'accès par rôle
- Politique de mots de passe et gestionnaire de mots de passe partagé
- Procédure d'onboarding / offboarding informatique
- Registre des accès (qui a accès à quoi)

Ce document sera revu et complété à ce moment-là plutôt que d'anticiper des règles pour une équipe qui n'existe pas encore.

---

*Document lié : politique-securite.md, convention-documentaire.md, charte-ia.md, politique-cybersecurite.md, direction-generale/developpement-entreprise.md.*
