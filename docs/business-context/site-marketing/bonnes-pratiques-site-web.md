> Source Drive : `Bonnes_pratiques_creation_site_web_2026.md` (07_1 Site WEB / Docs IA / 02 - Docs Claude). Document de veille externe (pas une politique interne) — statut daté juillet/août 2026, à recouper avec l'état réel du dépôt avant de s'y fier pour un audit actuel.

---

# Bonnes pratiques de création d'un site web — de la conception à la livraison
### Synthèse de littérature (2026), avec statut du site Yakini en regard

*Document de référence — à conserver et redéposer dans "Project knowledge" si vous voulez que j'en tienne compte dans nos prochains échanges.*

---

## 1. Le processus en huit phases

La littérature récente converge largement sur une séquence commune, quel que soit le prestataire consulté (agences, plateformes de design, guides développeurs) :

**Découverte & stratégie → Architecture de l'information → Design UX/UI → Contenu → Développement → Assurance qualité (QA) → Lancement → Maintenance post-lancement.**

Un point revient systématiquement : sauter la phase de découverte pour gagner du temps est la cause la plus fréquente de reprises coûteuses plus tard — le développement ne devrait jamais commencer avant que les maquettes soient validées, qui elles-mêmes ne devraient pas commencer avant qu'un plan du site soit validé. Ce n'est pas un simple ordre de préférence, mais une dépendance réelle entre les étapes.

**Statut Yakini** : cette séquence a globalement été respectée dans les faits — positionnement et architecture définis avant le design visuel, charte graphique avant le développement. Le contenu, en revanche, a été affiné *après* la mise en ligne plutôt qu'avant — ce qui explique une bonne partie des nombreux allers-retours de ces derniers échanges.

---

## 2. Découverte & stratégie

Cette phase doit produire des livrables concrets que les parties prenantes peuvent valider explicitement — objectifs, audience, mesure du succès — plutôt que de rester implicite. Une architecture de l'information bien pensée dès le départ améliore aussi le référencement, puisque la structure du site est ce que les moteurs de recherche interprètent.

**Statut Yakini** : fait — positionnement stratégique, différenciateurs, méthode en phases, tout documenté avant la construction du site.

---

## 3. Design UX/UI

Un contrôle qualité du design (« design QA ») avant le développement vérifie que la grille, l'espacement et l'échelle typographique sont cohérents et réellement réalisables techniquement — ça réduit les bugs et accélère le développement en aval. En 2026, les tendances UI privilégient la clarté et la rapidité de compréhension plutôt que la surcharge visuelle : le bon design n'est pas de la décoration, il influence directement le comportement des visiteurs.

**Statut Yakini** : la cohérence de grille/espacement/échelle typographique a été vérifiée *a posteriori*, pas en amont sous forme de maquette validée — d'où plusieurs corrections récentes (titres de section, largeurs de section, tracking).

---

## 4. Contenu

Un point souvent négligé : le contenu devrait accompagner l'architecture de l'information dès le début, pas être ajouté après coup. Le référencement commence dès la structure du site, pas après le développement.

**Statut Yakini** : le contenu a été écrit, réécrit et retravaillé de façon continue tout au long du projet plutôt que figé en amont — ce qui a permis de vraies améliorations progressives (registre, vocabulaire), mais explique aussi pourquoi certains ajustements de mise en page ont dû suivre après coup.

---

## 5. Développement

Le développement n'est pas qu'une simple implémentation : c'est ce qui rend un site rapide, accessible et maintenable — ou au contraire fragile. Un code modulaire facilite les évolutions futures.

