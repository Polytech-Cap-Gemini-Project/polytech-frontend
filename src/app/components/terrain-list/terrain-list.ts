import { AfterViewInit, Component, OnInit, ViewChild, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Terrain } from '../../models/terrain.model';
import { TerrainService } from '../../services/terrain.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-terrain-list',
  imports: [
    RouterLink,
    MatTableModule,
    MatPaginatorModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './terrain-list.html'
})
export class TerrainListComponent implements OnInit, AfterViewInit {
  private terrainService = inject(TerrainService);
  private snackBar = inject(MatSnackBar);

  displayedColumns: string[] = ['nom', 'quantite', 'description', 'pointGeo', 'actions'];
  dataSource = new MatTableDataSource<Terrain>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngOnInit(): void {
    this.loadTerrains();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
  }

  loadTerrains(): void {
    this.terrainService.getAll().subscribe({
      next: (data) => (this.dataSource.data = data),
      error: () => {
        this.snackBar.open('Impossible de charger la liste des terrains.', 'Fermer', {
          duration: 4000
        });
      }
    });
  }

  deleteTerrain(id?: number): void {
    if (!id) return;
    this.terrainService.delete(id).subscribe({
      next: () => {
        this.snackBar.open('Terrain supprimé avec succès.', 'OK', { duration: 3000 });
        this.loadTerrains();
      },
      error: (err) => {
        const message = err.error?.message || 'Impossible de supprimer ce terrain (il est peut-être lié à une réservation).';
        this.snackBar.open(message, 'Fermer', { duration: 5000 });
      }
    });
  }
}
