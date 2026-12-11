import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { TerrainService } from '../../services/terrain.service';
import { Terrain } from '../../models/terrain.model';

@Component({
  selector: 'app-terrain-form',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './terrain-form.html'
})
export class TerrainFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private terrainService = inject(TerrainService);

  isEditMode = false;
  terrainId?: number;
  coordonneesId?: number;

  form = this.fb.nonNullable.group({
    nom: ['', Validators.required],
    capacite: [1, [Validators.required, Validators.min(1)]],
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
            capacite: terrain.capacite,
            latitude: lat ? Number(lat.trim()) : 0,
            longitude: lon ? Number(lon.trim()) : 0
          });
        },
        error: (err) => console.error('Erreur récupération terrain :', err)
      });
    }
  }

  onSubmit(): void {
    if (this.form.invalid) return;

    const raw = this.form.getRawValue();
    const payload: Terrain = {
      id: this.terrainId,
      nom: raw.nom,
      capacite: raw.capacite,
      coordonnees: {
        id: this.coordonneesId,
        geolocalisation: `${raw.latitude},${raw.longitude}`
      }
    };

    const request$ = this.isEditMode && this.terrainId
      ? this.terrainService.update(this.terrainId, payload)
      : this.terrainService.create(payload);

    request$.subscribe({
      next: () => this.router.navigate(['/terrains']),
      error: (err) => console.error('Erreur enregistrement :', err)
    });
  }
}
