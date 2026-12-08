import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { AuthResponse } from '../models/auth-response';
import { Trip } from '../models/trip';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class TripData {
  baseUrl: string = 'http://localhost:3000/api';
  url: string = 'http://localhost:3000/api/trips';

  constructor(
    private http: HttpClient,
  ) { }

  /**
   * Add a new trip to the database.
   * @param {Trip} formData
   * @returns {Observable<Trip>}
   */
  public addTrip(formData: Trip): Observable<Trip> {
    return this.http.post<Trip>(this.url, formData);
  }

  /**
   * Delete a trip from the database by its code.
   * @param {string} tripCode
   * @returns {Observable<void>}
   */
  public deleteTrip(tripCode: string): Observable<void> {
    return this.http.delete<void>(
      `${this.url}/${tripCode}`
    )
  }

  /**
   * Retrieve a specific trip from the database.
   * @param {string} tripCode
   * @returns {Observable<Trip>}
   */
  public getTrip(tripCode: string): Observable<Trip> {
    return this.http.get<Trip>(`${this.url}/${tripCode}`);
  }

  /**
   * Retrieve all trips from the database.
   * @returns {Observable<Trip[]>}
   */
  public getTrips(): Observable<Trip[]> {
    return this.http.get<Trip[]>(this.url);
  }

  /**
   * Update an existing trip in the database.
   * @param {Trip} formData
   * @returns {Observable<Trip>}
   */
  public updateTrip(formData: Trip): Observable<Trip> {
    return this.http.put<Trip>(`${this.url}/${formData.code}`, formData);
  }

  // Call to our /login endpoint, returns JWT
  login(user: User, passwd: string) : Observable<AuthResponse> {
    return this.handleAuthAPICall('login', user, passwd);
  }

  // Call to our /register endpoint, creates user and returns JWT
  register(user: User, passwd: string) : Observable<AuthResponse> {
    return this.handleAuthAPICall('register', user, passwd);
  }

  // helper method to process both login and register methods
  handleAuthAPICall(endpoint: string, user: User, passwd: string) :
    Observable<AuthResponse> {
    let formData = {
      name: user.name,
      email: user.email,
      password: passwd
    };

    return this.http.post<AuthResponse>(`${this.baseUrl}/${endpoint}`, formData);
  }
}
