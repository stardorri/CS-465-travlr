import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TripDataService } from '../services/trip-data';

@Component({
  selector: 'app-add-trip',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-trip.html',
  styleUrl: './add-trip.css'
})
export class AddTrip {
  trip = {
    code: '',
    name: '',
    length: '',
    start: '',
    resort: '',
    perPerson: '',
    image: '',
    description: ''
  };

  constructor(
    private tripService: TripDataService,
    private router: Router
  ) {}

  saveTrip(): void {
  console.log('Save Trip clicked:', this.trip);

  this.tripService.addTrip(this.trip).subscribe({
    next: () => {
      console.log('Trip saved successfully');
      this.router.navigate(['/']);
    },
    error: (error) => {
      console.error('Unable to add trip:', error);
    }
  });
}
}