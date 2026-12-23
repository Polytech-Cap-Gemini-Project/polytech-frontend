export interface Reservation {
  id?: number;
  utilisateurId: number;
  terrainId: number;
  reservation: number;
  dateDebut: string;
  dateFin: string;
}
