import { Routes } from '@angular/router';
import { TerrainListComponent } from './components/terrain-list/terrain-list';
import { TerrainFormComponent } from './components/terrain-form/terrain-form';
import { ReservationListComponent } from './components/reservation-list/reservation-list';
import { ReservationFormComponent } from './components/reservation-form/reservation-form';
import {UserForm} from './components/user-form/user-form';
import {MapComponent} from './components/map/map';

export const routes: Routes = [
  { path: '', redirectTo: 'user', pathMatch: 'full' },
  { path: 'user', component: UserForm },
  { path: 'terrains', component: TerrainListComponent },
  { path: 'terrains/new', component: TerrainFormComponent },
  { path: 'terrains/edit/:id', component: TerrainFormComponent },
  { path: 'reservations', component: ReservationListComponent },
  { path: 'reservations/new', component: ReservationFormComponent },
  { path: 'reservations/edit/:id', component: ReservationFormComponent },
  { path: 'map', component: MapComponent }
];
