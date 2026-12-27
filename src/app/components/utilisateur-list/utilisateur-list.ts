import { AfterViewInit, Component, OnInit, ViewChild, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Utilisateur } from '../../models/utilisateur.model';
import { UtilisateurService } from '../../services/utilisateur.service';

@Component({
  selector: 'app-utilisateur-list',
  imports: [RouterLink, MatTableModule, MatPaginatorModule, MatButtonModule, MatIconModule],
  templateUrl: './utilisateur-list.html',
  styleUrl: './utilisateur-list.css',
})
export class UtilisateurListComponent implements OnInit, AfterViewInit {
  private utilisateurService = inject(UtilisateurService);

  displayedColumns: string[] = ['nom', 'prenom', 'email', 'username', 'actions'];
  dataSource = new MatTableDataSource<Utilisateur>([]);
  errorMessage = signal<string>('');

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngOnInit(): void {
    this.loadUtilisateurs();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
  }

  loadUtilisateurs(): void {
    this.errorMessage.set('');
    this.utilisateurService.getAll().subscribe({
      next: (users) => (this.dataSource.data = users),
      error: (err) => {
        console.error('Erreur chargement utilisateurs :', err);
        this.errorMessage.set('Impossible de charger la liste des utilisateurs.');
      },
    });
  }

  deleteUtilisateur(id?: number): void {
    if (!id) return;
    this.errorMessage.set('');
    this.utilisateurService.delete(id).subscribe({
      next: () => this.loadUtilisateurs(),
      error: (err) => {
        this.errorMessage.set(
          err.error?.message ||
            'Impossible de supprimer cet utilisateur (il possède peut-être des réservations futures).',
        );
      },
    });
  }
}
