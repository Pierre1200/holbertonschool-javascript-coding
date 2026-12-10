/// <reference path="Subject.ts" />

// Matière Cpp : complète l'interface Teacher et hérite de Subject
namespace Subjects {
  // Fusion de déclarations : ajoute un attribut facultatif à Teacher
  export interface Teacher {
    experienceTeachingC?: number;
  }

  export class Cpp extends Subject {
    // Prérequis de la matière
    getRequirements(): string {
      return 'Here is the list of requirements for Cpp';
    }

    // Enseignant disponible s'il a de l'expérience dans la matière
    getAvailableTeacher(): string {
      if (!this.teacher.experienceTeachingC) {
        return 'No available teacher';
      }
      return `Available Teacher: ${this.teacher.firstName}`;
    }
  }
}
