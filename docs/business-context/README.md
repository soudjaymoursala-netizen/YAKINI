# Contexte métier YAKINI — Index

Ce dossier est l'export structuré de la base de connaissances métier de l'entreprise Yakini (gouvernance, stratégie, départements, positionnement), collectée depuis Google Drive et nettoyée pour être exploitable par Claude Code sur ce dépôt. Le texte original en français est préservé — seule la mise en forme a été normalisée (titres Markdown, artefacts de collage/OCR corrigés). Pour chaque document, seule la version la plus récente trouvée sur le Drive a été retenue (voir `gouvernance/convention-documentaire.md`, section 4, sur la traçabilité des versions superseded).

**Si vous ne devez lire qu'un seul dossier avant de toucher au code ou au contenu du site, lisez `site-marketing/`.**

---

## gouvernance/ — identité, valeurs, politiques internes

| Document | Contenu | Quand le lire |
|---|---|---|
| `mission.md` | Mission, boussole de décision, implications concrètes | Avant toute décision qui touche à la proposition de valeur du site ou d'une mission |
| `valeurs.md` | Les 5 valeurs fondatrices (fiabilité, transfert de compétence, digital comme levier, concertation, lucidité) | Avant de rédiger ou juger un ton de communication |
| `politique-qualite.md` | Référentiels qualité mobilisés, principes internes, feuille de route certifications | Contexte méthodologique de fond |
| `charte-informatique.md` | Outils de référence (Cloudflare, GitHub, Drive, Bun), règles minimales | Pour comprendre la stack déclarée côté gouvernance (recoupe le `CLAUDE.md` racine) |
| `code-ethique.md` | Engagements envers clients, utilisateurs finaux, partenaires, IA | Avant toute page/texte évoquant la déontologie ou la confidentialité |
| `politique-securite.md` | Sécurité de l'information (données terrain, niveaux de confidentialité) | Contexte, rarement nécessaire pour le code du site |
| `organisation-yos.md` | Structure des 15 départements du Yakini Operating System et principe d'activation progressive | **Lire en premier** pour comprendre pourquoi la plupart des départements sont vides — explique la structure de tout ce dossier `business-context/` |
| `glossaire.md` | Vocabulaire interne (Boussole, Gemba, concertation à deux niveaux, CQV/CSV...) et référentiels qualité (ISO, Lean, Six Sigma...) | Avant de rédiger du contenu utilisant ce vocabulaire, pour rester cohérent |
| `convention-documentaire.md` | Règles de nommage, versionnement, langue des documents Yakini | Rarement nécessaire pour ce dépôt de code |
| `charte-ia.md` | Gouvernance de l'usage de l'IA en interne et chez les clients | Pertinent pour comprendre comment Yakini positionne l'IA — y compris dans son propre discours marketing sur l'IA |
| `politique-cybersecurite.md` | Comptes, accès, sauvegardes | Contexte, recoupe partiellement le déploiement Cloudflare décrit dans le `CLAUDE.md` racine |
| `apercu-dossier-gouvernance.md` | Charte du dossier Drive parent « 00 » | Référence historique, faible priorité |

## direction-generale/ — pilotage stratégique du CEO

