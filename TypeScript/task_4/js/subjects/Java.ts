/// <reference path="Subject.ts" />

// Matière Java : complète l'interface Teacher et hérite de Subject
namespace Subjects {
  // Fusion de déclarations : ajoute un attribut facultatif à Teacher
  export interface Teacher {
    experienceTeachingJava?: number;
  }

  export class Java extends Subject {
    // Prérequis de la matière
    getRequirements(): string {
      return 'Here is the list of requirements for Java';
    }

    // Enseignant disponible s'il a de l'expérience dans la matière
    getAvailableTeacher(): string {
      if (!this.teacher.experienceTeachingJava) {
        return 'No available teacher';
      }
      return `Available Teacher: ${this.teacher.firstName}`;
    }
  }
}
