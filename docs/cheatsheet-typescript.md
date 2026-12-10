# TypeScript — aide-mémoire

## Commandes

| Commande | Effet |
| --- | --- |
| `nvm use` | Bascule le terminal sur Node 20.15.1 (lit `TypeScript/.nvmrc`) |
| `npm install` | Installe les outils de `package.json` dans `node_modules/` |
| `rm -rf node_modules/fsevents` | Sur macOS, retire le module qui fait planter le serveur de développement |
| `npm run start-dev` | Serveur de développement : construit, vérifie les types, ouvre la page |
| `npm run build` | Construit `dist/bundle.js` et `dist/index.html` une fois |

## Glossaire

| Terme | Définition |
| --- | --- |
| Transpiler | Traduire un langage en un autre de même niveau, ici TypeScript en JavaScript |
| Bundler | Outil qui assemble un fichier d'entrée et ses imports en un seul fichier (webpack) |
| DOM | Document Object Model : la page HTML vue comme des objets que le code modifie |