| Document | Contenu | Quand le lire |
|---|---|---|
| `strategie.md` | Positionnement, différenciateurs, clientèle, parcours d'accompagnement en 7 modules, contraintes de marché | Avant de modifier la section Méthode/Solutions du site ou tout texte de positionnement stratégique |
| `objectifs.md` | Objectifs court/moyen/long terme, critères de succès (mission vs. viabilité entreprise) | Contexte de fond |
| `decisions-importantes.md` | Registre chronologique des décisions actées (slogan, langues, photo fondateur, etc.) | **À consulter avant tout changement structurel au site** pour vérifier qu'une décision contraire n'a pas déjà été actée (ex. ne pas rajouter de délai d'engagement précis, ne pas ajouter de photo réelle du fondateur sans revalider) |
| `gestion-risques.md` | Registre des risques stratégiques (dépendance à une personne, budget de lancement, connectivité, concurrence...) | Contexte, utile pour comprendre les contraintes qui façonnent le discours (« proportionné au budget », etc.) |
| `developpement-entreprise.md` | Trajectoire de croissance (solo → première équipe → structuration) | Contexte |
| `apercu-dossier-ceo.md` | Charte du dossier Drive parent « 01 » | Référence historique, faible priorité |

## departements/ — chartes des 13 autres départements du YOS

Tous ces départements sont **dormants ou tout juste actifs** (voir `gouvernance/organisation-yos.md`) — la plupart de ces documents sont des chartes de dossier (objectif, contenu prévu, règles) plutôt que du contenu opérationnel réel, puisque l'activité n'a pas encore démarré dans ces domaines.

`commercial-developpement.md` · `consulting-operation-delivery.md` · `technique.md` · `finance-comptabilite.md` · `ressources-humaines.md` · `marketing-communication.md` (charte du dossier parent — le contenu réel est dans `site-marketing/`) · `service-client.md` · `service-juridique.md` · `processus-transverses.md` · `qualite-excellence-operationnelle.md` · `referentiel-documentaire.md` · `bibliotheque-connaissances.md`

Utile surtout si une tâche touche explicitement à un de ces domaines (ex. rédiger une clause juridique de site → lire `service-juridique.md` d'abord pour le contexte, même vide de contenu opérationnel).

### departements/archives/

`archives-operating-system.md` — étiqueté `[ARCHIVE]` : charte du département Archives du YOS, lui-même vide de contenu réel (l'entreprise est trop jeune pour avoir des archives). Conservé pour traçabilité, sans valeur opérationnelle.

## site-marketing/ — le dossier le plus directement pertinent pour ce dépôt

**Avant de modifier `src/lib/content.ts`, la copie d'une page, ou tout texte destiné aux visiteurs du site, lire au minimum `positionnement-globale.md` et `site-suivi.md`.**

| Document | Contenu | Quand le lire |
|---|---|---|
| `site-suivi.md` | **Changelog vivant du site** : statut, décisions actées à ne pas rediscuter, structure des sections, audit juillet 2026, TODOs en attente | **En premier**, avant toute modification du site — c'est le document le plus à jour et le plus concret |
| `positionnement-globale.md` | Vision, mission, philosophie, les 4 piliers Yakini (Audit/Solutions/Transformation/Performance), place de l'IA, secteurs d'intervention | Avant de rédiger ou modifier du contenu de positionnement (page d'accueil, à propos) |
| `positionnement-strategique-fondateur.md` | Biographie détaillée du fondateur, tableau de différenciation, parcours d'accompagnement en 7 étapes, méthode en diagramme | Avant de modifier la section Expertise/Origine du site, ou tout texte biographique |
| `catalogue-solutions.md` | Détail des 5 solutions historiques (Discover/Improve/Transform/Sustain/Excel) : objectifs, livrables, bénéfices | Avant de modifier le catalogue de solutions dans `src/lib/content.ts` — recouper avec `direction-generale/strategie.md` §4 pour la version à 7 modules plus récente |
| `normes-certification-methode.md` | Référentiels et méthodes par pilier (normes ISO, outils, adaptations au terrain comorien, certifications acquises/en feuille de route) | Avant de citer une norme, une méthode ou une certification dans le contenu du site — pour ne pas inventer ou déformer un acquis |
| `communication.md` | Décisions sur le support multilingue, le positionnement international + ancrage local, l'accessibilité | Avant de modifier la stratégie de langue ou le ton du site |
| `langues.md` | Architecture bilingue FR/EN telle que réellement implémentée (pas de comorien intégral) | Avant de toucher au routing i18n ou d'envisager une nouvelle langue |
| `bonnes-pratiques-site-web.md` | Synthèse de littérature externe (2026) sur la création de site web, avec statut du site Yakini en regard | Référence externe, utile pour un audit UX/technique du site, pas une politique interne |

---

## Ce qui n'a volontairement pas été collecté

La plupart des sous-dossiers du Drive source (départements Commercial, Consulting, Technique, Finance, RH, Service Client, Juridique, Processus Transverse, Qualité, Gestion Documentaire, Bibliothèque, Archives, ainsi que les sous-dossiers marketing Events/Slogan/Logo/Flyers/Réseaux sociaux) sont **vides** au moment de la collecte (16 août 2026) — l'entreprise a moins de deux semaines d'existence documentaire, et applique délibérément un principe d'activation progressive (voir `gouvernance/organisation-yos.md`). Ce n'est pas une lacune de la collecte : tout fichier texte/markdown trouvé sur le Drive sous la racine `YAKINI` a été lu et est représenté ici.

Un objet Drive natif « YAKINI » de type Project (id `1e6S1CFeqZNSmYWoQStq-yQl76dMQ38BX`) existe au niveau racine mais n'expose aucun contenu lisible via les outils disponibles — c'est vraisemblablement le marqueur du Projet Claude Desktop qui a servi à produire cette base de connaissances, pas une source de contenu additionnel.
