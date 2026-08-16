# YAKINI — Politique de Cybersécurité

Dossier source Drive : `00 - YAKINI Gouvernance et Politiques / 00_11_YAKINI Politique de Cybersécurité`
Version : 1.0, socle minimal solo (03/08/2026) — Responsable : CEO

## Périmètre

Aspects strictement numériques de la sécurité (accès, comptes, sauvegardes). Pour la sécurité de l'information au sens large (données terrain, confidentialité client), voir `politique-securite.md`.

---

## 1. Comptes et accès

- Authentification à deux facteurs activée sur les comptes critiques : Google (Drive), GitHub, Cloudflare.
- Aucun mot de passe réutilisé entre ces comptes.
- Les tokens/clés d'API (ex. déploiement Cloudflare) ne sont jamais commités dans le dépôt Git.

## 2. Site web et infrastructure

- En-têtes de sécurité déjà en place sur le site (HSTS, X-Frame-Options, Content-Security-Policy) — voir `site-marketing/site-suivi.md`, audit juillet 2026.
- Déploiement automatisé via Cloudflare Workers Builds sur push `main` : toute modification passe par le dépôt Git, jamais par une édition manuelle en production.

## 3. Sauvegardes

- Le code source est versionné sur GitHub (historique = sauvegarde de facto).
- Les documents de gouvernance et stratégiques sont sur Google Drive, avec l'historique de versions natif de Drive comme filet de sécurité minimal.

## 4. Limite actuelle assumée

Il n'existe pas encore de plan de reprise d'activité (PRA) formalisé, ni d'audit de cybersécurité externe. Proportionné à une structure d'une personne sans donnée client sensible stockée en volume à ce jour. À revoir dès la première mission impliquant des données sensibles à grande échelle (ex. secteur santé, données personnelles d'usagers) ou l'ouverture d'accès à un premier collaborateur.

---

*Document lié : politique-securite.md, charte-informatique.md.*
