# TypeScript — fiche

Une section par notion du projet : ce que c'est, la syntaxe tirée des
tâches, quand s'en servir, et les questions qu'on peut te poser. Le cours
complet est dans `docs/course-typescript.md`.

## Commandes

Depuis `TypeScript/task_N/`, sauf mention contraire.

| Commande | Effet |
| --- | --- |
| `nvm use` | Bascule le terminal sur Node 20.15.1 (lit `TypeScript/.nvmrc`) |
| `docker run --rm -v "$PWD":/app -w /app node:20 npm ci` | Reconstruit `node_modules/` sous Linux, aux versions exactes de `package-lock.json` |
| `npm run start-dev` | Serveur de développement : construit, vérifie les types, ouvre la page |
| `npm run build` | Construit `dist/bundle.js` et `dist/index.html` une fois |
| `npx eslint js/main.ts` | Analyse le fichier avec les règles de `.eslintrc.js` |
| `npx tsc -p .` | Compile les fichiers `.ts` du dossier dans `dist/` (tâches 9 et 10, sans webpack) |
| `python3 ../holbertonschool-web_back_end/scripts/build-cheatsheet-pdf.py "$PWD/docs/cheatsheet-typescript.md"` | Régénère la fiche en PDF, depuis la racine du dépôt |

## Vue d'ensemble des tâches

| Tâche | Fichier | Instruction clé |
| --- | --- | --- |
| 0 | `task_0/js/main.ts` | `const studentsList: Array<Student>` et `tbody.insertRow()` |
| 1 | `task_1/js/main.ts` | `readonly firstName`, `yearsOfExperience?`, `[propName: string]: any` |
| 2 | `task_1/js/main.ts` | `interface Directors extends Teacher` |
| 3 | `task_1/js/main.ts` | `(firstName: string, lastName: string): string;` |
| 4 | `task_1/js/main.ts` | `new(firstName: string, lastName: string): StudentClassInterface;` |
| 5 | `task_2/js/main.ts` | `typeof salary === 'number' && salary < 500` |
| 6 | `task_2/js/main.ts` | `employee is Director` |
| 7 | `task_2/js/main.ts` | `type Subjects`, union des littéraux `'Math'` et `'History'` |
| 8 | `task_3/js/crud.d.ts`, `task_3/js/main.ts` | `export declare function insertRow(row: RowElement): number;` |
| 9 | `task_4/js/subjects/*.ts` | `namespace Subjects { export interface Teacher { … } }` |
| 10 | `task_4/js/main.ts` | `export const cpp: Subjects.Cpp = new Subjects.Cpp();` |
| 11 | `task_5/js/main.ts` | `brand: 'major';` |

## Correspondances TypeScript et JavaScript

Les types sont effacés : voici ce que `tsc` produit en ES5 pour chaque écriture.

| Écriture TypeScript | JavaScript produit (ES5) |
| --- | --- |
| `interface Student { … }`, `type Kind = …` | Rien |
| `const s: Student = { firstName: 'Ada' };` | `var s = { firstName: 'Ada' };` |
| Gabarit de texte `${firstName.charAt(0)}. ${lastName}` | `firstName.charAt(0) + ". " + lastName` |
| `(a: string): string => …` | `function (a) { return …; }` |
| `class C { m() { … } }` | `function C() {}` et `C.prototype.m = function () { … }` |
| `{ ...row, age: 23 }` | `__assign(__assign({}, row), { age: 23 })` |
| `import * as CRUD from './crud.js';` | `var CRUD = require("./crud.js");` (module `commonjs`) |
| `namespace Subjects { export class Cpp {} }` | Objet `Subjects` rempli par une fonction exécutée aussitôt : `Subjects.Cpp = Cpp;` |
| `export declare function …` (`.d.ts`) | Aucun fichier |
| `readonly firstName` | Rien : l'affectation reste possible à l'exécution |

## 1. Types de base et annotations — tâche 0

