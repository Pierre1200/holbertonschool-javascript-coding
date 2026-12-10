// eslint-disable-next-line @typescript-eslint/triple-slash-reference
/// <reference path="./crud.d.ts" />

// Tâche 8 : utilisation de crud.js, typée par sa déclaration crud.d.ts
import { RowID, RowElement } from "./interface";
import * as CRUD from "./crud.js";

// Ligne à insérer
const row: RowElement = {
  firstName: "Guillaume",
  lastName: "Salva",
};

// Insertion, qui renvoie l'identifiant de la nouvelle ligne
const newRowID: RowID = CRUD.insertRow(row);

// Copie de la ligne, complétée par l'âge
const updatedRow: RowElement = { ...row, age: 23 };

// Mise à jour puis suppression de la ligne
CRUD.updateRow(newRowID, updatedRow);
CRUD.deleteRow(newRowID);

// Directive écrite sans guillemet fermant : /// <reference path="./crud.d.ts />
