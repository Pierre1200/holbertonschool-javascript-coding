# TypeScript — cours

Ce cours reprend les notions du projet TypeScript dans l'ordre où il faut les
comprendre, avec les exemples des tâches. La fiche
`docs/cheatsheet-typescript.md` en est le résumé à garder sous la main.

## Avant de commencer

**Objectifs du projet.** À la fin, tu dois savoir expliquer sans aide :

- les types de base de TypeScript ;
- les interfaces, les classes et les fonctions typées ;
- comment manipuler le DOM avec TypeScript ;
- les types génériques ;
- les espaces de noms et la fusion de déclarations ;
- comment décrire une bibliothèque JavaScript par une déclaration ambiante ;
- le typage nominal de base, par une marque.

**Comment lire ce cours.** Les rappels d'abord, puis les chapitres dans
l'ordre. Chacun se termine par les erreurs fréquentes. Tous les résultats
cités ont été obtenus avec TypeScript 3.9.10 et Node 20.15.1, en compilant
et en exécutant le code. L'auto-évaluation, à la fin, sert à vérifier que
tout est acquis.

## Rappels — les bases à avoir

### Ce qu'est TypeScript

**TypeScript** est JavaScript avec des types. Le navigateur et Node ne savent
pas l'exécuter : le compilateur `tsc` le **transpile** (le traduit) en
JavaScript. Pendant cette traduction, il vérifie les types et signale chaque
incohérence par un code d'erreur, par exemple `TS2322`.

Point essentiel : **les types disparaissent à la compilation**. Ils servent à
trouver les erreurs avant l'exécution, jamais pendant. Une interface ne
produit aucune ligne de JavaScript :

```typescript
interface Student { firstName: string; }
const s: Student = { firstName: 'Ada' };
```

devient, en JavaScript :

```js
var s = { firstName: 'Ada' };
```

### Les objets et les fonctions

```js
const row = { firstName: 'Guillaume' };          // objet : des clés et des valeurs
row.firstName;                                   // 'Guillaume'
const initial = (name) => name.charAt(0);        // fonction fléchée
`${initial('John')}. Doe`;                       // gabarit : 'J. Doe'
const updated = { ...row, age: 23 };             // décomposition : copie de row, plus age
```

La décomposition (`...row`) crée un **nouvel** objet : `row` n'est pas modifié.

### Le type d'une valeur à l'exécution

`typeof` renvoie le type d'une valeur, sous forme de texte. `instanceof` teste
si un objet a été créé par une classe :

| Expression | Résultat |
| --- | --- |
| `typeof '200'` | `'string'` |
| `typeof 200` | `'number'` |
| `typeof undefined` | `'undefined'` |
| `typeof null` | `'object'` |
| `typeof []` | `'object'` |
| `typeof (() => 1)` | `'function'` |
| `new Director() instanceof Director` | `true` |
| `new Director() instanceof Teacher` | `false` |

### Les modules et les scripts

Un fichier qui contient un `import` ou un `export` au premier niveau est un
**module** : ce qu'il déclare lui reste propre. Sans eux, c'est un **script** :
tout ce qu'il déclare est global, partagé avec les autres scripts. Deux scripts
qui déclarent chacun `const total` sont en conflit :

```
TS2451: Cannot redeclare block-scoped variable 'total'.
```

Il suffit d'un `export` dans l'un des deux pour que l'erreur disparaisse. Cette
différence compte au chapitre 10.

### Les outils du projet

Chaque tâche a son dossier `task_N/` avec la même configuration :

| Fichier | Rôle |
| --- | --- |
| `package.json` | Dépendances et commandes (`npm run start-dev`, `npm run build`) |
| `tsconfig.json` | Options du compilateur TypeScript |
| `webpack.config.js` | Construction de `dist/bundle.js` à partir de `js/main.ts` |
| `.eslintrc.js` | Règles d'analyse du code (ESLint) |

Les options de `tsconfig.json` :

| Option | Effet |
| --- | --- |
| `"target": "es5"` | Produit du JavaScript ES5, lisible par les anciens navigateurs |
| `"module": "es6"` | Garde les `import` et `export` pour webpack |
| `"noImplicitAny": true` | Refuse un type `any` deviné en silence |
| `"allowJs": true` | Accepte d'importer des fichiers `.js` |
| `"moduleResolution": "node"` | Cherche les modules comme Node, dans `node_modules/` |
| `"sourceMap": true` | Relie le JavaScript produit aux lignes TypeScript, pour déboguer |
| `"outDir": "./dist/"` | Dossier des fichiers produits |

