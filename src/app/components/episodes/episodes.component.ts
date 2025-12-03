import { Component, EventEmitter, input, InputSignal, Output } from '@angular/core';
import { EpisodeResponse } from '../../models/episode.models';

@Component({
  selector: 'app-episodes',
  imports: [],
  templateUrl: './episodes.component.html',
  styleUrl: './episodes.component.css'
})
export class EpisodesComponent {
  episodes: InputSignal<EpisodeResponse> = input.required<EpisodeResponse>();
  disabledBtnPrev: InputSignal<boolean> = input(true);
  disabledBtnNext: InputSignal<boolean> = input(false);
  prevPage: InputSignal<number> = input(0);
  nextPage: InputSignal<number> = input(0);
  @Output() updatePageOut = new EventEmitter<string>();

  updatePage(page:number): void {
    this.updatePageOut.emit(page.toString());
  }
}
