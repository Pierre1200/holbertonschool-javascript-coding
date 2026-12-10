// Tâche 8 : types partagés par le programme et par la déclaration de crud.js

// Identifiant d'une ligne de la base
export type RowID = number;

// Contenu d'une ligne : prénom et nom obligatoires, âge facultatif
export interface RowElement {
  firstName: string;
  lastName: string;
  age?: number;
}