**webpack** est un *bundler* : il part de `js/main.ts`, suit les imports et
assemble tout dans `dist/bundle.js`, avec une page `dist/index.html` qui le
charge. Le *loader* `ts-loader` traduit les fichiers `.ts` ; avec
`transpileOnly: true`, il traduit sans vérifier, pour aller vite. La
vérification des types tourne en parallèle dans
`fork-ts-checker-webpack-plugin`, qui affiche `No type errors found` quand tout
est correct.

**ESLint** analyse le code et signale les écritures déconseillées. Par
exemple, `@typescript-eslint/no-explicit-any` avertit à chaque `any`, et
`@typescript-eslint/class-name-casing` exige un nom d'interface en
PascalCase (`PrintTeacherFunction`, pas `printTeacherFunction`).

## Chapitre 1 — Types de base, annotations et inférence

### L'annotation

Une **annotation** fixe le type d'une variable, d'un paramètre ou d'un retour,
après deux-points :

```typescript
const age: number = 36;
const name: string = 'Ada';
const fullTime: boolean = false;
function log(message: string): void {  // void : ne renvoie rien
  console.log(message);
}
```

| Type | Valeurs |
| --- | --- |
| `string` | Texte |
| `number` | Nombre, entier ou décimal |
| `boolean` | `true` ou `false` |
| `void` | Absence de retour d'une fonction |
| `any` | N'importe quoi : la vérification est désactivée |
| `null`, `undefined` | Absence de valeur |

### L'inférence

Sans annotation, TypeScript **déduit** le type de la première valeur. C'est
l'inférence :

```typescript
let count = 3;      // déduit : number
count = 'trois';    // TS2322: Type '"trois"' is not assignable to type 'number'.
```

L'inférence suffit pour une variable initialisée. Pour un paramètre de
fonction, il n'y a pas de valeur à observer : avec `noImplicitAny`, il faut
l'annoter.

```typescript
function double(n) { return n * 2; }
// TS7006: Parameter 'n' implicitly has an 'any' type.
```

### Pourquoi éviter `any`

`any` accepte tout et désactive toute vérification sur la variable : on
retrouve JavaScript sans filet. ESLint le signale par un avertissement.

### Erreurs fréquentes

- **Oublier le type d'un paramètre** : TS7006 avec `noImplicitAny`.
- **Croire que l'annotation agit à l'exécution** : elle est effacée ; seule la
  compilation vérifie.
- **Mettre `any` pour faire taire une erreur** : l'erreur reviendra, à
  l'exécution cette fois.

## Chapitre 2 — Interfaces

### Le contrat de forme

Une **interface** décrit la forme d'un objet : les noms et les types de ses
propriétés. Tâche 0 :

```typescript
interface Student {
  firstName: string;
  lastName: string;
  age: number;
  location: string;
}

const student1: Student = { firstName: 'Ada', lastName: 'Lovelace', age: 36, location: 'London' };
```

Le compilateur compare chaque objet au contrat :

```typescript
interface Student { firstName: string; age: number; }
const a: Student = { firstName: 'Ada' };
// TS2741: Property 'age' is missing in type '{ firstName: string; }' but required in type 'Student'.
const b: Student = { firstName: 'Ada', age: 36, city: 'London' };
// TS2322: Object literal may only specify known properties, and 'city' does not exist in type 'Student'.
```

### Lecture seule, facultatif, signature d'index

Tâche 1 :

```typescript
interface Teacher {
  readonly firstName: string;   // fixé à la création
  readonly lastName: string;
  fullTimeEmployee: boolean;    // obligatoire et modifiable
  yearsOfExperience?: number;   // facultatif : peut manquer
  location: string;
  [propName: string]: any;      // signature d'index : tout autre attribut
}

const teacher3: Teacher = {
  firstName: 'John',
  fullTimeEmployee: false,
  lastName: 'Doe',
  location: 'London',
  contract: false,              // accepté grâce à la signature d'index
};
```

- **`readonly`** : `teacher3.firstName = 'Jane'` donne
  `TS2540: Cannot assign to 'firstName' because it is a read-only property.`
  La protection n'existe qu'à la compilation : en JavaScript, en contournant
  le type, l'affectation passe et `firstName` vaut `'Jane'`.
- **`?`** : l'attribut peut être absent ; sa valeur est alors `undefined`.
- **Signature d'index** : `[propName: string]: any` accepte n'importe quelle
  clé texte. Tous les attributs nommés doivent être compatibles avec son type.
  Avec `string` au lieu de `any`, l'attribut booléen est refusé :
  `TS2411: Property 'fullTimeEmployee' of type 'boolean' is not assignable to string index type 'string'.`

### L'héritage avec `extends`

