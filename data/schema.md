# Schéma d'une fiche outil

Chaque fiche est un objet du tableau `tools` dans `data/tools.json`.

| Champ | Type | Description |
| --- | --- | --- |
| `slug` | string | Identifiant unique, kebab-case |
| `name` | string | Nom usuel de l'outil |
| `category` | string | Vocabulaire contrôlé (voir ci-dessous) |
| `description` | string | Une phrase : ce que fait l'outil |
| `handicaps` | array | Liste de vocabulaires contrôlés (voir ci-dessous) |
| `usecases` | array | 1 à 3 besoins couverts par l'outil, vocabulaire contrôlé (voir ci-dessous) |
| `platforms` | object | Couverture réelle : `windows`, `macos`, `linux`, `ios`, `android` (booléens) |
| `openSource` | boolean | `true` si le code source est publié sous une licence libre |
| `license` | string? | Identifiant de licence (ex. `MIT`, `GPL-3.0`) si open source |
| `price` | string | `gratuit`, `freemium`, `payant`... avec précision éventuelle |
| `website` | string? | Site officiel de l'outil |
| `notes` | string? | Précisions, notamment les **manques** identifiés |

## Vocabulaires contrôlés

**Catégories** : `lecture`, `ecriture`, `dictee`, `polices`, `vision`, `audition`, `caa`, `moteur`, `maths`, `organisation`, `adaptation-scolaire`, `polyhandicap`

**Handicaps** : `dyslexie`, `dysorthographie`, `dyspraxie`, `dyscalculie`, `dysphasie`, `tdah`, `tsa`, `cecite`, `malvoyance`, `surdite`, `handicap-moteur`, `polyhandicap`

**Besoins (`usecases`)** — deux outils partageant un besoin sont des **alternatives** entre eux :

| Slug | Besoin |
| --- | --- |
| `lecture-vocale` | Lire un texte à voix haute |
| `lecture-epub` | Lire des livres numériques |
| `adaptation-texte` | Adapter visuellement un texte |
| `simplification-texte` | Simplifier un texte complexe |
| `correction` | Corriger l'orthographe et la grammaire |
| `prediction-de-mots` | Prédire les mots pendant la frappe |
| `dictee-vocale` | Dicter du texte |
| `transcription` | Transcrire de l'audio en texte |
| `sous-titrage-live` | Sous-titrer en direct |
| `appels-sous-titres` | Téléphoner avec sous-titres |
| `police-lisible` | Police adaptée à la lecture |
| `lecteur-ecran` | Lire l'écran (cécité) |
| `agrandissement-ecran` | Agrandir l'écran |
| `braille` | Sortie braille |
| `vision-ia` | Décrire l'environnement par caméra |
| `navigation-audio` | Se déplacer avec l'audio |
| `caa-pictogrammes` | Communiquer avec des pictogrammes |
| `caa-texte` | Communiquer en tapant du texte |
| `planches-pictos` | Créer des supports en pictogrammes |
| `routines-visuelles` | Emplois du temps et routines visuelles |
| `saisie-alternative` | Saisir sans clavier standard |
| `commande-oculaire` | Piloter au regard |
| `souris-tete` | Contrôler le pointeur avec la tête |
| `controle-environnement` | Contrôler son environnement |
| `cause-a-effet` | Relation cause à effet |
| `calculatrice` | Calculer |
| `entrainement-nombres` | Entraîner le sens des nombres |
| `visualisation-maths` | Visualiser les maths |
| `ecriture-maths` | Écrire les maths au clavier |
| `gestion-taches` | Gérer tâches et rappels |
| `suivi-habitudes` | Suivre des habitudes |
| `concentration` | Soutenir la concentration |
| `cartes-mentales` | Organiser les idées en cartes |
| `notes-audio` | Structurer des notes audio |
| `notes-manuscrites` | Prendre des notes manuscrites |
| `exercices-adaptes` | Exercices scolaires adaptés |
| `agenda-scolaire` | Organisation scolaire |

## Règles

- Le filtre « Prix » du site classe chaque fiche selon le **début** du champ `price` : `gratuit`, `freemium` ou `payant` (les précisions entre parenthèses ne changent pas la catégorie).
- La couverture OS est **la matrice des manques** : une case à `false` qui devrait être comblée est un candidat issue.
- Si `openSource` est `true`, renseigner `license`.
- Chaque fiche porte **entre 1 et 3 `usecases`** pris dans le vocabulaire ci-dessus. Deux outils partageant un `usecase` sont des alternatives : le filtre « Besoin » du site les affiche ensemble.
- Un besoin sans aucun outil libre multi-OS est un **manque prioritaire** pour la fabrique d'outils.
- Toute affirmation (licence, plateformes) doit être vérifiable sur le site officiel.
