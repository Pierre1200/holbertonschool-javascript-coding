# Holberton School — JavaScript coding

Projets du cursus JavaScript, un dossier par projet.

| Dossier | Projet | Langage |
| --- | --- | --- |
| [`TypeScript/`](TypeScript/README.md) | TypeScript | TypeScript 3.9 (Node 20) |

## Structure

```
.
├── .env.example            variables attendues, sans valeur
├── .githooks/pre-commit    refuse un commit contenant un fichier d'environnement
├── docs/
│   ├── decisions.md        arbitrages techniques
│   └── cheatsheet-<projet>.md  aide-mémoire, une fiche par projet
└── <projet>/               un dossier par projet, avec son README.md
```

## Installation

Prérequis : `nvm` (gestionnaire de versions de Node).

Activer le hook versionné (une fois par clone) :

```bash
git config core.hooksPath .githooks
```

L'installation et le lancement de chaque projet sont décrits dans son
`README.md`.