**En bref.** Une annotation `nom: type` fixe le type d'une variable, d'un paramètre ou d'un retour. Sans annotation, TypeScript déduit le type de la valeur (inférence). Le compilateur refuse toute valeur du mauvais type.

```typescript
const studentsList: Array<Student> = [student1, student2]; // tableau de Student, forme générique
(student: Student): void => { ... }                        // paramètre typé, ne renvoie rien
```

Types de base : `string`, `number`, `boolean`, `void` (aucun retour), `any` (aucune vérification), `null`, `undefined`.

**Quand s'en servir.** Partout où l'énoncé le demande, et toujours pour les paramètres de fonction : avec `noImplicitAny`, un paramètre sans type est une erreur.

- *Annotation et inférence, quelle différence ?* L'inférence déduit le type de la première valeur : `let count = 3` est un `number`, et `count = 'trois'` est refusé (TS2322). L'annotation l'écrit explicitement.
- *Que fait `noImplicitAny` ?* Il interdit le type `any` deviné en silence : `function double(n)` est refusé (TS7006) tant que `n` n'a pas de type.
- *Pourquoi éviter `any` ?* Il désactive toute vérification sur la variable : on perd l'intérêt de TypeScript.

## 2. Interfaces — tâche 0

**En bref.** Une interface décrit la forme d'un objet : noms et types de ses propriétés. Elle n'existe qu'à la compilation et ne produit aucun JavaScript.

```typescript
interface Student {         // contrat de forme
  firstName: string;        // propriété obligatoire de type texte
  age: number;              // propriété obligatoire de type nombre
}
const student1: Student = { firstName: 'Ada', age: 36 }; // objet vérifié contre le contrat
```

**Quand s'en servir.** Dès qu'un objet de même forme est créé plusieurs fois ou passé à une fonction.

- *Que se passe-t-il si un champ manque ou est en trop ?* Erreur dans les deux cas : propriété manquante (TS2741), propriété inconnue dans un objet littéral (TS2322).
- *Que devient l'interface dans le JavaScript produit ?* Rien : `const s: Student = { firstName: 'Ada' }` devient `var s = { firstName: 'Ada' };`.
- *Interface ou `type` ?* Les deux décrivent un objet. Une interface déclarée deux fois fusionne ses champs ; un `type` déclaré deux fois est une erreur (TS2300).

## 3. Attributs en lecture seule, facultatifs et libres — tâche 1

**En bref.** Dans une interface, `readonly` fige un attribut après la création de l'objet, `?` rend un attribut facultatif, et une signature d'index accepte des attributs non déclarés.

```typescript
interface Teacher {
  readonly firstName: string;  // fixé à la création, plus modifiable ensuite
  fullTimeEmployee: boolean;   // obligatoire et modifiable
  yearsOfExperience?: number;  // facultatif : peut être absent
  [propName: string]: any;     // tout autre attribut, de n'importe quel type
}
```

**Quand s'en servir.** `readonly` pour un identifiant qui ne doit pas changer ; `?` pour une donnée qu'on n'a pas toujours ; la signature d'index pour un objet dont on ne connaît pas toutes les clés à l'avance.

- *Que se passe-t-il si on modifie un attribut `readonly` ?* Erreur de compilation TS2540 ; en JavaScript produit, rien ne l'empêche : la protection n'existe qu'à la compilation.
- *Obligatoire veut-il dire non modifiable ?* Non : `teacher3.location = 'Paris'` est accepté. Seul `readonly` interdit la modification.
- *Pourquoi `[propName: string]: any` et pas `string` ?* Tous les attributs nommés doivent être compatibles avec le type de l'index : avec `string`, `fullTimeEmployee` (booléen) est refusé (TS2411).

## 4. Héritage d'interface avec `extends` — tâche 2

**En bref.** `extends` crée une interface qui reprend tous les attributs d'une autre, avec leurs règles (`readonly`, `?`, signature d'index), et en ajoute.

```typescript
interface Directors extends Teacher {  // tout Teacher, plus ce qui suit
  numberOfReports: number;             // attribut ajouté, obligatoire
}
```

