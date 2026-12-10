// Tâche 1 : interface Teacher aux attributs figés, obligatoires, facultatifs ou libres

// Forme d'un enseignant : nom figé à la création, attributs supplémentaires acceptés
interface Teacher {
  readonly firstName: string;
  readonly lastName: string;
  fullTimeEmployee: boolean;
  yearsOfExperience?: number;
  location: string;
  [propName: string]: any;
}

// Enseignant de l'exemple, avec un attribut supplémentaire
const teacher3: Teacher = {
  firstName: 'John',
  fullTimeEmployee: false,
  lastName: 'Doe',
  location: 'London',
  contract: false,
};

// Affichage de l'objet dans la console du navigateur
console.log(teacher3);

// Tâche 2 : interface Directors, qui étend Teacher avec un nombre de subordonnés

// Forme d'un directeur : tous les attributs de Teacher, plus numberOfReports
interface Directors extends Teacher {
  numberOfReports: number;
}

// Directeur de l'exemple
const director1: Directors = {
  firstName: 'John',
  lastName: 'Doe',
  location: 'London',
  fullTimeEmployee: true,
  numberOfReports: 17,
};

// Affichage de l'objet dans la console du navigateur
console.log(director1);

// Tâche 3 : fonction printTeacher, typée par l'interface printTeacherFunction

// Forme de la fonction : deux textes en entrée, un texte en sortie
// eslint-disable-next-line @typescript-eslint/class-name-casing
interface printTeacherFunction {
  (firstName: string, lastName: string): string;
}

// Initiale du prénom suivie d'un point, puis nom complet
const printTeacher: printTeacherFunction = (firstName: string, lastName: string): string => `${firstName.charAt(0)}. ${lastName}`;

// Affichage du résultat de l'exemple
console.log(printTeacher('John', 'Doe'));
