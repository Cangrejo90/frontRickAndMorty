import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { CharacterResponse } from '../models/character.models';

@Injectable({
  providedIn: 'root'
})
export class CharacterService {
  private readonly apiUrl = 'https://localhost:7285/characters';

  constructor(private readonly http: HttpClient) { }

  getCharacters(pageNumber: number = 1): Observable<CharacterResponse> {
    const url = `${this.apiUrl}?page=${pageNumber}`;

    return this.http.get<CharacterResponse>(url);
  }
}