**Quand s'en servir.** Quand un objet est un cas particulier d'un autre : un directeur est un enseignant avec un attribut de plus.

- *Les règles de l'interface parente s'appliquent-elles ?* Oui : un `Directors` sans `location` est refusé (TS2741), et `firstName` reste `readonly` (TS2540).
- *Un `Directors` peut-il être utilisé comme un `Teacher` ?* Oui : `const asTeacher: Teacher = director1` est accepté, il a tout ce qu'un `Teacher` exige.

## 5. Typer une fonction — tâche 3

**En bref.** Une fonction se type par ses paramètres et son retour. Une interface peut décrire une fonction grâce à une signature d'appel : paramètres entre parenthèses, type de retour après `:`.

```typescript
interface printTeacherFunction {
  (firstName: string, lastName: string): string;  // signature d'appel : deux textes, renvoie un texte
}
const printTeacher: printTeacherFunction =        // la fonction doit respecter l'interface
  (firstName: string, lastName: string): string =>
    `${firstName.charAt(0)}. ${lastName}`;        // gabarit de texte : "J. Doe"
```

**Quand s'en servir.** Quand plusieurs fonctions doivent avoir la même forme, ou qu'une fonction est passée en paramètre à une autre.

- *Que vérifie TypeScript à l'appel ?* Le nombre et le type des arguments : `printTeacher('John')` est refusé (TS2554), `printTeacher('John', 1)` aussi (TS2345).
- *Faut-il répéter les types des paramètres ?* Non : avec l'interface, `(a, b) => a + b` est accepté, les types en sont déduits.
- *Que devient le gabarit de texte en ES5 ?* Une concaténation : `firstName.charAt(0) + ". " + lastName`.

## 6. Classes et interfaces — tâche 4

**En bref.** Une classe est un modèle d'objets : propriétés, constructeur, méthodes. `implements` l'oblige à respecter une interface. Le constructeur se décrit à part, par une signature de construction `new(...)`.

```typescript
interface StudentConstructor {
  new(firstName: string, lastName: string): StudentClassInterface;  // appelé avec new, renvoie un élève
}
interface StudentClassInterface {
  displayName(): string;                       // méthode exigée, renvoie un texte
}
const StudentClass: StudentConstructor = class StudentClass implements StudentClassInterface {
  firstName: string;                           // propriétés déclarées avec leur type
  lastName: string;
  constructor(firstName: string, lastName: string) {
    this.firstName = firstName;                // this : l'instance en cours
    this.lastName = lastName;
  }
  displayName(): string {
    return this.firstName;
  }
};                                             // expression de classe : se termine par ;
const student: StudentClassInterface = new StudentClass('John', 'Doe'); // crée une instance
```

L'expression de classe (`const … = class …`) crée la classe et la vérifie contre l'interface de constructeur en une seule instruction ; le nom écrit après `class` n'existe qu'à l'intérieur de ses accolades.

**Quand s'en servir.** Pour fabriquer plusieurs objets qui partagent les mêmes méthodes ; l'interface fixe ce que le reste du code peut utiliser.

- *Pourquoi deux interfaces ?* L'interface de classe décrit l'instance (ses méthodes) ; le constructeur n'appartient pas à l'instance, il lui faut sa propre interface avec `new`.
- *Que se passe-t-il si la classe oublie une méthode ?* Erreur TS2420 : la classe n'implémente pas correctement l'interface.
- *Que devient une classe en ES5 ?* Une fonction constructeur ; chaque méthode est placée sur son `prototype` et partagée par toutes les instances.

## 7. Types union et `typeof` — tâche 5

**En bref.** `A | B` accepte une valeur de type A ou de type B. Sur une valeur de type union, seuls les membres communs aux deux types sont utilisables. `typeof` donne le type d'une valeur à l'exécution (`'number'`, `'string'`…).

