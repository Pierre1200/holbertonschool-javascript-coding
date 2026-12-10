// Tâche 11 : crédits majeurs et mineurs, distingués par une marque

// Crédits d'une matière majeure ; la marque 'major' rend le type unique
export interface MajorCredits {
  credits: number;
  brand: 'major';
}

// Crédits d'une matière mineure ; la marque 'minor' rend le type unique
export interface MinorCredits {
  credits: number;
  brand: 'minor';
}

// Somme des crédits de deux matières majeures
export function sumMajorCredits(subject1: MajorCredits, subject2: MajorCredits): MajorCredits {
  return { credits: subject1.credits + subject2.credits, brand: 'major' };
}

// Somme des crédits de deux matières mineures
export function sumMinorCredits(subject1: MinorCredits, subject2: MinorCredits): MinorCredits {
  return { credits: subject1.credits + subject2.credits, brand: 'minor' };
}

// Forme commune aux deux interfaces, sans la marque : credit: number
