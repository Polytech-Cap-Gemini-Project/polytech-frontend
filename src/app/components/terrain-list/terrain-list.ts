import { AfterViewInit, Component, OnInit, ViewChild, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Terrain } from '../../models/terrain.model';
import { TerrainService } from '../../services/terrain.service';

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

  displayedColumns: string[] = ['nom', 'capacite', 'pointGeo', 'actions'];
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
      next: (terrains) => (this.dataSource.data = terrains),
      error: (err) => console.error('Erreur chargement terrains :', err)
    });
  }

  deleteTerrain(id?: number): void {
    if (!id) return;
    this.terrainService.delete(id).subscribe({
      next: () => this.loadTerrains(),
      error: (err) => console.error('Erreur suppression :', err)
    });
  }
}