```typescript
function createEmployee(salary: number | string): Director | Teacher { // union en entrée et en sortie
  if (typeof salary === 'number' && salary < 500) {                     // nombre ET inférieur à 500
    return new Teacher();
  }
  return new Director();                                                // texte, ou nombre >= 500
}
```

**Quand s'en servir.** Quand une donnée peut légitimement avoir plusieurs formes (un salaire en nombre ou en texte), ou qu'une fonction peut renvoyer plusieurs types d'objets.

- *Que peut-on appeler sur un `Director | Teacher` ?* Seulement les méthodes communes : `workFromHome()` passe, `workDirectorTasks()` est refusé (TS2339).
- *Pourquoi tester `typeof` avant `< 500` ?* JavaScript convertit un texte en nombre pour comparer : `'200' < 500` vaut `true`, alors qu'un salaire en texte doit donner un `Director`.
- *Que se passe-t-il avec un argument d'un autre type ?* Refusé : `createEmployee(true)` donne TS2345.

## 8. Prédicats de type — tâche 6

**En bref.** Un prédicat de type est un type de retour de la forme `param is Type`. La fonction renvoie un booléen, et si elle renvoie `true`, TypeScript considère que `param` est de ce type : il resserre l'union. `instanceof` vérifie à l'exécution qu'un objet a été créé par une classe.

```typescript
function isDirector(employee: DirectorInterface | TeacherInterface): employee is Director { // prédicat
  return employee instanceof Director;                                   // test réel à l'exécution
}

function executeWork(employee: DirectorInterface | TeacherInterface): string { // interfaces en paramètre
  const result = isDirector(employee)
    ? employee.workDirectorTasks()  // branche vraie : employee est un Director
    : employee.workTeacherTasks();  // branche fausse : il ne reste que TeacherInterface
  console.log(result);              // l'énoncé attend un affichage
  return result;                    // et les tests, une valeur de retour
}
```

**Quand s'en servir.** Pour appeler une méthode propre à l'un des types d'une union, en regroupant le test dans une fonction réutilisable.

- *Pourquoi pas un simple `boolean` en retour ?* TypeScript ne resserre pas le type : `workDirectorTasks()` reste refusé sur `Director | Teacher` (TS2339).
- *Que vaut `isDirector(...)` à l'exécution ?* Un simple `true` ou `false` : le prédicat n'existe qu'à la compilation.
- *Pourquoi le `else` connaît-il `workTeacherTasks()` ?* Le typage est structurel : `DirectorInterface` a les mêmes méthodes que `Director`, donc un `false` l'écarte aussi et il ne reste que `TeacherInterface`.
- *Pourquoi afficher et renvoyer ?* L'exemple de l'énoncé appelle `executeWork(...)` sans `console.log` et montre un affichage : la fonction affiche elle-même, et renvoie aussi la valeur pour qu'on puisse la tester.
- *Quelle différence entre `typeof` et `instanceof` ?* `typeof` donne le type primitif (`'number'`, `'string'`) ; `instanceof` teste la classe d'un objet.

## 9. Types littéraux de chaîne — tâche 7

**En bref.** Un type littéral n'accepte qu'une valeur précise (`'Math'`). Réunis par une union, ils forment une liste fermée de valeurs permises. `type` donne un nom (un alias) à ce type ; il est effacé à la compilation.

```typescript
type Subjects = 'Math' | 'History';                 // seules ces deux valeurs sont permises

function teachClass(todayClass: Subjects): string {
  if (todayClass === 'Math') {
    return 'Teaching Math';
  }
  return 'Teaching History';                        // seule valeur restante
}
```

**Quand s'en servir.** Quand une donnée ne peut prendre qu'un petit nombre de valeurs connues (matières, statuts, directions) : une faute de frappe devient une erreur de compilation.

- *Que se passe-t-il avec `teachClass('English')` ?* Refusé à la compilation : TS2345, `'English'` n'appartient pas à `Subjects`.
- *Pourquoi un seul `if` suffit-il ?* Si la valeur n'est pas `'Math'`, TypeScript sait qu'il ne reste que `'History'`.
- *Que reste-t-il de `Subjects` dans le JavaScript produit ?* Rien : comme une interface, l'alias n'existe qu'à la compilation.

