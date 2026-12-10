// Déclarations de types de la bibliothèque crud.js, écrite en JavaScript
import { RowID, RowElement } from './interface';

// Insère une ligne et renvoie son identifiant
export function insertRow(row: RowElement): RowID;

// Supprime la ligne d'identifiant donné
export function deleteRow(rowId: RowID): void;

// Met à jour la ligne d'identifiant donné et renvoie cet identifiant
export function updateRow(rowId: RowID, row: RowElement): RowID;
