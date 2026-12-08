import { NgForOf, NgIf } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { Authentication } from '../services/authentication';
import { Trip } from '../models/trip';
import { TripCard } from '../trip-card/trip-card';
import { TripData } from '../services/trip-data';

@Component({
  imports: [
    NgForOf,
    TripCard,
    NgIf
  ],
  providers: [TripData],
  standalone: true,
  selector: 'app-trip-listing',
  styleUrl: './trip-listing.css',
  templateUrl: './trip-listing.html'
})
export class TripListing implements OnInit {
  public trips: Array<Trip> = [];

  public message: string = '';

  constructor(
    private authenticationService: Authentication,
    private tripData: TripData,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    // console.log("trip-listing constructor");
  }

  public ngOnInit(): void {
    this.getStuff();
  }

  /**
   * Navigates to the add-trip page for adding a new trip.
   */
  public addTrip(): void {
    void this.router.navigate(['add-trip']);
  }

  /**
   * Deletes a trip by its code and refreshes the list of trips.
   * @param {string} tripCode
   */
  public deleteTrip(tripCode: string): void {
    this.tripData.deleteTrip(tripCode)
      .subscribe({
        next: () => {
          this.message = `Trip with code ${tripCode} has been deleted.`;
          this.getStuff(); // Refresh the list of trips after deletion
        },
        error: (error: any) => {
          console.log('Error deleting trip: ' + error);
        }
      });
  }


  /**
   * Retrieves the list of trips from the trip data service.
   */
  private getStuff(): void {
    this.tripData.getTrips()
      .subscribe({
        next: (value: Trip[]) => {
          this.trips = value;
          // For the app-trip-cards to render without moving to signals I needed to trigger change detection to follow
          // the guide books example in a zone-less angular application. I plan to convert to Ng22 with the capstone so
          // following the guide exactly.
          this.cdr.markForCheck();

          if (value.length > 0) {
            this.message = 'There are ' + value.length + ' trips available.';
          } else {
            this.message = 'There are no trips retrieved from the database.';
          }
        },
        error: (error: any) => {
          console.log('Error: ' + error);
        }
      })
  }

  public isLoggedIn(): boolean {
    return this.authenticationService.isLoggedIn();
  }
}