## 10. Types génériques — tâche 0

**En bref.** Un type générique prend un autre type en paramètre, entre chevrons. `Array<Student>` est un tableau de `Student`. Une fonction générique reçoit un type `T`, déduit à l'appel, qui relie l'entrée et la sortie.

```typescript
const studentsList: Array<Student> = [student1, student2]; // même type que Student[]
function first<T>(list: T[]): T {                          // T : type des éléments
  return list[0];
}
const n: number = first([1, 2]);                           // T vaut number
```

**Quand s'en servir.** Pour un conteneur ou une fonction qui marche avec n'importe quel type, sans perdre ce type en route.

- *Pourquoi pas `any` ?* `first` renverrait `any` : `const s: string = first([1, 2])` passerait, alors qu'avec `T` c'est une erreur (TS2322).
- *`Array<Student>` ou `Student[]` ?* Deux écritures du même type ; l'un s'affecte à l'autre sans erreur.

## 11. TypeScript et le DOM — tâche 0

**En bref.** TypeScript fournit un type pour chaque élément HTML. `createElement('table')` renvoie un `HTMLTableElement`, ce qui donne accès à ses méthodes propres (`insertRow`).

```typescript
const table: HTMLTableElement = document.createElement('table');     // élément <table> en mémoire
const row: HTMLTableRowElement = tbody.insertRow();                  // ajoute un <tr> et le renvoie
const nameCell: HTMLTableCellElement = row.insertCell();             // ajoute un <td> et le renvoie
nameCell.textContent = student.firstName;                            // texte brut, jamais interprété en HTML
document.body.appendChild(table);                                    // insère le tableau dans la page
```

**Quand s'en servir.** Pour construire une page en JavaScript sans bibliothèque (« Vanilla JavaScript »).

- *D'où viennent les types `HTMLTableElement` et suivants ?* De la bibliothèque `dom` livrée avec TypeScript, chargée par défaut pour une cible `es5`.
- *Pourquoi `textContent` plutôt que `innerHTML` ?* `innerHTML` interprète le texte comme du HTML : une donnée contenant une balise `<script>` pourrait s'exécuter.
- *Comment typer un élément récupéré par `getElementById` ?* Par une assertion : `document.getElementById('name') as HTMLInputElement`.

## 12. Fichiers de déclaration (`.d.ts`) — tâche 8

**En bref.** Un fichier `.d.ts` ne contient que des types, sans code exécutable : il décrit une bibliothèque écrite en JavaScript. Il est ambiant : il décrit du code qui existe ailleurs. Importer `./crud.js` fait lire `crud.d.ts`, placé à côté. La directive triple barre oblique inclut un fichier de déclaration à la compilation.

```typescript
// crud.d.ts : signatures seules, sans corps
import { RowID, RowElement } from './interface';
export declare function insertRow(row: RowElement): number; // declare : forme seule, code ailleurs

// main.ts
/// <reference path="./crud.d.ts" />           // directive : inclut la déclaration
import * as CRUD from './crud.js';              // toutes les fonctions, sous le nom CRUD
const newRowID: RowID = CRUD.insertRow(row);     // appel vérifié par les types de crud.d.ts
const updatedRow: RowElement = { ...row, age: 23 }; // copie de row, plus age
```

**Quand s'en servir.** Pour utiliser une bibliothèque JavaScript sans types fournis : on écrit sa déclaration une fois, et chaque appel est ensuite vérifié.

- *Que contient un `.d.ts` après compilation ?* Rien n'est produit : il n'existe que pour la vérification des types.
- *Pourquoi ESLint signale-t-il la directive ?* C'est l'ancienne méthode ; l'`import` suffit aujourd'hui. On la désactive sur la seule ligne imposée par l'énoncé.
- *Que fait `{ ...row, age: 23 }` ?* Il crée un nouvel objet avec tous les champs de `row`, plus `age` ; `row` n'est pas modifié.