Une interface peut reprendre tous les attributs d'une autre et en ajouter.
Tâche 2 :

```typescript
interface Directors extends Teacher {
  numberOfReports: number;
}

const director1: Directors = {
  firstName: 'John',
  lastName: 'Doe',
  location: 'London',
  fullTimeEmployee: true,
  numberOfReports: 17,
};
```

Les règles de `Teacher` s'appliquent toujours : `firstName` reste en lecture
seule, `location` reste obligatoire. Un `Directors` peut être utilisé partout
où un `Teacher` est attendu, puisqu'il a tout ce qu'un `Teacher` exige.

### Le typage structurel

TypeScript compare les types **par leur forme**, pas par leur nom. Deux
interfaces de même forme sont interchangeables :

```typescript
interface A { credits: number; }
interface B { credits: number; }
function sumA(x: A, y: A): A { return { credits: x.credits + y.credits }; }
const b: B = { credits: 2 };
sumA(b, b);   // accepté : B a la forme de A
```

Ce comportement explique le chapitre 5 (le resserrement) et le chapitre 11
(la marque).

### Erreurs fréquentes

- **Confondre obligatoire et non modifiable** : seul `readonly` interdit la
  modification.
- **Typer la signature d'index trop étroitement** : TS2411 dès qu'un attribut
  nommé a un autre type.
- **Croire qu'une interface vérifie les données à l'exécution** : elle est
  effacée ; une donnée venue d'un serveur n'est pas contrôlée.

## Chapitre 3 — Typer une fonction

### Paramètres et retour

On annote chaque paramètre et le retour :

```typescript
const printTeacher = (firstName: string, lastName: string): string =>
  `${firstName.charAt(0)}. ${lastName}`;

printTeacher('John', 'Doe');   // 'J. Doe'
```

À l'appel, le compilateur vérifie le nombre et le type des arguments :

```
printTeacher('John');      TS2554: Expected 2 arguments, but got 1.
printTeacher('John', 1);   TS2345: Argument of type '1' is not assignable to parameter of type 'string'.
```

### L'interface de fonction

Une interface peut aussi décrire une fonction, par une **signature d'appel** :
les paramètres entre parenthèses, puis le type de retour. Tâche 3 :

```typescript
// eslint-disable-next-line @typescript-eslint/class-name-casing
interface printTeacherFunction {
  (firstName: string, lastName: string): string;
}

const printTeacher: printTeacherFunction = (firstName: string, lastName: string): string =>
  `${firstName.charAt(0)}. ${lastName}`;
```

Avec l'interface, répéter les types des paramètres devient facultatif :
`(a, b) => …` est accepté, les types en sont déduits.

Le nom `printTeacherFunction`, imposé par l'énoncé, commence par une
minuscule : ESLint le refuse (`class-name-casing`). Le commentaire
`eslint-disable-next-line` désactive cette règle pour la seule ligne suivante.

### Ce que devient la fonction

En ES5, le gabarit devient une concaténation :

```js
var printTeacher = function (firstName, lastName) { return firstName.charAt(0) + ". " + lastName; };
```

### Erreurs fréquentes

- **Oublier le type de retour** : il est déduit, mais l'écrire documente
  l'intention et détecte un `return` oublié.
- **Désactiver ESLint pour tout le fichier** : une désactivation se limite à la
  ligne concernée.

## Chapitre 4 — Classes et interfaces

### La classe

Une **classe** est un modèle d'objets : des propriétés, un constructeur et des
méthodes. `new` crée une **instance**. `implements` oblige la classe à
respecter une interface.

### Deux interfaces : l'instance et le constructeur

Tâche 4. L'interface de classe décrit l'instance, c'est-à-dire ses méthodes.
Le constructeur n'appartient pas à l'instance : il a sa propre interface, avec
une **signature de construction** `new(...)` :

```typescript
interface StudentConstructor {
  new(firstName: string, lastName: string): StudentClassInterface;
}

interface StudentClassInterface {
  workOnHomework(): string;
  displayName(): string;
}

const StudentClass: StudentConstructor = class StudentClass implements StudentClassInterface {
  firstName: string;
  lastName: string;

  constructor(firstName: string, lastName: string) {
    this.firstName = firstName;
    this.lastName = lastName;
  }

  workOnHomework(): string {
    return 'Currently working';
  }

  displayName(): string {
    return this.firstName;
  }
};

const student: StudentClassInterface = new StudentClass('John', 'Doe');
student.displayName();     // 'John'
student.workOnHomework();  // 'Currently working'
```

`const StudentClass = class …` est une **expression de classe** : la classe est
une valeur rangée dans une constante. C'est ce qui permet de la typer par
`StudentConstructor`. L'instruction se termine par un point-virgule.

