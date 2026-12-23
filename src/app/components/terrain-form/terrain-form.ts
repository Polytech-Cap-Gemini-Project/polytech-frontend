import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TerrainService } from '../../services/terrain.service';
import { Terrain } from '../../models/terrain.model';

@Component({
  selector: 'app-terrain-form',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './terrain-form.html'
})
export class TerrainFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private terrainService = inject(TerrainService);
  private snackBar = inject(MatSnackBar);

  isEditMode = false;
  terrainId?: number;
  coordonneesId?: number;

  form = this.fb.nonNullable.group({
    nom: ['', Validators.required],
    quantite: [1, [Validators.required, Validators.min(1)]],
    description: [''],
    latitude: [0, Validators.required],
    longitude: [0, Validators.required]
  });

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEditMode = true;
      this.terrainId = Number(idParam);
      this.terrainService.getById(this.terrainId).subscribe({
        next: (terrain) => {
          this.coordonneesId = terrain.coordonnees?.id;
          const [lat, lon] = (terrain.coordonnees?.geolocalisation ?? '').split(',');
          this.form.patchValue({
            nom: terrain.nom,
            quantite: terrain.quantite,
            description: terrain.description ?? '',
            latitude: terrain.coordonnees?.latitude ? Number(terrain.coordonnees.latitude) : 0,
            longitude: terrain.coordonnees?.longitude ? Number(terrain.coordonnees.longitude) : 0
          });
        },
        error: () => {
          this.snackBar.open('Erreur lors du chargement du terrain.', 'Fermer', { duration: 4000 });
        }
      });
    }
  }

  onSubmit(): void {
    if (this.form.invalid) return;

    const raw = this.form.getRawValue();
    const payload: Terrain = {
      id: this.terrainId,
      nom: raw.nom,
      quantite: raw.quantite,
      description: raw.description,
      coordonnees: {
        id: this.coordonneesId,
        latitude: String(raw.latitude),
        longitude: String(raw.longitude)
      }
    };

    const request$ = this.isEditMode && this.terrainId
      ? this.terrainService.update(this.terrainId, payload)
      : this.terrainService.create(payload);

    request$.subscribe({
      next: () => {
        const msg = this.isEditMode ? 'Terrain modifié avec succès.' : 'Terrain créé avec succès.';
        this.snackBar.open(msg, 'OK', { duration: 3000 });
        this.router.navigate(['/terrains']);
      },
      error: (err) => {
        const message = err.error?.message || 'Erreur lors de l\'enregistrement du terrain.';
        this.snackBar.open(message, 'Fermer', { duration: 5000 });
      }
    });
  }
}
