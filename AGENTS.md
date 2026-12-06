# AGENTS.md — Guide pour les agents IA contribuant à La Panoplie

> Ce fichier encadre le travail de tout agent IA (Cursor, Claude Code, Copilot, Vibe, etc.) intervenant sur ce dépôt. **Il doit être tenu à jour** : toute PR qui change une convention, une structure ou une décision répercute ce changement ici, dans la même PR. Si ce fichier contredit la réalité du dépôt, la réalité gagne, et le fichier doit être corrigé.

## Le projet en 30 secondes

- **Mission** : annuaire vivant des outils d'assistance numérique + matrice des manques (chaque case vide OS x open-source = une issue) + fabrique d'outils libres multi-OS en Rust.
- **Ce dépôt** (`annuaire`) : les données et le site. Les outils développés vivent dans des dépôts séparés de l'organisation.
- Le site est aussi servi à la racine `https://la-panoplie.github.io/` via une copie statique dans le dépôt `La-panoplie.github.io` (ADR-009) : après toute modification de `index.html`, `assets/` ou `data/`, resynchroniser ces fichiers dans ce dépôt.

## Règles non négociables

1. **Jamais copier** du code, un nom, une interface ou des contenus d'un outil propriétaire. On réécrit des fonctionnalités à partir de zéro. Les noms de marque ne servent qu'à désigner l'existant (ex. « Time Timer » est une marque : un clone libre s'appellera « minuteur visuel »).
2. **Accessibilité non négociable** dans le code lui-même : navigation clavier complète, contrastes AA minimum, compatibilité lecteur d'écran, attributs ARIA pertinents, texte alternatif.
3. **Licences** : code MIT, données CC BY-SA 4.0. Attribuer toute ressource tierce réutilisée (ex. pictogrammes ARASAAC = CC BY-NC-SA, usage non commercial).
4. **Langue** : français par défaut ; l'anglais est bienvenu, un résumé bilingue dans les PR est apprécié.
5. **Pas de framework ni de build** pour le site sans nouvelle décision (ADR-005) : HTML/CSS/JS vanilla.

## Structure du dépôt

- `data/tools.json` — les fiches des outils (la base de tout)
- `data/schema.md` — le schéma d'une fiche et les vocabulaires contrôlés
- `index.html` + `assets/` — le site statique de l'annuaire
- `docs/decisions.md` — le journal des décisions d'architecture (ADR)
- `docs/import.md` — le journal des imports de données
- `.github/ISSUE_TEMPLATE/` — les modèles d'issues

## Travailler sur data/tools.json

- Respecter le schéma et les **vocabulaires contrôlés** de `data/schema.md` (catégories, handicaps, besoins).
- Une fiche = un seul outil, avec des informations **vérifiables** (site officiel, licence).
- Chaque fiche porte **1 à 3 `usecases`** du vocabulaire contrôlé des besoins : deux outils partageant un `usecase` sont des **alternatives** entre eux. C'est ainsi qu'on identifie les doublons fonctionnels, sans jamais les supprimer : on documente qui sert à quoi.
- La couverture OS reflète ce qui **existe réellement**, pas ce qui est prévu par l'éditeur. En cas de doute : marquer « à confirmer » dans `notes` et chercher/ouvrir une issue.
- Ne jamais supprimer une fiche sans en avoir discuté dans une issue.
- **Valider le JSON avant tout commit** (le site casse sinon silencieusement).
- Après toute modification de données, vérifier le site : recherche, filtres (handicap, catégorie, besoin, OS, licence, prix), compteur de résultats.
- Les notes de type « Manque : ... » alimentent la matrice : les formuler précisément (quel OS, quel statut open-source).
- Un besoin (`usecase`) sans aucun outil libre multi-OS est un **manque prioritaire** pour la fabrique d'outils : le signaler dans l'issue correspondante.

## Travailler sur le site

- Pas de nouvelle dépendance sans ADR. Web APIs standard uniquement.
- Tester chaque écran **au clavier seul**, et si possible avec un lecteur d'écran (NVDA, Orca, VoiceOver).
- Mode sombre via `prefers-color-scheme` : ne pas casser les contrastes.
- Le site doit rester fonctionnel hors ligne sur les données locales (fichiers relatifs, pas d'appel externe).
- Les liens externes du site (notamment « Site officiel » des fiches) s'ouvrent dans un nouvel onglet : `target="_blank" rel="noopener noreferrer"`.
- Le site est responsive : sous 48 rem, le panneau de filtres est replié derrière un bouton « Filtres » (`aria-expanded`/`aria-controls`, fermeture avec Échap et renvoi du focus au bouton). Toute évolution doit rester utilisable au clavier seul et testée à ce niveau (ADR-007).

## Workflow

1. Une issue par tâche, titre en français préfixé par un type : `données`, `site`, `docs`, `manque`, `ajout-outil`.
2. Branche : kebab-case courte, ex. `data-ajout-grammalecte-mobile`.
3. Commits : Conventional Commits en français, ex. `data(grammalecte): couverture Android confirmée`.
4. PR : décrire le quoi et le pourquoi, lier l'issue, indiquer la vérification effectuée.
5. Toute décision structurante (nouvelle dépendance, changement de schéma, nouveau répertoire) passe par une **ADR numérotée** dans `docs/decisions.md`.

## Mettre à jour ce fichier

- Toute PR qui change une convention, ajoute un répertoire ou une dépendance **doit** mettre à jour AGENTS.md dans la même PR.
- Après chaque import massif de données ou chaque refonte : relire ce fichier et `docs/decisions.md` pour vérifier leur cohérence avec la réalité.
- Ajouter ici toute convention que les agents devront respecter ; retirer ce qui est obsolète.

## Pour les autres dépôts de l'organisation (outils)

- Rust en priorité, cibles Linux, Windows et macOS.
- Chaque dépôt d'outil possède **son propre AGENTS.md** reprenant : architecture (crate noyau + frontaux), exigences d'accessibilité, stratégie de tests, licence MIT.
- Premier outil prévu : prédicteur de mots française (ADR-004). Vérifier les licences des lexiques (ex. Lexique, Morphalou) **avant** toute intégration de données linguistiques.
