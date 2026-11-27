import { Coordonnees } from './coordonnees.model';

export interface Terrain {
  id?: number;
  capacite: number;
  nom: string;
  coordonnees: Coordonnees;
}