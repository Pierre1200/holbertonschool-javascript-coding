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

Prérequis : `nvm` (gestionnaire de versions de Node). Les dépendances sont
versionnées dans `node_modules/` de chaque dossier de tâche : rien à
installer.

```bash
cd TypeScript/task_0 && nvm use
```

Ne pas lancer `npm ci` ni `npm install` sur le Mac : ils réécriraient
`node_modules/`. Le `.npmrc` de chaque dossier désactive l'audit de
sécurité et les nouvelles tentatives de téléchargement, qui rendaient
`npm install` trop lent. Pour le reconstruire, sous Linux avec npm 10 :

```bash
rm -rf node_modules && docker run --rm -v "$PWD":/app -w /app node:20 npm ci
```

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
| 6 | `task_2/js/main.ts` | Prédicat de type `isDirector` et fonction `executeWork` |
| 7 | `task_2/js/main.ts` | Type littéral de chaîne `Subjects` et fonction `teachClass` |
| 8 | `task_3/js/interface.ts`, `task_3/js/crud.d.ts`, `task_3/js/main.ts` | Fichier de déclaration de `crud.js`, directive triple barre oblique |
| 9 | `task_4/js/subjects/*.ts` | Espace de noms `Subjects`, fusion de déclarations de `Teacher`, classes `Cpp`, `React` et `Java` |
| 10 | `task_4/js/main.ts` | Constantes `cpp`, `java`, `react` et `cTeacher` exportées, appel des méthodes de chaque matière |
| 11 | `task_5/js/main.ts` | Interfaces `MajorCredits` et `MinorCredits` marquées, fonctions `sumMajorCredits` et `sumMinorCredits` |
