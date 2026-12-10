/// <reference path="Teacher.ts" />

// Classe Subject, commune à toutes les matières de l'espace de noms Subjects
namespace Subjects {
  export class Subject {
    // Enseignant de la matière
    teacher: Teacher;

    // Mutateur : enregistre l'enseignant de la matière
    setTeacher(teacher: Teacher): void {
      this.teacher = teacher;
    }
  }
}
