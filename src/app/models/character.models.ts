import { Info } from "./info.models";


export interface Origin {
  name: string;
  url: string;
}

export interface Character {
  id: number;
  name: string;
  status: 'Alive' | 'Dead' | 'unknown';
  species: string;
  gender: 'Male' | 'Female' | 'Genderless' | 'unknown';
  image: string;
  origin: Origin;
}

export interface CharacterResponse {
  info: Info;
  results: Character[];
}

export interface CharacterFilters {
  name: string | null;
  species: string | null;
  status: 'Alive' | 'Dead' | 'unknown' | '' | null;
  gender: 'Female' | 'Male' | 'Genderless' | 'unknown' | '' | null;
}

export interface CharacterDetail {
  id: number;
  name: string;
  status: string;
  species: string;
  type: string;
  gender: string;
  origin: CDLocationInfo;
  location: CDLocationInfo;
  image: string;
  episode: string[];
  url: string;
  created: string;
}

export interface CDLocationInfo {
  name: string;
  url: string;
}