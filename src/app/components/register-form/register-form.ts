import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { UtilisateurService } from '../../services/utilisateur.service';
import { Utilisateur } from '../../models/utilisateur.model';

@Component({
  selector: 'app-register-form',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './register-form.html',
  styleUrl: '../user-form/user-form.css'
})
export class RegisterFormComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private utilisateurService = inject(UtilisateurService);

  errorMessage = '';

  registerForm = this.fb.group({
    nom: ['', Validators.required],
    prenom: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    username: ['', Validators.required],
    password: ['', [Validators.required, Validators.minLength(4)]]
  });

  onSubmit(): void {
    if (this.registerForm.invalid) return;

    const { nom, prenom, email, username, password } = this.registerForm.getRawValue();
    this.errorMessage = '';

    const newUser: Utilisateur = {
      nom: nom!,
      prenom: prenom!,
      email: email!,
      username: username!,
      password: password!
    };

    this.utilisateurService.register(newUser).subscribe({
      next: () => {
        // Connexion automatique après inscription (optionnel) ou redirection vers /user
        this.router.navigate(['/user']);
      },
      error: (err) => {
        this.errorMessage =
          err.error?.message || "Impossible de créer le compte (l'email ou l'identifiant est peut-être déjà utilisé).";
      }
    });
  }
}
