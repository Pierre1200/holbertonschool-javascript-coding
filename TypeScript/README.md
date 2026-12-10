# TypeScript

Les bases de TypeScript : types de base, interfaces, classes et fonctions,
manipulation du DOM, types génériques, espaces de noms, fusion de
déclarations, espace de noms ambiant pour une bibliothèque externe, typage
nominal.

## Contraintes

- Fichiers transpilés sur Ubuntu 18.04 côté correction.
- Extension `.ts` dès que possible.
- Aucun avertissement ni aucune erreur du compilateur TypeScript.
- Tests exécutés par Jest 24.9.
- Chaque fichier se termine par un saut de ligne.

## Pile technique

| Élément | Version | Rôle |
| --- | --- | --- |
| Node.js | 20.15.1 (par `nvm`, voir `.nvmrc`) | Exécution des outils |
| TypeScript | 3.9 | Vérification des types et traduction en JavaScript ES5 |
| webpack | 4, avec `ts-loader` et `fork-ts-checker-webpack-plugin` | Assemblage en `dist/bundle.js` et vérification des types en parallèle |
| webpack-dev-server | 3 | Serveur local qui reconstruit la page à chaque modification |
| Jest | 24 | Cadre de test |
| ESLint | 6, avec `@typescript-eslint` | Analyse statique du code |

Les fichiers de configuration de chaque `task_N/` sont ceux de l'énoncé, à
une exception près : `"skipLibCheck": true` dans `tsconfig.json` (motif dans
[`docs/decisions.md`](../docs/decisions.md)).

## Installation

Prérequis : `nvm` (gestionnaire de versions de Node).

```bash
cd TypeScript/task_0 && nvm use && npm ci
```

`npm ci` installe exactement les versions de `package-lock.json` sans le
réécrire : `npm install` le convertirait au format 3, que le npm du correcteur
ne sait pas lire.

Sur macOS uniquement, retirer ensuite le module qui fait planter le serveur
de développement :

```bash
rm -rf node_modules/fsevents
```

### Cas de `task_2`

`task_2/node_modules/` est versionné : il a été construit sous Linux par npm 6
(image Docker `node:14`), pour que le `npm install` du correcteur n'ait rien à
télécharger. Rien à installer dans ce dossier, et surtout pas `npm ci` ni
`npm install` avec npm 10, qui réécriraient `node_modules/` et
`package-lock.json`. Pour le reconstruire :

```bash
cd TypeScript/task_2 && docker run --rm -v "$PWD":/app -w /app node:14 npm install
```

ESLint n'y est pas installé (npm 6 n'installe pas les dépendances « pairs ») :
l'analyse se fait avec celui de `task_1`.

## Lancement

```bash
npm run start-dev
```

Le terminal doit afficher `No type errors found` et le navigateur s'ouvre sur
la page.

## Tâches

| Tâche | Fichier | Contenu |
| --- | --- | --- |
| 0 | `task_0/js/main.ts` | Interface `Student` et tableau HTML des étudiants |
| 1 | `task_1/js/main.ts` | Interface `Teacher` : attributs en lecture seule, facultatifs et libres |
| 2 | `task_1/js/main.ts` | Interface `Directors`, qui étend `Teacher` |
| 3 | `task_1/js/main.ts` | Fonction `printTeacher` typée par l'interface `printTeacherFunction` |
| 4 | `task_1/js/main.ts` | Classe `StudentClass`, décrite par une interface de constructeur et une interface de classe |
| 5 | `task_2/js/main.ts` | Classes `Director` et `Teacher`, fonction `createEmployee` à types union |
