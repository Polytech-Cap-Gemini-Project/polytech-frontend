import { Coordonnees } from './coordonnees.model';

export interface Terrain {
  id?: number;
  nom: string;
  quantite: number;
  description: string;
  coordonnees: Coordonnees;
}
