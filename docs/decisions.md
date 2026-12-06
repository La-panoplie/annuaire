# Journal des décisions (ADR)

## ADR-001 — Un annuaire central, un dépôt par outil

**Décision.** Ce dépôt (`annuaire`) héberge les données et le site. Chaque outil développé par La Panoplie vit dans son propre dépôt de l'organisation (ex. `predicteur-mots`).

**Conséquences.** Les fiches de l'annuaire pointent vers les dépôts d'outils. Un outil peut mourir sans entraîner l'annuaire. La matrix des manques reste ici, au centre.

## ADR-002 — Données JSON versionnées, pas de base de données

**Décision.** `data/tools.json` + un schéma documenté (`schema_version`). Pas de base de données en v1.

**Conséquences.** Contribution par pull request, historique git complet, site 100 % statique. Migration possible plus tard si le volume l'exige.

## ADR-003 — Licences : MIT pour le code, CC BY-SA 4.0 pour les données

**Décision.** Le code des dépôts La Panoplie est MIT (défaut du projet). Les données des fiches sont CC BY-SA 4.0.

**Conséquences.** Réutilisation maximale du code, données réutilisables à condition de partager à l'identique. Jamais de copie de code, noms, interfaces ou contenus d'outils tiers : on réécrit des fonctionnalités.

## ADR-004 — Premier outil : prédicteur de mots française

**Décision.** La fabrique d'outils démarre par un prédicteur de mots français libre et multi-OS (modules classique, phonétique, floue, pictographique), alternative à PhonoWriter (Windows uniquement).

**Conséquences.** Architecture prévue : un crate Rust noyau + des frontaux. Vérifier les licences des lexiques français avant la première ligne de code.

## ADR-005 — Site statique sans framework en v1

**Décision.** L'annuaire est du HTML/CSS/JS vanilla, sans framework ni étape de build.

**Conséquences.** Contribution triviale, hébergement gratuit sur GitHub Pages, maintenance minimale. À réévaluer si des besoins réels (recherche floue côté serveur, i18n) apparaissent.