### Ce que devient la classe

En ES5, une classe devient une fonction constructeur ; chaque méthode est
placée sur son `prototype`, partagé par toutes les instances :

```js
var StudentClass = (function () {
    function StudentClass(f) { this.firstName = f; }
    StudentClass.prototype.displayName = function () { return this.firstName; };
    return StudentClass;
}());
```

### Erreurs fréquentes

- **Oublier une méthode de l'interface** :
  `TS2420: Class 'C' incorrectly implements interface 'I'. Property 'workOnHomework' is missing…`
- **Mettre le constructeur dans l'interface de classe** : il se décrit à part,
  avec `new`.
- **Oublier de déclarer les propriétés** : `firstName: string;` avant le
  constructeur, sinon `this.firstName` est refusé (TS2339).

## Chapitre 5 — Unions, resserrement et prédicats de type

### Le type union

`A | B` accepte une valeur de type A ou de type B. Tâche 5 :

```typescript
function createEmployee(salary: number | string): Director | Teacher {
  if (typeof salary === 'number' && salary < 500) {
    return new Teacher();
  }
  return new Director();
}

createEmployee(200);     // Teacher {}
createEmployee(1000);    // Director {}
createEmployee('$500');  // Director {}
createEmployee(true);    // TS2345: Argument of type 'true' is not assignable to parameter of type 'string | number'.
```

Le test `typeof salary === 'number'` vient en premier pour une raison
précise : JavaScript convertit un texte en nombre pour comparer, et
`'200' < 500` vaut `true`. Sans ce test, un salaire en texte pourrait donner un
`Teacher`.

### Ce qu'on peut faire sur une union

Sur une valeur `Director | Teacher`, seuls les membres **communs** aux deux
sont utilisables :

```typescript
employee.workFromHome();       // accepté : les deux classes l'ont
employee.workDirectorTasks();  // TS2339: Property 'workDirectorTasks' does not exist on type 'Director | Teacher'.
```

### Le resserrement

Après un test, TypeScript **resserre** le type : il réduit l'union à ce qui
reste possible. `typeof` et `instanceof` resserrent :

```typescript
if (employee instanceof Director) {
  employee.workDirectorTasks();   // ici, employee est un Director
}
```

### Le prédicat de type

Pour regrouper le test dans une fonction réutilisable, on lui donne un type de
retour spécial, un **prédicat de type** `param is Type`. Tâche 6 :

```typescript
export function isDirector(employee: DirectorInterface | TeacherInterface): employee is Director {
  return employee instanceof Director;
}

export function executeWork(employee: DirectorInterface | TeacherInterface): string {
  const result = isDirector(employee) ? employee.workDirectorTasks() : employee.workTeacherTasks();
  console.log(result);
  return result;
}

executeWork(createEmployee(200));   // affiche 'Getting to work'
executeWork(createEmployee(1000));  // affiche 'Getting to director tasks'
```

Si `isDirector` renvoie `true`, TypeScript sait que `employee` est un
`Director`. Dans l'autre branche, il retire de l'union ce qui a la forme d'un
`Director` : `DirectorInterface` a les mêmes méthodes, donc il ne reste que
`TeacherInterface`, qui possède `workTeacherTasks()`.

L'écriture `condition ? a : b` est l'**opérateur ternaire** : il vaut `a` si la
condition est vraie, `b` sinon.

### Erreurs fréquentes

- **Renvoyer `boolean` au lieu d'un prédicat** : la fonction marche, mais le
  type n'est pas resserré ; `workDirectorTasks()` reste refusé (TS2339).
- **Comparer avant de tester le type** : `'200' < 500` vaut `true`.
- **Croire que le prédicat existe à l'exécution** : `isDirector` renvoie un
  simple `true` ou `false` ; seul `instanceof` fait le vrai test.

## Chapitre 6 — Types littéraux et alias

### Le type littéral

Un **type littéral** n'accepte qu'une valeur précise. Réunis par une union, les
types littéraux forment une liste fermée. Le mot-clé `type` donne un nom à ce
type : c'est un **alias**. Tâche 7 :

```typescript
export type Subjects = 'Math' | 'History';

export function teachClass(todayClass: Subjects): string {
  if (todayClass === 'Math') {
    return 'Teaching Math';
  }
  return 'Teaching History';
}

teachClass('Math');      // 'Teaching Math'
teachClass('History');   // 'Teaching History'
teachClass('English');   // TS2345: Argument of type '"English"' is not assignable to parameter of type 'Subjects'.
```

Un seul `if` suffit : si la valeur n'est pas `'Math'`, TypeScript sait qu'il
ne reste que `'History'`. C'est encore un resserrement.

