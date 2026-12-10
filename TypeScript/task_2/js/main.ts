// Tâche 5 : employés Director et Teacher, créés selon le salaire

// Méthodes attendues d'un directeur
export interface DirectorInterface {
  workFromHome(): string;
  getCoffeeBreak(): string;
  workDirectorTasks(): string;
}

// Méthodes attendues d'un enseignant
export interface TeacherInterface {
  workFromHome(): string;
  getCoffeeBreak(): string;
  workTeacherTasks(): string;
}

// Classe Director qui respecte son interface
export class Director implements DirectorInterface {
  workFromHome(): string {
    return 'Working from home';
  }

  getCoffeeBreak(): string {
    return 'Getting a coffee break';
  }

  workDirectorTasks(): string {
    return 'Getting to director tasks';
  }
}

// Classe Teacher qui respecte son interface
export class Teacher implements TeacherInterface {
  workFromHome(): string {
    return 'Cannot work from home';
  }

  getCoffeeBreak(): string {
    return 'Cannot have a break';
  }

  workTeacherTasks(): string {
    return 'Getting to work';
  }
}

// Enseignant si le salaire est un nombre inférieur à 500, directeur sinon
export function createEmployee(salary: number | string): Director | Teacher {
  if (typeof salary === 'number' && salary < 500) {
    return new Teacher();
  }
  return new Director();
}

// Résultats de l'exemple
console.log(createEmployee(200));
console.log(createEmployee(1000));
console.log(createEmployee('$500'));

// Tâche 6 : fonctions propres à chaque type d'employé

// Prédicat de type : vrai si l'employé est un directeur
export function isDirector(employee: DirectorInterface | TeacherInterface): employee is Director {
  return employee instanceof Director;
}

// Tâches propres au directeur ou à l'enseignant : affichées puis renvoyées
export function executeWork(employee: DirectorInterface | TeacherInterface): string {
  const result = isDirector(employee) ? employee.workDirectorTasks() : employee.workTeacherTasks();
  console.log(result);
  return result;
}

// Résultats de l'exemple
executeWork(createEmployee(200));
executeWork(createEmployee(1000));

// Tâche 7 : type littéral de chaîne Subjects et fonction teachClass

// Seules les valeurs 'Math' et 'History' sont acceptées
export type Subjects = 'Math' | 'History';

// Cours donné selon la matière du jour
export function teachClass(todayClass: Subjects): string {
  if (todayClass === 'Math') {
    return 'Teaching Math';
  }
  return 'Teaching History';
}

// Résultats de l'exemple
console.log(teachClass('Math'));
console.log(teachClass('History'));
