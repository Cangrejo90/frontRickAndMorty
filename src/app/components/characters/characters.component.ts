import { Component, EventEmitter, input, InputSignal, Output, signal, WritableSignal } from '@angular/core';
import { CharacterResponse } from '../../models/character.models';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-characters',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './characters.component.html',
  styleUrl: './characters.component.css'
})
export class CharactersComponent {
  characters: InputSignal<CharacterResponse> = input.required<CharacterResponse>();
  disabledBtnPrev: InputSignal<boolean> = input(true);
  disabledBtnNext: InputSignal<boolean> = input(false);
  prevPage: InputSignal<number> = input(0);
  nextPage: InputSignal<number> = input(0);
  @Output() updatePageOut = new EventEmitter<string>();


  updatePage(page:number): void {
    this.updatePageOut.emit(page.toString());
  }
}