### Alias ou interface

Les deux décrivent un objet, mais une interface déclarée deux fois **fusionne**
(chapitre 10), alors qu'un alias déclaré deux fois est une erreur :
`TS2300: Duplicate identifier 'Subjects'.` Un alias peut en plus nommer une
union ou un type littéral, ce qu'une interface ne sait pas faire.

Comme l'interface, l'alias est effacé : `const k: Kind = 'a'` devient
`var k = 'a';`.

### Erreurs fréquentes

- **Typer le paramètre en `string`** : `'English'` serait accepté ; le type
  littéral transforme une faute de frappe en erreur de compilation.
- **Déclarer deux fois le même alias** : TS2300.

## Chapitre 7 — Types génériques

### Le principe

Un **type générique** prend un autre type en paramètre, entre chevrons. Tâche
0 :

```typescript
const studentsList: Array<Student> = [student1, student2];
```

`Array<Student>` est un tableau dont chaque élément est un `Student`.
`Student[]` est une autre écriture du même type : l'un s'affecte à l'autre sans
erreur.

### Une fonction générique

Une fonction peut elle aussi recevoir un type en paramètre, noté `T` par
convention. Le type est déduit à l'appel :

```typescript
function first<T>(list: T[]): T {
  return list[0];
}

const n: number = first([1, 2]);   // T vaut number
const s: string = first([1, 2]);   // TS2322: Type 'number' is not assignable to type 'string'.
```

Le générique garde le lien entre l'entrée et la sortie : avec `any`, `first`
renverrait `any` et la seconde ligne passerait sans erreur.

### Erreurs fréquentes

- **Remplacer un générique par `any`** : on perd le lien entre les types
  d'entrée et de sortie.

## Chapitre 8 — TypeScript et le DOM

### Les types des éléments

Le **DOM** (*Document Object Model*) est la page HTML vue comme des objets que
le code peut modifier. TypeScript fournit un type pour chaque élément :
`document.createElement('table')` renvoie un `HTMLTableElement`, qui donne
accès aux méthodes propres aux tableaux. Tâche 0 :

```typescript
const table: HTMLTableElement = document.createElement('table');
const tbody: HTMLTableSectionElement = document.createElement('tbody');

studentsList.forEach((student: Student): void => {
  const row: HTMLTableRowElement = tbody.insertRow();        // ajoute un <tr>
  const nameCell: HTMLTableCellElement = row.insertCell();   // ajoute un <td>
  const locationCell: HTMLTableCellElement = row.insertCell();
  nameCell.textContent = student.firstName;
  locationCell.textContent = student.location;
});

table.appendChild(tbody);
document.body.appendChild(table);
```

Pour un étudiant, le résultat est :
`<table><tbody><tr><td>Ada</td><td>London</td></tr></tbody></table>`.

Ces types viennent de la bibliothèque `dom`, livrée avec TypeScript et chargée
par défaut pour une cible `es5`.

### `textContent` plutôt que `innerHTML`

`textContent` insère du texte brut. `innerHTML` interprète le texte comme du
HTML : avec la valeur `<b>Ada</b>`, `textContent` affiche les balises telles
quelles, alors qu'`innerHTML` crée un élément `<b>`. Une donnée qui contient
du HTML, voire un script, ne doit donc jamais passer par `innerHTML`.

### Récupérer un élément existant

`document.getElementById` renvoie un `HTMLElement` générique. Pour un champ de
formulaire, il faut préciser le type par une **assertion** `as` :

```typescript
const input: HTMLInputElement = document.getElementById('name');
// TS2740: Type 'HTMLElement' is missing the following properties from type 'HTMLInputElement'…
const ok = document.getElementById('name') as HTMLInputElement;  // accepté
```

L'assertion est une promesse faite au compilateur, pas une vérification : si
l'élément n'est pas un champ, l'erreur apparaîtra à l'exécution.

### Erreurs fréquentes

- **Utiliser `innerHTML` pour une donnée** : risque d'injection de code.
- **Abuser de `as`** : l'assertion fait taire le compilateur sans rien
  contrôler.

## Chapitre 9 — Fichiers de déclaration et bibliothèques JavaScript

### Le problème

La tâche 8 fournit `crud.js`, une bibliothèque écrite en JavaScript, donc sans
types. Avec `noImplicitAny` et sans `allowJs`, l'importer est refusé :

```
TS7016: Could not find a declaration file for module './crud.js'. '…/crud.js' implicitly has an 'any' type.
```

### Le fichier de déclaration

