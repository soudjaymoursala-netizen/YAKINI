> Source Drive : `Yakini_Site_Suivi.md` (07_1 Site WEB / Docs IA / 02 - Docs Claude). **Le plus directement pertinent pour ce dépôt** : changelog/tracking du site lui-même (décisions actées, structure des sections, audit juillet 2026, TODOs en attente). Snapshot de collecte : 03/08/2026 — vérifier l'état réel du dépôt (`src/routes/`, `src/lib/content.ts`) avant de considérer les TODOs de la section 6 comme toujours d'actualité.

---

# Site Yakini — Document de suivi

*Document vivant : à mettre à jour au fil des itérations. Toute décision actée sur le site va ici, pour que le contexte ne se perde pas d'une conversation à l'autre.*

---

## 1. Statut actuel

| | |
|---|---|
| **Version** | v3 — site React/TanStack Start, bilingue FR/EN, audité (technique, design, accessibilité, sécurité, légal) |
| **Dépôt** | https://github.com/soudjaymoursala-netizen/YAKINI (branche `main`) |
| **Hébergement** | Cloudflare Workers, via Workers Builds — déploiement automatique à chaque push sur `main` |
| **URL en ligne** | https://yakini.soudjaymoursala.workers.dev (provisoire, en attendant le nom de domaine) |
| **Slogan officiel** | « La fiabilité comme métier. L'excellence comme exigence. » — présent en Hero et en pied de page |

---

## 2. Décisions actées (ne pas rediscuter sans raison)

- **Bilingue FR/EN intégral**, comorien réservé à des touches culturelles ponctuelles (« Karibu », étymologie de Yakini) — pas de traduction ni de routage `/km` complet
- **Pas de photo réelle du fondateur** — badge typographique compact (initiales sur fond bronze plein), cohérent avec la charte graphique
- **Une seule page par langue** (single page, sections ancrées), navigation avec suivi de section active au défilement
- **Registre de communication** : vocabulaire de cabinet de conseil + terminologie qualité/validation issue du parcours du fondateur (audit, cause racine, protocole, CQV/CSV, ISO) — jamais d'anglicisme côté FR
- **Aucun délai d'engagement précis mentionné** (pas de "6 mois", pas de "1 an") — le délai dépend de chaque mission
- **Mentions légales** en pied de page, honnêtes sur le statut pré-immatriculation (responsabilité personnelle de Moursala Soudjay, pas de numéro d'entreprise inventé)

---

## 3. Structure du site (ordre actuel, pensé pour le lecteur)

| # | Section | Ancre | Contenu |
|---|---|---|---|
| 1 | Navigation | — | Logo, liens (suivi de section active), sélecteur FR/EN, CTA |
| 2 | Hero | `#contenu` | Slogan + accroche + signature visuelle (convergence Direction/Terrain) |
| 3 | Boussole | — | Citation : « Est-ce que ça répond vraiment au besoin de l'organisation — assez pour que ça dure ? » |
| 4 | **Secteurs** | `#secteurs` | Remonté ici volontairement — confirmation de pertinence avant le reste. Public/Privé, exemple concret par carte |
| 5 | Origine | `#origine` | Récit fondateur + trajectoire de croissance locale |
| 6 | Méthode | `#methode` | Les 5 phases (Discover→Excel, renommées en FR : Diagnostic/Optimisation/Déploiement/Pérennisation/Excellence) |
| 7 | Solutions | `#solutions` | Détail des 5 phases en cartes dépliables |
| 8 | Différenciation | `#difference` | 5 facteurs de différenciation |
| 9 | Expertise | `#expertise` | Bio fondateur détaillée (5+ ans, clients, audits FDA/ANSM/Swissmedic), certifications |
| 10 | FAQ | `#questions` | Objections traitées |
| 11 | Contact | `#contact` | CTA final |
| — | Footer | — | Slogan, tagline, mentions légales (dépliables) |

**Point de réflexion en cours (non tranché) :** fusionner Boussole dans le Hero, et/ou fusionner Méthode dans Solutions (redondance identifiée — les deux présentent les mêmes 5 phases).

---

## 4. Audit complet réalisé (juillet 2026)

Un audit multidisciplinaire complet a été conduit et entièrement corrigé :

| Domaine | Trouvailles principales |
|---|---|
| Technique | Erreur de typage TS corrigée ; lockfile bun regénéré proprement (bloquait tous les déploiements) |
| Sécurité | En-têtes HTTP complets (HSTS, X-Frame-Options...) + Content-Security-Policy |
| Accessibilité | **Bug critique** : sans JS, tout le contenu restait invisible (corrigé) ; contraste du bouton bronze sous le seuil WCAG AA (corrigé, nouveau ton dédié) ; lien d'évitement clavier ajouté |
| SEO | Image de partage Open Graph créée (absente), sitemap.xml ajouté |
| Légal | Mentions légales ajoutées (absentes) |
| Design | Puces mal ajustées → remplacées par liste texte ; carte fondateur retravaillée |

---

## 5. Journal des dernières décisions

| Sujet | Décision |
|---|---|
| Ordre des sections | Secteurs remonté juste après la Boussole |
| Registre de langue | Passage complet en vocabulaire cabinet de conseil + CQV/CSV, anglicismes retirés |
| Bio fondateur | Statut consultant clarifié (pas salarié Yakini), clients et audits réglementaires ajoutés |
| Slogan | Figé et officialisé, décliné sur Hero, footer, image de partage |

---

## 6. À faire / en attente

- [ ] Connecter un nom de domaine personnalisé (`yakini.com` / `.km`) — l'URL `.workers.dev` reste provisoire
- [ ] Définir l'adresse email réelle de contact (actuellement `contact@yakini.km`, à confirmer)
- [ ] Ajouter un lien WhatsApp — identifié comme un manque pour le marché comorien
- [ ] Trancher : fusion Boussole/Hero et Méthode/Solutions (réduction du nombre de sections)
- [ ] Mettre à jour le sitemap.xml et l'og-image une fois le nom de domaine actif (URLs actuellement en `.workers.dev`)

---

*Yakini — Document de travail interne, non destiné à publication.*
