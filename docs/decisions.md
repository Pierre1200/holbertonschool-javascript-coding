# Décisions

Une ligne par arbitrage : le choix retenu, l'alternative écartée, le motif.

| Choix | Alternative écartée | Motif |
| --- | --- | --- |
| Dépôt `holbertonschool-javascript-coding`, dossier `TypeScript`, sous-dossiers `task_N` | Nommage propre au projet (kebab-case) | Emplacement imposé par l'énoncé : le correcteur automatique cherche ces chemins exacts. |
| Les quatre fichiers de configuration (`package.json`, `.eslintrc.js`, `tsconfig.json`, `webpack.config.js`) copiés dans chaque `task_N/`, même quand l'énoncé n'en liste que trois | Configuration partagée à la racine de `TypeScript/`, ou seulement les fichiers listés | Le correcteur vérifie la présence des quatre fichiers dans chaque dossier de tâche (`task_1/.eslintrc.js` exigé bien qu'absent de l'énoncé). |
| `"skipLibCheck": true` ajouté au `tsconfig.json` de l'énoncé | `tsconfig.json` laissé tel quel | npm installe aujourd'hui `@types/node` 26 (par `clean-webpack-plugin` puis `@types/webpack`), illisible pour TypeScript 3.9 : 2617 erreurs dans `node_modules/` empêchent `No type errors found`. Seuls les fichiers de déclaration `.d.ts` échappent à la vérification ; une erreur dans `main.ts` reste signalée (TS2322). |
| Suppression de `node_modules/fsevents` après `npm install` sur macOS | Modification de `package.json` (`overrides`, script `postinstall`) | npm place `fsevents` 1.2.13 là où `chokidar` 3 attend `~2.3.2` : le serveur de développement plante (`fsevents.watch is not a function`). Sans ce module, `chokidar` surveille les fichiers par le mécanisme standard de Node. Correctif local à macOS, fichiers imposés intacts. |
| Node 20.15.1 par `nvm`, fixé dans `TypeScript/.nvmrc` | Node du système (26) | Version des projets ES6 du trimestre, avec laquelle la pile imposée a été testée. `nvm use` trouve le fichier depuis `task_N/` en remontant les dossiers. |
| `package-lock.json` versionné | Fichier ignoré | Il fige les versions exactes installées et testées. |
| `printTeacherFunction` gardé tel quel, avec `// eslint-disable-next-line @typescript-eslint/class-name-casing` | Renommer en `PrintTeacherFunction` | Nom imposé par l'énoncé ; la règle ESLint exige une majuscule initiale. La directive limite l'exception à cette seule ligne. |
