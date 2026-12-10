
export type Activite = {
  id: string;
  titre: string;
  categorie: string;
  lieu: string;
  description: string;
  capacite: number;
  inscrits: number;
  placesRestantes: number;
};

export const activites: Activite[] = [
 
 { id: "a1", titre: "Atelier Expo", categorie: "Atelier", lieu: "Salle 1", description: "Découverte de l'environnement Expo.", capacite: 12, inscrits: 9, placesRestantes: 12 - 9 },
  
{ id: "a2", titre: "Initiation Git", categorie: "Atelier", lieu: "Salle 2", description: "Initiation à Git et à la gestion des versions.", capacite: 18, inscrits: 18, placesRestantes: 18 - 18 },
 
 { id: "a3", titre: "Conférence IA", categorie: "Conférence", lieu: "Amphithéâtre", description: "Présentation des applications de l'intelligence artificielle.", capacite: 60, inscrits: 45, placesRestantes: 60 - 45 },
 
 { id: "a4", titre: "Visite laboratoire", categorie: "Visite", lieu: "Laboratoire", description: "Découverte des espaces et équipements du laboratoire.", capacite: 15, inscrits: 12, placesRestantes: 15 - 12 },
 
 { id: "a5", titre: "UX mobile", categorie: "Atelier", lieu: "Salle 3", description: "Découverte des principes de conception UX mobile.", capacite: 20, inscrits: 11, placesRestantes: 20 - 11 },

  { id: "a6", titre: "Forum stages", categorie: "Forum", lieu: "Hall", description: "Rencontre autour des stages et opportunités professionnelles.", capacite: 80, inscrits: 70, placesRestantes: 80 - 70 },
];
