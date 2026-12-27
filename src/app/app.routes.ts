import { Routes } from '@angular/router';
import { TerrainListComponent } from './components/terrain-list/terrain-list';
import { TerrainFormComponent } from './components/terrain-form/terrain-form';
import { ReservationListComponent } from './components/reservation-list/reservation-list';
import { ReservationFormComponent } from './components/reservation-form/reservation-form';
import {UserForm} from './components/user-form/user-form';
import {MapComponent} from './components/map/map';
import { authGuard } from './guards/auth.guard';
import { RegisterFormComponent } from './components/register-form/register-form';
import { UtilisateurListComponent } from './components/utilisateur-list/utilisateur-list';
import { UtilisateurFormComponent } from './components/utilisateur-form/utilisateur-form';

export const routes: Routes = [
  { path: '', redirectTo: 'user', pathMatch: 'full' },
  { path: 'user', component: UserForm },
  { path: 'terrains', component: TerrainListComponent, canActivate: [authGuard] },
  { path: 'terrains/new', component: TerrainFormComponent, canActivate: [authGuard] },
  { path: 'terrains/edit/:id', component: TerrainFormComponent, canActivate: [authGuard] },
  { path: 'reservations', component: ReservationListComponent, canActivate: [authGuard] },
  { path: 'reservations/new', component: ReservationFormComponent, canActivate: [authGuard] },
  { path: 'reservations/edit/:id', component: ReservationFormComponent, canActivate: [authGuard] },
  { path: 'map', component: MapComponent, canActivate: [authGuard] },
  { path: 'register', component: RegisterFormComponent },
  { path: 'utilisateurs', component: UtilisateurListComponent, canActivate: [authGuard] },
  { path: 'utilisateurs/new', component: UtilisateurFormComponent, canActivate: [authGuard] },
  { path: 'utilisateurs/edit/:id', component: UtilisateurFormComponent, canActivate: [authGuard] },
];
