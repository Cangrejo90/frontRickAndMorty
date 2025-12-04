import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { CharacterDetail, CharacterResponse } from '../models/character.models';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CharacterService {
  private readonly apiUrl = environment.apiUrl + '/character';

  constructor(private readonly http: HttpClient) { }

  getCharacter(id:number): Observable<CharacterDetail> {
    const url = `${this.apiUrl}?id=${id}`;

    return this.http.get<CharacterDetail>(url);
  }

  getCharacters(pageNumber: number = 1): Observable<CharacterResponse> {
    const url = `${this.apiUrl}s?page=${pageNumber}`;

    return this.http.get<CharacterResponse>(url);
  }

  getCharactersWithFilters(filters: any, pageNumber: number = 1): Observable<CharacterResponse> {
    let url = `${this.apiUrl}s?page=${pageNumber}`;
    for (const key in filters) {
      if (filters[key]) {
        url += `&${key}=${encodeURIComponent(filters[key])}`;
      }
    }
    return this.http.get<CharacterResponse>(url);
  }
}