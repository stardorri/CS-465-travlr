import {
  ChangeDetectorRef,
  Component,
  OnInit
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { TripCard } from '../trip-card/trip-card';
import { TripDataService } from '../services/trip-data';

@Component({
  selector: 'app-trip-listing',
  standalone: true,
  imports: [CommonModule, TripCard],
  templateUrl: './trip-listing.html',
  styleUrl: './trip-listing.css'
})
export class TripListing implements OnInit {
  trips: any[] = [];

  constructor(
    private tripService: TripDataService,
    private changeDetector: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.tripService.getTrips().subscribe({
      next: (data) => {
        console.log('Trips received:', data);
        this.trips = data;
        this.changeDetector.detectChanges();
      },
      error: (error) => {
        console.error('Unable to retrieve trips:', error);
      }
    });
  }
}