## 13. Espaces de noms et fusion de déclarations — tâches 9 et 10

**En bref.** `namespace` regroupe des déclarations sous un nom commun ; seuls les éléments `export` sont visibles au-dehors (`Subjects.Cpp`). Un espace de noms peut s'étendre sur plusieurs fichiers, reliés par `/// <reference path="..." />`. Deux interfaces de même nom dans le même espace de noms fusionnent en une seule.

```typescript
// Teacher.ts
namespace Subjects {
  export interface TeacherInterface { firstName: string; lastName: string; }
  export interface Teacher extends TeacherInterface {} // complété par fusion
}

// Cpp.ts
/// <reference path="Subject.ts" />            // dépendance entre fichiers
namespace Subjects {
  export interface Teacher {                    // fusion : Teacher gagne un attribut
    experienceTeachingC?: number;
  }
  export class Cpp extends Subject {            // Subject fournit teacher et setTeacher
    getAvailableTeacher(): string {
      if (!this.teacher.experienceTeachingC) {  // absent ou 0 : pas d'expérience
        return 'No available teacher';
      }
      return `Available Teacher: ${this.teacher.firstName}`;
    }
  }
}
```

**Quand s'en servir.** Pour organiser du code sans modules (`import`/`export` de fichier), ou pour compléter une interface existante sans la modifier, par exemple celle d'une bibliothèque.

- *Comment `Cpp` connaît-il `experienceTeachingC` ?* Par fusion : toutes les déclarations `Teacher` de `Subjects` n'en forment qu'une.
- *À quoi sert la directive ici ?* Ces fichiers sont des scripts, pas des modules : elle indique à `tsc` de quel fichier chacun dépend.
- *Pourquoi `!this.teacher.experienceTeachingC` ?* La condition est vraie si l'attribut est absent ou vaut 0.
- *Comment utiliser l'espace de noms depuis `main.ts` ?* Directives `/// <reference …>` vers ses fichiers, puis le préfixe : `new Subjects.Cpp()`, type `Subjects.Teacher`.

## 14. Convention de marque et typage nominal — tâche 11

**En bref.** TypeScript compare les types par leur forme (typage structurel) : deux interfaces de même forme sont interchangeables. Une propriété de marque, de type littéral différent dans chaque interface, rend les formes distinctes et imite un typage nominal (par le nom).

```typescript
export interface MajorCredits {
  credits: number;
  brand: 'major';                  // marque : seule valeur admise
}
export interface MinorCredits {
  credits: number;
  brand: 'minor';                  // marque différente : types incompatibles
}
export function sumMajorCredits(subject1: MajorCredits, subject2: MajorCredits): MajorCredits {
  return { credits: subject1.credits + subject2.credits, brand: 'major' }; // nouvel objet marqué
}
```

**Quand s'en servir.** Pour empêcher le mélange de valeurs de même forme mais de sens différent : identifiants, unités, montants.

- *Sans marque, que se passerait-il ?* `sumMajorCredits` accepterait des `MinorCredits` sans erreur, puisque les deux formes seraient identiques.
- *Quelle erreur avec la marque ?* `TS2345` : le type `'minor'` n'est pas assignable à `'major'`.
- *La marque coûte-t-elle à l'exécution ?* Ici oui, c'est une vraie propriété de l'objet ; elle sert d'abord au compilateur.

## 15. Construction avec webpack — toutes les tâches

**En bref.** webpack part de `js/main.ts`, le fait traduire par `ts-loader`, et produit `dist/bundle.js` et `dist/index.html`. La vérification des types tourne à part, dans `fork-ts-checker-webpack-plugin`.

```javascript
entry: "./js/main.ts",                 // point de départ
loader: 'ts-loader',                   // traduit .ts en JavaScript
options: { transpileOnly: true }       // traduit sans vérifier : plus rapide
new ForkTsCheckerWebpackPlugin()       // vérifie les types en parallèle, affiche "No type errors found"
```

