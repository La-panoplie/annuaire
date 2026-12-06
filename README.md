# La Panoplie — Annuaire

> Des outils numériques libres et multi-OS pour les personnes en situation de handicap, leurs familles et les professionnels qui les accompagnent.

Ce dépôt est le cœur de **La Panoplie** :

1. **L'annuaire vivant** : le catalogue filtrable de tous les outils d'assistance numérique (lecture, écriture, communication, vision, audition, moteur, organisation...). Il tourne en site statique sur GitHub Pages : [la-panoplie.github.io/annuaire](https://la-panoplie.github.io/annuaire/).
2. **La matrice des manques** : chaque fiche affiche la couverture Windows / macOS / Linux / iOS / Android et le statut open-source. **Chaque case vide devient une issue GitHub** : la roadmap est l'annuaire.
3. **La fabrique d'outils** : les manques les plus criants sont comblés par des applications libres multi-OS en Rust, développées dans des dépôts séparés de cette organisation. Premier chantier : un prédicteur de mots français (alternative libre à PhonoWriter, aujourd'hui Windows uniquement).

## Participer

- Un outil manque à l'annuaire ? Ouvre une issue **« Ajouter un outil »**.
- Un outil libre est absent d'un OS, ou un outil propriétaire n'a pas d'alternative libre ? Ouvre une issue **« Manque à combler »** : elle rejoint la matrice et la roadmap.
- Corriger ou enrichir une fiche : modifie `data/tools.json` puis ouvre une pull request. Tout est expliqué dans [CONTRIBUTING.md](CONTRIBUTING.md).

## Structure du dépôt

- `data/tools.json` — les fiches des outils (la base de l'annuaire)
- `data/schema.md` — le schéma d'une fiche et les vocabulaires contrôlés
- `index.html`, `assets/` — le site statique de l'annuaire (sans framework)
- `.github/ISSUE_TEMPLATE/` — les modèles d'issues
- `docs/decisions.md` — le journal des décisions d'architecture (ADR)

## Licences

- Code de ce dépôt : **MIT** (voir [LICENSE](LICENSE))
- Données des fiches (`data/`) : **CC BY-SA 4.0**
- Règle d'or : La Panoplie réécrit des **fonctionnalités**, jamais du code, un nom, une interface ni des contenus d'outils tiers.

## English

La Panoplie (French for "the full toolkit") is an open-source directory of assistive software with a twist: every gap in the OS / open-source coverage matrix automatically becomes a GitHub issue, and the community builds free, multi-OS (Rust) alternatives to fill those gaps. The directory runs as a static site on GitHub Pages at [la-panoplie.github.io/annuaire](https://la-panoplie.github.io/annuaire/). Contributions welcome, in French or English.