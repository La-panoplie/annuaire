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

**Décision.** La fabrique d'outils démarre par un prédicteur de mots français libre et multi-OS (modules classique, phonétique, floue, pictographique), alternative à Phono Writer (Windows uniquement).

**Conséquences.** Architecture prévue : un crate Rust noyau + des frontaux. Vérifier les licences des lexiques français avant la première ligne de code.

## ADR-005 — Site statique sans framework en v1

**Décision.** L'annuaire est du HTML/CSS/JS vanilla, sans framework ni étape de build.

**Conséquences.** Contribution triviale, hébergement gratuit sur GitHub Pages, maintenance minimale. À réévaluer si des besoins réels (recherche floue côté serveur, i18n) apparaissent.

## ADR-006 — Champ `usecases` pour identifier les outils équivalents

**Décision.** Chaque fiche porte 1 à 3 `usecases` issus d'un vocabulaire contrôlé de 37 besoins (documenté dans `data/schema.md`). Le site expose un filtre « Besoin » qui liste ensemble tous les outils couvrant un même besoin.

**Conséquences.** Les « doublons » deviennent des **alternatives explicites** : on ne supprime jamais un outil parce qu'un autre fait la même chose, on documente leurs besoins communs. Le vocabulaire ne grandit que par ajout d'une entrée dans `schema.md` (jamais de slug libre dans les fiches). Un besoin sans aucun outil libre multi-OS est un manque prioritaire pour la fabrique d'outils, ce qui affine la matrice des manques : on distingue désormais un besoin non couvert d'un besoin déjà couvert ailleurs.

## ADR-007 — Site responsive et accessibilité renforcée

**Décision.** Le site passe en responsive : sous 48 rem, le panneau de filtres est replié derrière un bouton « Filtres » (menu adaptatif), les cartes passent en colonne unique et les cibles tactiles atteignent 44 px minimum. L'accessibilité est traitée comme un critère bloquant, conforme à la charte de societe-inclusive.org (RGAA A/AA) : lien d'évitement, focus visible (contour 3 px, ratio 6,25:1), contrastes AA en clair comme en sombre, compteur de résultats en `aria-live="polite"`, listes sémantiques pour badges et plateformes, `prefers-reduced-motion` respecté. La maquette de référence est dans le fichier Figma « La Panoplie — annuaire responsive & accessible (maquette mobile) ». Toujours HTML/CSS/JS vanilla, sans framework ni build (ADR-005).

**Conséquences.** Chaque écran modifié doit être testé au clavier seul et, si possible, avec un lecteur d'écran. Les ratios de contraste des nouvelles couleurs doivent être recalculés si la palette évolue. Vérifié avec Lighthouse (Brave) : score accessibilité 100/100 en desktop clair, mobile 390px et desktop sombre.

## ADR-008 — Filtre « Prix », liens externes en nouvel onglet et vérification des URL

**Décision.** Le site expose un filtre « Prix » qui classe chaque fiche selon le début du champ `price` (`gratuit`, `freemium`, `payant`). Les liens « Site officiel » s'ouvrent dans un nouvel onglet (`target="_blank" rel="noopener noreferrer"`). Chaque URL de fiche est vérifiée périodiquement : lien déplacé = URL corrigée, outil disparu = fiche retirée.

**Conséquences.** Le champ `price` garde ses précisions libres entre parenthèses, mais sa catégorie de filtre est son préfixe. Toute fiche ajoutée doit porter un `website` vérifiable. Le retrait d'une fiche reste documenté en PR (règle « jamais de suppression sans discussion » : la PR joue ce rôle).

## ADR-009 — Site servi à la racine via le dépôt `La-panoplie.github.io`

**Décision.** Le site de l'annuaire est servi à `https://la-panoplie.github.io/` depuis le dépôt d'organisation `La-panoplie.github.io`, qui contient une copie statique de `index.html`, `assets/` et `data/`. Le dépôt `annuaire` reste la source canonique (ADR-001) et continue de servir le site à `/annuaire/`.

**Conséquences.** Toute modification du site ou des données se fait d'abord dans `annuaire`, puis est resynchronisée dans `La-panoplie.github.io` (`index.html`, `assets/`, `data/` identiques des deux côtés).
