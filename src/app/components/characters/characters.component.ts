import { Component, EventEmitter, inject, input, InputSignal, Output, signal, WritableSignal } from '@angular/core';
import { CharacterFilters, CharacterResponse } from '../../models/character.models';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-characters',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './characters.component.html',
  styleUrl: './characters.component.css'
})
export class CharactersComponent {
  characters: InputSignal<CharacterResponse> = input.required<CharacterResponse>();
  disabledBtnPrev: InputSignal<boolean> = input(true);
  disabledBtnNext: InputSignal<boolean> = input(false);
  prevPage: InputSignal<number> = input(0);
  nextPage: InputSignal<number> = input(0);
  loading: InputSignal<boolean> = input(false);
  private readonly fb = inject(FormBuilder);
  filterForm: FormGroup;

  @Output() filtersApplied = new EventEmitter<CharacterFilters>();
  @Output() updatePageOut = new EventEmitter<string>();

  constructor(private readonly router: Router) {
    this.filterForm = this.fb.group({
      name: [''],
      species: [''],
      status: [''],
      gender: [''],
      originName: ['']
    });
  }

  updatePage(page:number): void {
    this.updatePageOut.emit(page.toString());
  }

  sendFilters(): void {
    const filters: CharacterFilters = {
      name: this.filterForm.value.name?.trim() || null,
      species: this.filterForm.value.species?.trim() || null,
      status: this.filterForm.value.status || null,
      gender: this.filterForm.value.gender || null,
    };
    
    this.filtersApplied.emit(filters);
  }

  resetFilters(): void {
    this.filterForm.reset({
      name: '',
      species: '',
      status: '',
      gender: '',
      originName: ''
    });
    
    this.sendFilters();
  }

  getDetailCharacter(id:number): void {
    this.router.navigate(['/character', id]);
  }
}