Un fichier **`.d.ts`** ne contient que des types, sans code exécutable. Il
décrit du code qui existe ailleurs : on dit qu'il est **ambiant**. Le mot-clé
`declare` annonce une forme sans corps. `crud.d.ts` :

```typescript
import { RowID, RowElement } from './interface';

export declare function insertRow(row: RowElement): number;
export declare function deleteRow(rowId: RowID): void;
export declare function updateRow(rowId: RowID, row: RowElement): number;
```

Les types partagés vivent dans `interface.ts` :

```typescript
export type RowID = number;

export interface RowElement {
  firstName: string;
  lastName: string;
  age?: number;
}
```

Placé à côté de `crud.js`, `crud.d.ts` est lu en priorité quand on importe
`./crud.js`, même avec `allowJs` : si la déclaration annonce un retour
`string`, l'affectation à un `number` est refusée (TS2322). Un `.d.ts` ne
produit aucun fichier JavaScript.

### La directive triple barre oblique

```typescript
/// <reference path="./crud.d.ts" />
```

Ce commentaire spécial, en tête de fichier, inclut un fichier de déclaration
dans la compilation. C'est l'ancienne méthode : aujourd'hui l'`import` suffit,
et ESLint la signale (`@typescript-eslint/triple-slash-reference`). Elle reste
utile pour les scripts sans modules, au chapitre 10.

### L'utilisation

`main.ts` de la tâche 8 :

```typescript
import { RowID, RowElement } from './interface';
import * as CRUD from './crud.js';     // toutes les fonctions, sous le nom CRUD

const row: RowElement = {
  firstName: 'Guillaume',
  lastName: 'Salva',
};

const newRowID: RowID = CRUD.insertRow(row);
const updatedRow: RowElement = { ...row, age: 23 };

CRUD.updateRow(newRowID, updatedRow);
CRUD.deleteRow(newRowID);
```

Chaque appel est vérifié par les types de `crud.d.ts`. Compilé, l'import
devient `var CRUD = require("./crud.js");` et la décomposition devient un appel
à la fonction auxiliaire `__assign`, qui recopie les champs.

### Erreurs fréquentes

- **Écrire du code dans un `.d.ts`** : il ne contient que des signatures,
  avec `declare`.
- **Lire un attribut facultatif sans test** : sans l'option `strict`,
  `row.age.toFixed()` compile, puis échoue à l'exécution avec
  `TypeError: Cannot read properties of undefined (reading 'toFixed')`.

## Chapitre 10 — Espaces de noms et fusion de déclarations

### L'espace de noms

Un **espace de noms** (`namespace`) regroupe des déclarations sous un nom
commun, pour éviter les collisions entre scripts globaux. Seuls les éléments
marqués `export` sont visibles au-dehors, avec le préfixe : `Subjects.Cpp`.

```typescript
namespace Subjects { interface Hidden { a: number; } export class Cpp {} }
const h: Subjects.Hidden = { a: 1 };   // TS2694: Namespace 'Subjects' has no exported member 'Hidden'.
const c = new Subjects.Cpp();          // accepté
```

Compilé, l'espace de noms devient un objet rempli par une fonction exécutée
immédiatement :

```js
var Subjects;
(function (Subjects) {
    var Cpp = (function () { function Cpp() {} return Cpp; }());
    Subjects.Cpp = Cpp;   // exporté : rangé dans l'objet
    var hidden = 1;       // non exporté : reste local
})(Subjects || (Subjects = {}));
```

`Subjects || (Subjects = {})` réutilise l'objet s'il existe déjà : c'est ce qui
permet d'étaler un même espace de noms sur plusieurs fichiers.

### La fusion de déclarations

Deux interfaces de même nom, dans le même espace de noms, **fusionnent** en
une seule. Tâche 9, `Teacher.ts` :

```typescript
namespace Subjects {
  export interface TeacherInterface {
    firstName: string;
    lastName: string;
  }

  export interface Teacher extends TeacherInterface {}
}
```

`Cpp.ts` ajoute un attribut à `Teacher` sans toucher à `Teacher.ts` :

```typescript
/// <reference path="Subject.ts" />

namespace Subjects {
  export interface Teacher {
    experienceTeachingC?: number;
  }

  export class Cpp extends Subject {
    getRequirements(): string {
      return 'Here is the list of requirements for Cpp';
    }

    getAvailableTeacher(): string {
      if (!this.teacher.experienceTeachingC) {
        return 'No available teacher';
      }
      return `Available Teacher: ${this.teacher.firstName}`;
    }
  }
}
```

`React.ts` et `Java.ts` font de même avec `experienceTeachingReact` et
`experienceTeachingJava`. Une fois tous les fichiers lus, `Teacher` possède
les cinq attributs. `TeacherInterface`, lui, ne fusionne avec rien : y mettre
`experienceTeachingC` est refusé (TS2322).

