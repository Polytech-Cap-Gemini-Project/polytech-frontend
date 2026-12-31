import { Component, OnInit, inject, signal} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { forkJoin, of} from 'rxjs';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { Reservation } from '../../models/reservation.model';
import { Utilisateur } from '../../models/utilisateur.model';
import { Terrain } from '../../models/terrain.model';
import { ReservationService } from '../../services/reservation.service';
import { UtilisateurService } from '../../services/utilisateur.service';
import { TerrainService } from '../../services/terrain.service';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-reservation-form',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatSelectModule,
    MatButtonModule,
    MatInputModule,
  ],
  templateUrl: './reservation-form.html',
})
export class ReservationFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private reservationService = inject(ReservationService);
  private utilisateurService = inject(UtilisateurService);
  private terrainService = inject(TerrainService);
  errorMessage = signal<string>('');
  isEditMode = false;
  reservationId?: number;
  utilisateurs: Utilisateur[] = [];
  terrains: Terrain[] = [];

  form = this.fb.group({
    utilisateurId: [null as number | null, Validators.required],
    terrainId: [null as number | null, Validators.required],
    reservation: [1, [Validators.required, Validators.min(1)]],
    dateDebut: ['', Validators.required],
    dateFin: ['', Validators.required],
  });

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEditMode = true;
      this.reservationId = Number(idParam);
    }

    forkJoin({
      utilisateurs: this.utilisateurService.getAll(),
      terrains: this.terrainService.getAll(),
      reservation:
        this.isEditMode && this.reservationId
          ? this.reservationService.getById(this.reservationId)
          : of(null),
    }).subscribe({
      next: ({ utilisateurs, terrains, reservation }) => {
        this.utilisateurs = utilisateurs;
        this.terrains = terrains;

        if (reservation) {
          this.form.patchValue({
            utilisateurId: reservation.utilisateurId,
            terrainId: reservation.terrainId,
            reservation: reservation.reservation,
            dateDebut: reservation.dateDebut ? reservation.dateDebut.slice(0, 16) : '',
            dateFin: reservation.dateFin ? reservation.dateFin.slice(0, 16) : '',
          });
        }
      },
      error: (err) => console.error('Erreur chargement formulaire :', err),
    });
  }

  onSubmit(): void {
    this.errorMessage.set('');
    if (this.form.invalid) return;
    const { utilisateurId, terrainId, reservation, dateDebut, dateFin } = this.form.getRawValue();
    if (
      utilisateurId === null ||
      terrainId === null ||
      reservation === null ||
      !dateDebut ||
      !dateFin
    )
      return;

    const payload: Reservation = {
      id: this.reservationId,
      utilisateurId,
      terrainId,
      reservation,
      dateDebut,
      dateFin,
    };

    const request$ =
      this.isEditMode && this.reservationId
        ? this.reservationService.update(this.reservationId, payload)
        : this.reservationService.create(payload);

    request$.subscribe({
      next: () => this.router.navigate(['/reservations']),
      error: (err) => {
        this.errorMessage.set(
          err.error?.message || "Erreur lors de l'enregistrement de la réservation.",
        );
      },
    });
  }
}
