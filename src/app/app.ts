import {Component, inject} from '@angular/core';
import {Router, RouterLink, RouterLinkActive, RouterOutlet} from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { UtilisateurService } from './services/utilisateur.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MatToolbarModule, MatButtonModule, MatIconModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private router = inject(Router);

  private utilisateurService = inject(UtilisateurService);

  logout(): void {
    this.utilisateurService.logout();
    this.router.navigate(['/user']);
  }

  isUserPage(): boolean {
    return this.router.url === '/user' || this.router.url === '/register';
  }
}