`!this.teacher.experienceTeachingC` est vrai si l'attribut est absent
(`!undefined` vaut `true`) ou vaut 0 (`!0` vaut `true`).

### La classe mère et le mutateur

`Subject.ts` définit ce que toutes les matières partagent :

```typescript
/// <reference path="Teacher.ts" />

namespace Subjects {
  export class Subject {
    teacher: Teacher;

    setTeacher(teacher: Teacher): void {
      this.teacher = teacher;
    }
  }
}
```

`setTeacher` est un **mutateur** : une méthode qui modifie un attribut.
`Cpp extends Subject` hérite de `teacher` et de `setTeacher`.

### Le rôle des directives

Ces fichiers n'ont ni `import` ni `export` au premier niveau : ce sont des
scripts. La directive `/// <reference path="…" />` déclare de quel fichier
chacun dépend :

- compilé seul sans sa directive, `Cpp.ts` ne connaît pas `Subject` :
  `TS2552: Cannot find name 'Subject'.` ;
- compilé avec `--outFile` à partir du seul `Cpp.ts`, il entraîne `Subject.ts`
  et `Teacher.ts`, placés avant lui dans le fichier produit.

L'ordre compte à l'exécution : une classe ne peut hériter que d'une classe déjà
définie. Dans le mauvais ordre, le compilateur prévient
(`TS2449: Class 'Subject' used before its declaration.`) et l'exécution échoue
(`TypeError: Object prototype may only be an Object or null: undefined`).

### L'utilisation depuis `main.ts`

Tâche 10 :

```typescript
/// <reference path="./subjects/Teacher.ts" />
/// <reference path="./subjects/Subject.ts" />
/// <reference path="./subjects/Cpp.ts" />
/// <reference path="./subjects/React.ts" />
/// <reference path="./subjects/Java.ts" />

export const cpp: Subjects.Cpp = new Subjects.Cpp();
export const java: Subjects.Java = new Subjects.Java();
export const react: Subjects.React = new Subjects.React();

export const cTeacher: Subjects.Teacher = {
  firstName: 'Guillaume',
  lastName: 'Salva',
  experienceTeachingC: 10,
};

console.log('C++');
cpp.setTeacher(cTeacher);
console.log(cpp.getRequirements());
console.log(cpp.getAvailableTeacher());
```

Puis de même pour Java et React. Sortie :

```
C++
Here is the list of requirements for Cpp
Available Teacher: Guillaume
Java
Here is the list of requirements for Java
No available teacher
React
Here is the list of requirements for React
No available teacher
```

`cTeacher` est typé `Subjects.Teacher`, et non `TeacherInterface` : seul
`Teacher` a reçu `experienceTeachingC` par fusion.

### Erreurs fréquentes

- **Oublier `export` dans l'espace de noms** : l'élément reste invisible
  (TS2694 pour un type).
- **Oublier une directive** : `Subject` inconnu (TS2552).
- **Ajouter l'attribut à la mauvaise interface** : seule celle qui porte le
  même nom fusionne.
- **ESLint et les espaces de noms** : la configuration recommandée les signale
  (`@typescript-eslint/no-namespace`), parce que les modules les remplacent
  dans le code moderne. La tâche 9 les impose, sans configuration ESLint.

## Chapitre 11 — Typage nominal par marque

### Le problème du typage structurel

Le chapitre 2 l'a montré : deux interfaces de même forme sont
interchangeables. Pour des crédits majeurs et des crédits mineurs, c'est un
défaut : on pourrait additionner des crédits mineurs avec une fonction faite
pour les majeurs, sans aucune erreur.

Le **typage nominal** distingue les types par leur nom, même à forme égale.
TypeScript ne le fait pas nativement ; la **convention de marque** l'imite.

### La marque

On ajoute à chaque interface une propriété dont le type est une valeur
littérale différente. Tâche 11 :

```typescript
export interface MajorCredits {
  credits: number;
  brand: 'major';
}

export interface MinorCredits {
  credits: number;
  brand: 'minor';
}

export function sumMajorCredits(subject1: MajorCredits, subject2: MajorCredits): MajorCredits {
  return { credits: subject1.credits + subject2.credits, brand: 'major' };
}

export function sumMinorCredits(subject1: MinorCredits, subject2: MinorCredits): MinorCredits {
  return { credits: subject1.credits + subject2.credits, brand: 'minor' };
}
```

Les formes diffèrent désormais, et le mélange est refusé :

