import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router,RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { UtilisateurService } from '../../services/utilisateur.service';


@Component({
  selector: 'app-user-form',
  imports: [
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    RouterLink
  ],
  templateUrl: './user-form.html',
  styleUrl: './user-form.css'
})
export class UserForm {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private utilisateurService = inject(UtilisateurService)
  errorMessage = '';

  loginForm = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });

  onSubmit(): void {
    if (this.loginForm.invalid) return;
    const { username, password } = this.loginForm.getRawValue();
    this.errorMessage = '';

    this.utilisateurService.login(username!, password!).subscribe({
      next: () => this.router.navigate(['/terrains']),
      error: () => (this.errorMessage = 'Identifiant ou mot de passe incorrect.')
    });
  }
}

