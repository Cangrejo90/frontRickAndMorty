import { Component, OnInit, signal } from '@angular/core';
import { CharacterService } from './services/character.service';
import { CharacterResponse } from './models/character.models';
import { CommonModule } from '@angular/common';
import { CharactersComponent } from "./components/characters/characters.component";
import { LocationService } from './services/location.service';
import { EpisodeService } from './services/episode.service';
import { LocationResponse } from './models/location.models';
import { Info } from './models/info.models';
import { LocationsComponent } from "./components/locations/locations.component";
import { EpisodeResponse } from './models/episode.models';
import { EpisodesComponent } from "./components/episodes/episodes.component";

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    CharactersComponent,
    LocationsComponent,
    EpisodesComponent
],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  //Nota : Se hizo de esta forma para practicar signals
  characters= signal<CharacterResponse>( { info: { count: 0, pages: 0, next: '', prev: '' }, results: [] });
  title = 'frontRickAndMorty';
  disabledBtnPrev= signal<boolean>(true)
  disabledBtnNext= signal<boolean>(false)
  nextPage= signal<number>(0)
  prevPage= signal<number>(0)
  //Locations variables
  locations= signal<LocationResponse>( { info: { count: 0, pages: 0, next: '', prev: '' }, results: [] });
  disabledBtnPrevLocation = signal<boolean>(true)
  disabledBtnNextLocation = signal<boolean>(false)
  prevPageLocation = signal<number>(0)
  nextPageLocation = signal<number>(0)
  //Episodes variables
  episodes= signal<EpisodeResponse>( { info: { count: 0, pages: 0, next: '', prev: '' }, results: [] });
  disabledBtnPrevEpisode = signal<boolean>(true)
  disabledBtnNextEpisode = signal<boolean>(false)
  prevPageEpisode = signal<number>(0)
  nextPageEpisode = signal<number>(0)

  constructor(
    private readonly characterService: CharacterService,
    private readonly locationService: LocationService,
    private readonly episodeService: EpisodeService
  ) {}

  ngOnInit(): void {
    this.getInitialCharacters();
    this.getInitialLocations();
    this.getInitialEpisodes()
  }

  getInitialCharacters(event:any = null): void {
    let pageNumber = 1;
    if(event !== null){
      pageNumber = Number.parseInt(event);
    }

    this.characterService.getCharacters(pageNumber).subscribe({
      next: (response: CharacterResponse) => {
        this.characters.set(response);
        this.getParameters(response.info);
      },
      error: (error) => {
        console.error('Error al obtener personajes:', error);
      },
      complete: () => {
      }
    });
  }

  getInitialLocations(event:any = null): void {
    let pageNumber = 1;
    if(event !== null){
      pageNumber = Number.parseInt(event);
    }

    this.locationService.getLocations(pageNumber).subscribe({
      next: (response: LocationResponse) => {
        this.locations.set(response);
        this.getParametersLocation(response.info);
      },
      error: (error) => {
        console.error('Error al obtener localizaciones:', error);
      },
      complete: () => {
      }
    });
  }

  getInitialEpisodes(event:any = null): void {
    let pageNumber = 1;
    if(event !== null){
      pageNumber = Number.parseInt(event);
    }

    this.episodeService.getEpisodes(pageNumber).subscribe({
      next: (response: EpisodeResponse) => {
        this.episodes.set(response);
        this.getParametersEpisodes(response.info);
      },
      error: (error) => {
        console.error('Error al obtener localizaciones:', error);
      },
      complete: () => {
      }
    });
  }

  getParameters(info: Info): void {
    if(info.next === null){
      this.disabledBtnNext.set(true);
    } else {
      this.disabledBtnNext.set(false);
      const urlNext = new URL(info.next);
      this.nextPage.set(Number.parseInt(urlNext.searchParams.get('page')??'0'));
    }
      
    if(info.prev === null){
      this.disabledBtnPrev.set(true);
    }else {
      this.disabledBtnPrev.set(false);
      const urlPrev = new URL(info.prev);
      this.prevPage.set(Number.parseInt(urlPrev.searchParams.get('page')??'0'));
    }
  }

  getParametersLocation(info: Info): void {
    if(info.next === null){
      this.disabledBtnNextLocation.set(true);
    } else {
      this.disabledBtnNextLocation.set(false);
      const urlNext = new URL(info.next);
      this.nextPageLocation.set(Number.parseInt(urlNext.searchParams.get('page')??'0'));
    }
      
    if(info.prev === null){
      this.disabledBtnPrevLocation.set(true);
    }else {
      this.disabledBtnPrevLocation.set(false);
      const urlPrev = new URL(info.prev);
      this.prevPageLocation.set(Number.parseInt(urlPrev.searchParams.get('page')??'0'));
    }
  }

  getParametersEpisodes(info: Info): void {
    if(info.next === null){
      this.disabledBtnNextEpisode.set(true);
    } else {
      this.disabledBtnNextEpisode.set(false);
      const urlNext = new URL(info.next);
      this.nextPageEpisode.set(Number.parseInt(urlNext.searchParams.get('page')??'0'));
    }
      
    if(info.prev === null){
      this.disabledBtnPrevEpisode.set(true);
    }else {
      this.disabledBtnPrevEpisode.set(false);
      const urlPrev = new URL(info.prev);
      this.prevPageEpisode.set(Number.parseInt(urlPrev.searchParams.get('page')??'0'));
    }
  }
}