import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { Reservation } from '../../models/reservation.model';
import { Utilisateur } from '../../models/utilisateur.model';
import { Terrain } from '../../models/terrain.model';
import { ReservationService } from '../../services/reservation.service';
import { UtilisateurService } from '../../services/utilisateur.service';
import { TerrainService } from '../../services/terrain.service';

@Component({
  selector: 'app-reservation-form',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatFormFieldModule,
    MatSelectModule,
    MatButtonModule
  ],
  templateUrl: './reservation-form.html'
})
export class ReservationFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private reservationService = inject(ReservationService);
  private utilisateurService = inject(UtilisateurService);
  private terrainService = inject(TerrainService);

  isEditMode = false;
  reservationId?: number;
  utilisateurs: Utilisateur[] = [];
  terrains: Terrain[] = [];

  form = this.fb.group({
    utilisateurId: [null as number | null, Validators.required],
    terrainId: [null as number | null, Validators.required]
  });

  ngOnInit(): void {
    forkJoin({
      utilisateurs: this.utilisateurService.getAll(),
      terrains: this.terrainService.getAll()
    }).subscribe({
      next: ({ utilisateurs, terrains }) => {
        this.utilisateurs = utilisateurs;
        this.terrains = terrains;
      },
      error: (err) => console.error('Erreur chargement listes :', err)
    });

    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEditMode = true;
      this.reservationId = Number(idParam);
      this.reservationService.getAll().subscribe({
        next: (reservations) => {
          const found = reservations.find((r) => r.id === this.reservationId);
          if (found) {
            this.form.patchValue({
              utilisateurId: found.utilisateurId,
              terrainId: found.terrainId
            });
          }
        },
        error: (err) => console.error('Erreur récupération réservation :', err)
      });
    }
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    const { utilisateurId, terrainId } = this.form.getRawValue();
    if (utilisateurId === null || terrainId === null) return;

    const payload: Reservation = {
      id: this.reservationId,
      utilisateurId,
      terrainId
    };

    const request$ = this.isEditMode && this.reservationId
      ? this.reservationService.update(this.reservationId, payload)
      : this.reservationService.create(payload);

    request$.subscribe({
      next: () => this.router.navigate(['/reservations']),
      error: (err) => console.error('Erreur enregistrement réservation :', err)
    });
  }
}
