---
name: yakini-brand-voice
description: Use when writing or editing any site copy, marketing content, or user-facing text for the Yakini site — src/lib/content.ts, new pages/sections, meta descriptions, FAQ answers, CTAs, etc. Also use when reviewing existing copy for brand/tone consistency. Distills Yakini's positioning, vocabulary, and hard constraints so changes stay consistent without re-reading the full business-context docs each time.
---

# Yakini brand voice

Yakini is a solo consulting practice (digital transformation, quality/reliability, AI) serving public and private organizations in the Comoros. The founder, Moursala Soudjay, built his methodological rigor over 5+ years as a quality/validation consultant (CQV/CSV) in regulated pharmaceutical environments (France, then Switzerland) — this is the credibility spine of every claim on the site.

Full source docs: `docs/business-context/site-marketing/` and `docs/business-context/gouvernance/glossaire.md`. This skill is the distilled, actionable version — read it in full before writing or editing copy; only open the source docs for something not covered here.

## The one line that must never be reworded

**« La fiabilité comme métier. L'excellence comme exigence. »** — official brand slogan, frozen 31 July 2026. Use verbatim on every support (site, commercial docs, presentations). Never paraphrase it, translate it loosely, or invent a variant.

## The core idea (repeat this framing, don't reinvent it)

Yakini is **the bridge between international excellence standards and Comorian realities** — not a generic consultancy, not a software vendor. It applies methods proven in the world's most regulated industries (pharma) to Comorian organizations, always adapted to real local constraints: limited/costly connectivity, small domestic market, proportioned budgets, organizational hierarchy, multi-island archipelago.

The guiding principle to echo whenever justifying an approach:
> Les standards internationaux définissent la direction. La réalité comorienne guide le chemin.

The decision test ("la Boussole") behind every mission: *"Est-ce que ça répond vraiment au besoin de l'organisation — assez pour que ça dure ?"* — a solution that isn't adopted long-term is not delivered, however technically impressive.

## Register and vocabulary (French copy)

- **Consulting-firm register + quality/validation terminology** from the founder's background: *audit, cause racine, protocole, diagnostic, CQV/CSV, ISO, conformité, traçabilité, reproductibilité, amélioration continue.*
- **No anglicisms in French copy.** Say "amélioration continue" not "continuous improvement", "parties prenantes" not "stakeholders", etc. English copy is a separate, properly-translated version — never a literal mirror (see `docs/business-context/site-marketing/langues.md`).
- Reach for Yakini's own vocabulary rather than generic consulting-speak: **la Boussole**, **Gemba** (going to observe where work actually happens), **concertation à deux niveaux** (decision-maker interviewed separately from end-users, then the two views are confronted), **quick win**, **effet catalogue**, **taux d'adoption réelle** (the metric Yakini actually optimizes for, not deliverable count). Full glossary: `docs/business-context/gouvernance/glossaire.md`.
- Tone: premium consulting, calm confidence, never hype. Claims are earned by method, not asserted by adjective — prefer "vérifié, documenté, mesuré dans la durée" over "le meilleur", "révolutionnaire", "unique".

## Hard constraints — decisions already made, do not relitigate

(Source: `docs/business-context/direction-generale/decisions-importantes.md`)

- **No precise commitment timelines** anywhere in copy — never "6 mois", "1 an", etc. Timeline depends on each mission; a broken promise is worse than vagueness.
- **No real photo of the founder** — a compact typographic badge (initials on solid bronze) is the deliberate substitute, consistent with the graphic charter. Don't propose adding a photo without flagging that this reverses an explicit decision.
- **Bilingual FR/EN only, in full.** Comorian (shikomori) appears only as two deliberate cultural touches — "Karibu" in the Contact section opener, and Yakini's etymology in the footer — never as a third full translation track, never as `/km` routing. Don't add more Comorian text "for authenticity" without checking `site-marketing/langues.md` first.
- **Honest pre-registration legal status**: Yakini is not yet a registered SARL; liability is currently personal (Moursala Soudjay's). Never invent a company registration number or imply corporate status the company doesn't have.
- **Single page per language**, anchor-based navigation with active-section tracking — don't propose multi-page restructuring casually; this was a deliberate simplicity choice for a showcase-stage site.

## Founder bio — facts to get right

Moursala Soudjay, French-Comorian, born in the Comoros. Studied in France (Université Claude Bernard Lyon 1 — early medicine, then a biochemistry degree, then a master's in microbiology applied to biomedical). 5+ years as an independent quality/validation/continuous-improvement consultant in the pharmaceutical industry (France, then Switzerland since 2024) — clients include Sanofi, Becton Dickinson, Curium Pharma, Ferring, Alispharm, Altogen, Techfirm Industrial. Participated in audits by FDA, ANSM, Swissmedic. Certified **Lean**; trained in data analysis and Power BI. Never a Yakini employee in the pharma work — that experience is what Yakini's rigor is transposed from. Practices digital/AI hands-on and self-taught (e.g., built a personal real-time finance tracking web/mobile app). **Never inflate**: "Lean" is the only certification already acquired — ISO 9001 Lead Auditor, ISO 19011, ISO 31000, Six Sigma Green Belt, PMP, PRINCE2, Scrum Master, AI Management are explicitly *feuille de route* (roadmap), not held. Getting this acquired-vs-roadmap distinction wrong contradicts Yakini's own value of "lucidité comme discipline" (never claim more than is real).

## Positioning claims — say this, not that

| Say | Don't say |
|---|---|
| "Partenaire de transformation" / "pont entre standards internationaux et réalités comoriennes" | "Cabinet d'audit" (too narrow — audit is one of four pillars, not the whole offer) |
| "Digital et IA comme leviers, jamais comme réflexe" — the best answer to a problem might be reducing paperwork, not building an app | Framing any client problem as needing a digital/AI solution by default |
| "Concertation à deux niveaux" as the methodological differentiator | Generic "we listen to our clients" — the specific mechanic (decision-maker + end-users interviewed separately, then confronted) is the actual differentiator, always name it |
| Success measured by "taux d'adoption réelle par les utilisateurs finaux" | Success measured by tools shipped or project count |
| Solutions "proportionnées au budget et à la maturité du client" | Anything implying one-size-fits-all or over-engineered offerings |

## Before touching `src/lib/content.ts` specifically

- Check `docs/business-context/direction-generale/decisions-importantes.md` for anything already decided about the change you're making.
- The current commercial journey is **7 modules**: Conseils → Diagnostic → Gestion des risques → Optimisation → Déploiement → Accompagnement IA → Pérennisation → Excellence — this supersedes the older 5-solution catalogue (Discover/Improve/Transform/Sustain/Excel) found in Drive source docs. If the site's copy still uses the 5-name English scheme (Discover/Improve/...), that's the live naming convention for section anchors/labels — don't rename those without checking `docs/business-context/site-marketing/site-suivi.md` first, since it's the most current changelog of what's actually live.
- Both FR and EN keys must be filled for any new `PageContent` string — EN is a real translation, not a literal mirror (see Langues doc).
