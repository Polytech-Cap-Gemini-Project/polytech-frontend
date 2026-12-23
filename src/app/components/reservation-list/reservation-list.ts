import { AfterViewInit, Component, OnInit, ViewChild, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Reservation } from '../../models/reservation.model';
import { Utilisateur } from '../../models/utilisateur.model';
import { Terrain } from '../../models/terrain.model';
import { ReservationService } from '../../services/reservation.service';
import { UtilisateurService } from '../../services/utilisateur.service';
import { TerrainService } from '../../services/terrain.service';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-reservation-list',
  imports: [
    RouterLink,
    MatTableModule,
    MatPaginatorModule,
    MatFormFieldModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    DatePipe
  ],
  templateUrl: './reservation-list.html'
})
export class ReservationListComponent implements OnInit, AfterViewInit {
  private reservationService = inject(ReservationService);
  private utilisateurService = inject(UtilisateurService);
  private terrainService = inject(TerrainService);

  displayedColumns: string[] = ['terrain', 'utilisateur', 'reservation', 'dateDebut', 'dateFin', 'actions'];
  dataSource = new MatTableDataSource<Reservation>([]);

  utilisateurs = signal<Utilisateur[]>([]);
  terrains = signal<Terrain[]>([]);
  selectedUtilisateurId: number | null = null;

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngOnInit(): void {
    forkJoin({
      utilisateurs: this.utilisateurService.getAll(),
      terrains: this.terrainService.getAll()
    }).subscribe({
      next: ({ utilisateurs, terrains }) => {
        this.utilisateurs.set(utilisateurs);
        this.terrains.set(terrains);
        this.loadReservations();
      },
      error: (err) => console.error('Erreur chargement référentiels :', err)
    });
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
  }

  onUtilisateurChange(utilisateurId: number | null): void {
    this.selectedUtilisateurId = utilisateurId;
    this.loadReservations();
  }

  loadReservations(): void {
    const request$ = this.selectedUtilisateurId !== null
      ? this.reservationService.getByUtilisateur(this.selectedUtilisateurId)
      : this.reservationService.getAll();

    request$.subscribe({
      next: (reservations) => (this.dataSource.data = reservations),
      error: (err) => console.error('Erreur chargement réservations :', err)
    });
  }

  getTerrainNom(terrainId: number): string {
    return this.terrains().find((t) => t.id === terrainId)?.nom ?? `Terrain #${terrainId}`;
  }

  getUtilisateurEmail(utilisateurId: number): string {
    return this.utilisateurs().find((user) => user.id === utilisateurId)?.email ?? `Utilisateur #${utilisateurId}`;
  }

  deleteReservation(id?: number): void {
    if (!id) return;
    this.reservationService.delete(id).subscribe({
      next: () => this.loadReservations(),
      error: (err) => console.error('Erreur suppression réservation :', err)
    });
  }


}
