import { Routes } from '@angular/router';
import { TripListing } from './trip-listing/trip-listing';
import { AddTrip } from './add-trip/add-trip';
import { Login } from './login/login';

export const routes: Routes = [
  {
    path: '',
    component: TripListing
  },
  {
    path: 'login',
    component: Login
  },
  {
    path: 'add-trip',
    component: AddTrip
  },
  {
    path: 'edit-trip/:tripCode',
    loadComponent: () => import('./edit-trip/edit-trip').then((m) => m.EditTrip)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
