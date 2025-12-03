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