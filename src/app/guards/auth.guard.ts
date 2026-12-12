import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UtilisateurService } from '../services/utilisateur.service';

export const authGuard: CanActivateFn = () => {
  const authService = inject(UtilisateurService);
  const router = inject(Router);
  return authService.isLoggedIn() ? true : router.createUrlTree(['/user']);
};
