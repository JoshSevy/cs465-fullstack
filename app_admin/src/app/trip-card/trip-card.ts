import { CurrencyPipe, NgIf } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Router } from '@angular/router';

import { Trip } from '../models/trip';
import { Authentication } from '../services/authentication';

@Component({
  imports: [
    CurrencyPipe,
    NgIf
  ],
  standalone: true,
  selector: 'app-trip-card',
  styleUrl: './trip-card.css',
  templateUrl: './trip-card.html',
})
export class TripCard {
  @Input('trip') trip!: Trip;
  @Output() tripDeleted = new EventEmitter<string>();

  constructor(
    private authenticationService: Authentication,
    private router: Router
  ) { }

  /**
   * Emits an event to delete the trip and confirms the action with the user.
   * @param {Trip} trip
   */
  public deleteTrip(trip: Trip): void {
    const confirmed = confirm(`Are you sure you want to delete the trip "${trip.name}"?`);

    if (confirmed) {
      this.tripDeleted.emit(trip.code);
    }
  }


  /**
   * Stores the trip code in local storage and navigates to the edit-trip page for editing the selected trip.
   * @param {Trip} trip
   */
  public editTrip(trip: Trip): void {
    localStorage.removeItem('tripCode');
    localStorage.setItem('tripCode', trip.code);
    void this.router.navigate([ 'edit-trip' ]);
  }



  public isLoggedIn(): boolean {
    return this.authenticationService.isLoggedIn();
  }
}
