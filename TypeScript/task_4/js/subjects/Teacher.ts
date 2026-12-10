// Tâche 9 : interfaces de l'enseignant, déclarées dans l'espace de noms Subjects
namespace Subjects {
  // Forme de base d'un enseignant : prénom et nom obligatoires
  export interface TeacherInterface {
    firstName: string;
    lastName: string;
  }

  // Enseignant, complété par fusion de déclarations dans chaque matière
  export interface Teacher extends TeacherInterface {}
}
