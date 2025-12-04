import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CharacterService } from '../../services/character.service';
import { CharacterDetail } from '../../models/character.models';

@Component({
  selector: 'app-character-detail',
  imports: [],
  templateUrl: './character-detail.component.html',
  styleUrl: './character-detail.component.css'
})
export class CharacterDetailComponent implements OnInit {
  character:CharacterDetail = {
    id: 0,
    name: '',
    status: '',
    species: '',
    type: '',
    gender: '',
    origin: {
      name: '',
      url: ''
    },
    location: {
      name: '',
      url: ''
    },
    image: '',
    episode: [],
    url: '',
    created: ''
  }
  private readonly route = inject(ActivatedRoute);
  
  constructor(private readonly characterService: CharacterService,) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    this.characterService.getCharacter(Number(idParam)).subscribe({
      next: (character) => {
        this.character = character;
      },
      error: (error) => {
        console.error('Error fetching character details:', error);
      }
    });
  }

  back(): void {
    window.history.back();
  }
}
