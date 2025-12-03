import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LocationResponse } from '../models/location.models';

@Injectable({
  providedIn: 'root'
})
export class LocationService {
  private readonly apiUrl = 'https://localhost:7285/locations';

  constructor(private readonly http: HttpClient) { }

  getLocations(pageNumber: number = 1): Observable<LocationResponse> {
    const url = `${this.apiUrl}?page=${pageNumber}`;

    return this.http.get<LocationResponse>(url);
  }
}