# Contribuer à La Panoplie

Merci de vouloir aider ! Voici les trois façons de participer.

## 1. Ajouter ou corriger un outil dans l'annuaire

1. Ouvre `data/tools.json` (possible directement dans l'interface web de GitHub, avec le crayon « Edit »).
2. Ajoute ou modifie une fiche en respectant le schéma décrit dans `data/schema.md`.
3. Propose tes changements via une pull request avec un titre clair du type « Ajout : X » ou « Correction fiche : Y ».

Règles de fond :
- Une fiche décrit **un seul outil**, avec des informations vérifiables (site officiel, licence).
- La couverture OS doit refléter ce qui existe réellement (pas ce qui est prévu par l'éditeur).
- Pas de liens publicitaires ni d'affiliation.

## 2. Signaler un manque

Utilise le modèle d'issue **« Manque à combler »** : outil libre absent d'un OS, ou outil propriétaire sans alternative libre. Les manques validés deviennent des fictions de la roadmap : ils sont liés à la matrice et pourront être repris par un développeur.

## 3. Développer un outil

- Chaque outil vit dans **son propre dépôt** de l'organisation (voir `docs/decisions.md`).
- Privilégier **Rust**, viser **Linux, Windows et macOS**.
- L'accessibilité de l'outil lui-même est non négociable : navigation clavier complète, contrastes suffisants, compatibilité lecteur d'écran, interface sobre.
- Licence **MIT** par défaut.
- Toujours réécrire les fonctionnalités à partir de zéro : jamais de code, nom, interface ou contenus copiés d'un outil propriétaire.

## Bien vivre ensemble

Ce projet accueille des personnes handicapées, des familles, des professionnels et des développeurs : la bienveillance et la patience sont la norme. Tout comportement irrespectueux, Able ou non pertinent sera retiré. Les remarques sur le langage adopté (ex. désignation des handicaps) sont bienvenues et traitées avec attention.

La langue de travail est le français ; l'anglais est le bienvenu (un résumé en anglais dans les PR est apprécié).