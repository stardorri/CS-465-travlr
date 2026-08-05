import { Routes } from '@angular/router';
import { TripListing } from './trip-listing/trip-listing';
import { AddTrip } from './add-trip/add-trip';

export const routes: Routes = [
  {
    path: '',
    component: TripListing
  },
  {
    path: 'add-trip',
    component: AddTrip
  },
  {
    path: 'edit-trip/:tripCode',
    loadComponent: () =>
      import('./edit-trip/edit-trip').then(m => m.EditTrip)
  }
];