**Statut Yakini** : plusieurs incidents techniques réels ont été rencontrés et corrigés en cours de route (lockfile cassé, nom de Worker mal configuré, panne ponctuelle de l'API Cloudflare) — normal sur un projet de cette ampleur, mais un signe que la phase de développement a absorbé plus d'imprévus qu'elle n'aurait dû si la configuration d'hébergement avait été validée dès le départ.

---

## 6. Assurance qualité (QA) avant lancement

C'est le domaine le plus documenté dans la littérature récente, avec des repères chiffrés précis :

- **Performance (Core Web Vitals, seuils 2026)** : temps de chargement principal (LCP) sous 2,5 secondes, réactivité aux interactions (INP) sous 200 millisecondes, stabilité visuelle (CLS) sous 0,1. Ces seuils conditionnent directement le référencement.
- **Accessibilité** : WCAG 2.2 niveau AA est désormais la norme de référence — pas WCAG 2.1, qui est la version précédente. La norme européenne d'accessibilité (applicable à toute entreprise ayant une exposition au marché européen) l'exige explicitement. Un chiffre marquant : environ 95% des sites analysés en 2025-2026 échouent encore aux critères de base — le problème le plus fréquent reste le contraste insuffisant et les textes alternatifs manquants sur les images.
- **QA multi-appareils** : tester sur mobile réel (pas seulement en simulateur navigateur), vérifier les formulaires sur différents navigateurs, s'assurer qu'aucun parcours de conversion ne se termine sur une page d'erreur.

**Statut Yakini** :
| Critère | Statut |
|---|---|
| En-têtes de sécurité, CSP | Fait |
| Contraste WCAG AA sur les boutons | Vérifié et corrigé (bouton bronze) |
| WCAG 2.2 spécifiquement (vs 2.1) | **Non vérifié explicitement** — à auditer, notamment le nouveau critère "Focus non masqué", pertinent puisque le site a une navigation collante (sticky) |
| Core Web Vitals réels (LCP, INP, CLS) | **Jamais mesurés** — tout mon travail s'est basé sur la lecture du code, jamais sur une mesure réelle de performance |
| Test sur téléphone réel | Fait via vos captures d'écran, pas par moi directement |

---

## 7. Lancement

Le lancement n'est plus traité comme un instant unique mais comme une séquence sur plusieurs semaines : durcissement pré-lancement, bascule ("cutover"), puis surveillance post-lancement. Quelques principes qui reviennent souvent :
- Geler le code juste avant la bascule (pas de modification non critique dans les 24h précédentes)
- Prendre une sauvegarde complète juste avant, et vérifier qu'elle se restaure correctement
- Programmer la bascule en matinée de semaine, jamais un vendredi après-midi
- Vérifier les outils de mesure d'audience *en production*, pas seulement en environnement de test

**Statut Yakini** : le site n'a jamais eu de "moment de lancement" formel — il a été construit et affiné en continu directement sur l'URL provisoire. Ce n'est pas un problème en soi (le site n'est pas encore annoncé publiquement), mais le jour où vous passerez au nom de domaine définitif, ça vaudra le coup de traiter cette bascule comme un vrai mini-lancement, avec les précautions ci-dessus.

---

## 8. Maintenance post-lancement

Sauvegardes régulières, audit de sécurité récurrent, suivi de la vitesse de chargement dans le temps — un site qui n'évolue plus après son lancement finit par se dégrader silencieusement.

**Statut Yakini** : hors sujet tant que le site n'est pas officiellement lancé publiquement.

---

## 9. Un principe qui nuance tout le reste

Un point trouvé dans une source dédiée au minimalisme fonctionnel mérite d'être gardé en tête après nos derniers échanges sur le remplissage des sections : l'espace vide n'est pas un défaut en soi — c'est un outil de mise en évidence quand il est maîtrisé, une erreur seulement quand il est accidentel. Un site épuré moderne n'a pas vocation à tout remplir, seulement à ne rien laisser d'involontaire.

---

## 10. Ce qui mérite le plus votre attention maintenant

Sur la base de cette recherche, en priorité :

1. **Mesurer réellement les Core Web Vitals** (LCP/INP/CLS) plutôt que de continuer à raisonner uniquement sur le code — un outil comme PageSpeed Insights de Google donne ces trois chiffres gratuitement
2. **Vérifier WCAG 2.2 spécifiquement**, en particulier le critère "Focus non masqué" vu la navigation collante
3. **Poser une vraie date de lancement** avec la séquence décrite en section 7, plutôt qu'un site qui continue à évoluer indéfiniment sans jamais être formellement "livré"

---

### Sources consultées
Brand Vision (processus agence 2026) · Digital Silk (étapes du design web, checklist de lancement) · UXPin (guide du processus de design) · Loom Brand Designs (refonte de site) · Alspark (processus de développement) · Ebaq Design · Brain Buzz Marketing · Web 360 Solutions · Hostinger (checklist de lancement) · BugHerd (QA) · Alfyi (checklist QA) · Digital Applied (checklist 150 points) · Block Agency · Highlite · Clym, Level Access, 216 Digital, Accessibility.Works, web-accessibility-checker.com (WCAG 2.2) · Inkbot Design (minimalisme fonctionnel) · USWDS — Digital.gov (typographie) · Smashing Magazine, GitNexa, Medium/Khoa Le, design.dev, Shakuro, DeveloperUX, DesignUX.cc, Adoc Studio (typographie web)
