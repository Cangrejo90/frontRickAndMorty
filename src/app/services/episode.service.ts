import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { EpisodeResponse } from '../models/episode.models';

@Injectable({
  providedIn: 'root'
})
export class EpisodeService {
  private readonly apiUrl = 'https://localhost:7285/episodes';

  constructor(private readonly http: HttpClient) { }

  getEpisodes(pageNumber: number = 1): Observable<EpisodeResponse> {
    const url = `${this.apiUrl}?page=${pageNumber}`;

    return this.http.get<EpisodeResponse>(url);
  }
}