```
sumMajorCredits(math, art);
TS2345: Argument of type 'MinorCredits' is not assignable to parameter of type 'MajorCredits'.
  Types of property 'brand' are incompatible.

const plain: MajorCredits = { credits: 3 };
TS2741: Property 'brand' is missing in type '{ credits: number; }' but required in type 'MajorCredits'.
```

Avec deux matières de 6 crédits, `sumMajorCredits` renvoie
`{ credits: 12, brand: 'major' }` : un nouvel objet, qui porte la marque de son
type.

### Erreurs fréquentes

- **Oublier la marque dans l'objet renvoyé** : TS2741.
- **Donner la même valeur de marque aux deux interfaces** : les formes
  redeviennent identiques et le mélange repasse.

## Récapitulatif

| Tâche | Notion | À retenir |
| --- | --- | --- |
| 0 | Interface, générique, DOM | `Array<Student>`, `HTMLTableElement`, `textContent` |
| 1 | Attributs d'interface | `readonly`, `?`, signature d'index |
| 2 | Héritage d'interface | `extends` reprend tout, avec les mêmes règles |
| 3 | Interface de fonction | Signature d'appel `(params): retour` |
| 4 | Classe et constructeur | Deux interfaces ; `new(...)` pour le constructeur |
| 5 | Union | Seuls les membres communs sont utilisables |
| 6 | Prédicat de type | `employee is Director` resserre l'union |
| 7 | Type littéral | Liste fermée de valeurs, nommée par `type` |
| 8 | Fichier de déclaration | `.d.ts` et `declare` typent du JavaScript |
| 9 | Espace de noms, fusion | `export` pour sortir ; même nom, une seule interface |
| 10 | Utilisation d'un espace de noms | Directives, puis préfixe `Subjects.` |
| 11 | Marque | Une propriété littérale rend deux formes distinctes |

## Auto-évaluation

### Questions

- Q1. Que reste-t-il d'une interface dans le JavaScript produit ?
- Q2. Quelle différence entre annotation et inférence ?
- Q3. Pourquoi un paramètre sans type est-il refusé dans ce projet ?
- Q4. `readonly` empêche-t-il la modification à l'exécution ?
- Q5. Pourquoi la signature d'index de `Teacher` est-elle typée `any` ?
- Q6. Pourquoi la tâche 4 a-t-elle deux interfaces ?
- Q7. Que peut-on appeler sur une valeur `Director | Teacher` ?
- Q8. Que change le prédicat `employee is Director` par rapport à `boolean` ?
- Q9. Pourquoi tester `typeof salary === 'number'` avant `salary < 500` ?
- Q10. Alias ou interface : lequel peut être déclaré deux fois ?
- Q11. Quelle est la différence entre `Array<Student>` et `Student[]` ?
- Q12. Pourquoi préférer `textContent` à `innerHTML` ?
- Q13. Que contient un fichier `.d.ts`, et que produit-il ?
- Q14. Comment `Cpp` connaît-il `experienceTeachingC` ?
- Q15. À quoi servent les directives dans les fichiers de `subjects/` ?
- Q16. Pourquoi `MajorCredits` et `MinorCredits` ont-ils une marque ?

### Réponses

- R1. Rien : elle n'existe que pour la vérification.
- R2. L'annotation écrit le type ; l'inférence le déduit de la première valeur.
- R3. `noImplicitAny` refuse un `any` deviné en silence (TS7006).
- R4. Non : la protection n'existe qu'à la compilation (TS2540).
- R5. Tous les attributs nommés doivent être compatibles avec son type ; avec
  `string`, le booléen `fullTimeEmployee` serait refusé (TS2411).
- R6. L'une décrit l'instance, l'autre le constructeur, avec `new(...)`.
- R7. Seulement les membres communs aux deux, comme `workFromHome()`.
- R8. Si la fonction renvoie `true`, le type est resserré à `Director` ; avec
  `boolean`, il reste l'union.
- R9. JavaScript convertit le texte pour comparer : `'200' < 500` vaut `true`.
- R10. L'interface : ses déclarations fusionnent ; un alias répété donne TS2300.
- R11. Aucune : ce sont deux écritures du même type.
- R12. `innerHTML` interprète le HTML ; une donnée pourrait injecter du code.
- R13. Des signatures avec `declare`, sans code ; il ne produit aucun fichier.
- R14. Par fusion : `Cpp.ts` redéclare `Teacher` dans `Subjects`, et les
  déclarations n'en forment qu'une.
- R15. Ces fichiers sont des scripts ; la directive déclare leurs dépendances
  et fixe leur ordre.
- R16. Sans elle, leurs formes seraient identiques et TypeScript les
  confondrait ; la marque imite un typage nominal.
