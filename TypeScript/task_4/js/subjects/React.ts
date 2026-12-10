/// <reference path="Subject.ts" />

// Matière React : complète l'interface Teacher et hérite de Subject
namespace Subjects {
  // Fusion de déclarations : ajoute un attribut facultatif à Teacher
  export interface Teacher {
    experienceTeachingReact?: number;
  }

  export class React extends Subject {
    // Prérequis de la matière
    getRequirements(): string {
      return 'Here is the list of requirements for React';
    }

    // Enseignant disponible s'il a de l'expérience dans la matière
    getAvailableTeacher(): string {
      if (!this.teacher.experienceTeachingReact) {
        return 'No available teacher';
      }
      return `Available Teacher: ${this.teacher.firstName}`;
    }
  }
}
