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
