import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { UtilisateurService } from '../../services/utilisateur.service';
import { Utilisateur } from '../../models/utilisateur.model';

@Component({
  selector: 'app-utilisateur-form',
  imports: [ReactiveFormsModule, RouterLink, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './utilisateur-form.html',
  styleUrl: './utilisateur-form.css',
})
export class UtilisateurFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private utilisateurService = inject(UtilisateurService);

  isEditMode = false;
  userId?: number;
  errorMessage = signal<string>('');

  form = this.fb.group({
    nom: ['', Validators.required],
    prenom: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    username: ['', Validators.required],
    password: [''],
  });

  ngOnInit(): void {
    this.errorMessage.set('');
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEditMode = true;
      this.userId = Number(idParam);
      this.utilisateurService.getById(this.userId).subscribe({
        next: (user) => {
          this.form.patchValue({
            nom: user.nom,
            prenom: user.prenom,
            email: user.email,
            username: user.username,
            password: '',
          });
        },
        error: (err) => this.errorMessage.set(
          err.error?.message || "Erreur lors de l'enregistrement de l'utilisateur."
        ),
      });
    } else {
      this.form.get('password')?.setValidators([Validators.required, Validators.minLength(4)]);
      this.form.get('password')?.updateValueAndValidity();
    }
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    this.errorMessage.set('');

    const raw = this.form.getRawValue();
    const payload: Utilisateur = {
      nom: raw.nom!,
      prenom: raw.prenom!,
      email: raw.email!,
      username: raw.username!,
      ...(raw.password ? { password: raw.password } : {}),
    };

    const request$ =
      this.isEditMode && this.userId
        ? this.utilisateurService.update(this.userId, payload)
        : this.utilisateurService.register(payload);

    request$.subscribe({
      next: () => this.router.navigate(['/utilisateurs']),
      error: (err) => {
        this.errorMessage.set(
          err.error?.message || "Erreur lors de l'enregistrement de l'utilisateur.");
      },
    });
  }
}
