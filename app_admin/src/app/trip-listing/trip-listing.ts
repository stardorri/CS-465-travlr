import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TripCard } from '../trip-card/trip-card';
import { TripDataService } from '../services/trip-data';
import { AuthenticationService } from '../services/authentication';

@Component({
  selector: 'app-trip-listing',
  standalone: true,
  imports: [CommonModule, RouterLink, TripCard],
  templateUrl: './trip-listing.html',
  styleUrl: './trip-listing.css'
})
export class TripListing implements OnInit {
  trips: any[] = [];

  constructor(
    private tripService: TripDataService,
    private authenticationService: AuthenticationService,
    private changeDetector: ChangeDetectorRef
  ) {}

  public isLoggedIn(): boolean {
    return this.authenticationService.isLoggedIn();
  }

  ngOnInit(): void {
    this.tripService.getTrips().subscribe({
      next: (data) => {
        this.trips = data;
        this.changeDetector.detectChanges();
      },
      error: (error) => {
        console.error('Unable to retrieve trips:', error);
      }
    });
  }
}
