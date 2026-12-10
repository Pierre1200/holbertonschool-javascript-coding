// Tâche 0 : interface Student et tableau HTML des étudiants

// Forme d'un étudiant : prénom, nom, âge et ville
interface Student {
  firstName: string;
  lastName: string;
  age: number;
  location: string;
}

// Deux étudiants et la liste qui les regroupe
const student1: Student = { firstName: 'Ada', lastName: 'Lovelace', age: 36, location: 'London' };
const student2: Student = { firstName: 'Alan', lastName: 'Turing', age: 41, location: 'Manchester' };
const studentsList: Array<Student> = [student1, student2];

// Tableau HTML et son corps, créés en mémoire
const table: HTMLTableElement = document.createElement('table');
const tbody: HTMLTableSectionElement = document.createElement('tbody');

// Une ligne par étudiant : prénom puis ville
studentsList.forEach((student: Student): void => {
  const row: HTMLTableRowElement = tbody.insertRow();
  const nameCell: HTMLTableCellElement = row.insertCell();
  const locationCell: HTMLTableCellElement = row.insertCell();
  nameCell.textContent = student.firstName;
  locationCell.textContent = student.location;
});

// Insertion du tableau dans la page
table.appendChild(tbody);
document.body.appendChild(table);