**Quand s'en servir.** À chaque tâche : `npm run start-dev` pendant le travail, `npm run build` pour produire les fichiers.

- *Pourquoi séparer traduction et vérification ?* La traduction seule est rapide ; la page se recharge sans attendre la vérification, qui s'affiche ensuite au terminal.
- *Que contient `dist/` ?* `bundle.js` (tout le code, traduit en ES5) et `index.html`, généré pour charger ce script.

## Glossaire

| Terme | Définition |
| --- | --- |
| Alias de type | Nom donné à un type avec `type`, effacé à la compilation |
| Ambiant | Se dit d'une déclaration (`declare`) qui décrit du code existant ailleurs |
| Annotation | Type écrit après `:` sur une variable, un paramètre ou un retour |
| `any` | Type qui désactive toute vérification |
| Assertion de type | `valeur as Type` : impose un type au compilateur, sans vérification |
| Attribut facultatif | Attribut marqué `?`, qui peut être absent de l'objet |
| Bundler | Outil qui assemble un fichier d'entrée et ses imports en un seul fichier (webpack) |
| Classe | Modèle d'objets : propriétés, constructeur et méthodes |
| Décomposition | `...objet` : recopie tous les champs d'un objet dans un nouvel objet |
| Directive triple barre oblique | Commentaire `/// <reference path="..." />` qui inclut un fichier de déclaration |
| DOM | Document Object Model : la page HTML vue comme des objets que le code modifie |
| Espace de noms | Bloc `namespace` qui regroupe des déclarations sous un nom commun |
| Expression de classe | Classe écrite comme une valeur, à droite d'un `=` |
| Fichier de déclaration | Fichier `.d.ts` qui ne contient que des types, pour décrire du code JavaScript |
| Fusion de déclarations | Réunion automatique de deux déclarations de même nom (deux interfaces) en une seule |
| Gabarit de texte | Texte entre accents graves où `${expression}` insère une valeur |
| Héritage | Interface enfant qui reprend les attributs de sa parente (`extends`) |
| `implements` | Engagement d'une classe à respecter une interface |
| Inférence | Déduction du type à partir de la valeur, sans annotation |
| Instance | Objet créé à partir d'une classe avec `new` |
| `instanceof` | Opérateur qui vérifie à l'exécution qu'un objet a été créé par une classe donnée |
| Interface | Contrat sur la forme d'un objet, effacé à la compilation |
| Lecture seule | Attribut marqué `readonly`, fixé à la création de l'objet |
| Loader | Module qui apprend à webpack à traiter un type de fichier (`ts-loader` pour `.ts`) |
| Marque | Propriété de type littéral qui rend une interface unique (`brand: 'major'`) |
| Mutateur | Méthode qui modifie un attribut de l'objet (`setTeacher`) |
| Prédicat de type | Type de retour `param is Type` : si la fonction renvoie `true`, `param` est de ce type |
| Resserrement | Réduction d'un type union à l'un de ses types après un test (`typeof`, `instanceof`, prédicat) |
| Signature d'appel | `(paramètres): retour` dans une interface : décrit une fonction |
| Signature d'index | `[propName: string]: type` : accepte des attributs non déclarés |
| Signature de construction | `new(paramètres): type` dans une interface : décrit un constructeur |
| Transpiler | Traduire un langage en un autre de même niveau, ici TypeScript en JavaScript |
| Typage nominal | Compatibilité des types décidée par leur nom, imitée en TypeScript par une marque |
| Typage structurel | Compatibilité des types décidée par leur forme ; mode natif de TypeScript |
| Type générique | Type paramétré par un autre type, entre chevrons (`Array<Student>`) |
| Type littéral | Type qui n'accepte qu'une valeur précise, comme `'Math'` |
| Type union | Type qui accepte l'un ou l'autre de plusieurs types, séparés par une barre verticale |
| `typeof` | Opérateur qui renvoie le type d'une valeur à l'exécution, sous forme de texte |
| `void` | Type de retour d'une fonction qui ne renvoie rien |
