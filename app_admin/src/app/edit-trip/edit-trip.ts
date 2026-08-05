import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TripDataService } from '../services/trip-data';


@Component({
  selector: 'app-edit-trip',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-trip.html',
  styleUrl: './edit-trip.css'
})
export class EditTrip implements OnInit {
  tripCode = '';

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
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.tripCode =
      this.route.snapshot.paramMap.get('tripCode') ?? '';

    this.tripService.getTrip(this.tripCode).subscribe({
      next: (data) => {
        this.trip = data;

        if (this.trip.start) {
          this.trip.start = this.trip.start.substring(0, 10);
        }
      },
      error: (error) => {
        console.error('Unable to retrieve trip:', error);
      }
    });
  }

  updateTrip(): void {
    console.log('Update button clicked');
    console.log('Trip data:', this.trip);

    this.tripService.updateTrip(this.tripCode, this.trip).subscribe({
      next: (response) => {
        console.log('Trip updated successfully:', response);
        this.router.navigate(['/']);
      },
      error: (error) => {
        console.error('Unable to update trip:', error);
      }
    });
  }

  deleteTrip(): void {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${this.trip.name}?`
    );

    if (!confirmed) {
      return;
    }

    this.tripService.deleteTrip(this.tripCode).subscribe({
      next: () => {
        console.log('Trip deleted successfully');
        this.router.navigate(['/']);
      },
      error: (error) => {
        console.error('Unable to delete trip:', error);
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/']);
  }
}