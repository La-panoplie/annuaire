# Schéma d'une fiche outil

Chaque fiche est un objet du tableau `tools` dans `data/tools.json`.

| Champ | Type | Description |
| --- | --- | --- |
| `slug` | string | Identifiant unique, kebab-case |
| `name` | string | Nom usuel de l'outil |
| `category` | string | Vocabulaire contrôlé (voir ci-dessous) |
| `description` | string | Une phrase : ce que fait l'outil |
| `handicaps` | array | Liste de vocabulaires contrôlés (voir ci-dessous) |
| `platforms` | object | Couverture réelle : `windows`, `macos`, `linux`, `ios`, `android` (booléens) |
| `openSource` | boolean | `true` si le code source est publié sous une licence libre |
| `license` | string? | Identifiant de licence (ex. `MIT`, `GPL-3.0`) si open source |
| `price` | string | `gratuit`, `freemium`, `payant`... avec précision éventuelle |
| `website` | string? | Site officiel de l'outil |
| `notes` | string? | Précisions, notamment les **manques** identifiés |

## Vocabulaires contrôlés

**Catégories** : `lecture`, `ecriture`, `dictee`, `polices`, `vision`, `audition`, `caa`, `moteur`, `maths`, `organisation`, `adaptation-scolaire`, `polyhandicap`

**Handicaps** : `dyslexie`, `dysorthographie`, `dyspraxie`, `dyscalculie`, `dysphasie`, `tdah`, `tsa`, `cecite`, `malvoyance`, `surdite`, `handicap-moteur`, `polyhandicap`

## Règles

- La couverture OS est **la matrice des manques** : une case à `false` qui devrait être comblée est un candidat issue.
- Si `openSource` est `true`, renseigner `license`.
- Toute affirmation (licence, plateformes) doit être vérifiable sur le site officiel.