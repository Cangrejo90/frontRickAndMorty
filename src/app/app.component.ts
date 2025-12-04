import { Component, OnInit, signal } from '@angular/core';
import { CharacterService } from './services/character.service';
import { CharacterFilters, CharacterResponse } from './models/character.models';
import { CommonModule } from '@angular/common';
import { CharactersComponent } from "./components/characters/characters.component";
import { LocationService } from './services/location.service';
import { EpisodeService } from './services/episode.service';
import { LocationResponse } from './models/location.models';
import { Info } from './models/info.models';
import { LocationsComponent } from "./components/locations/locations.component";
import { EpisodeResponse } from './models/episode.models';
import { EpisodesComponent } from "./components/episodes/episodes.component";
import { RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet
],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  

}