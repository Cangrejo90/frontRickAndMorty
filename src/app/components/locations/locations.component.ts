import { CommonModule } from '@angular/common';
import { Component, EventEmitter, input, InputSignal, Output } from '@angular/core';
import { LocationResponse } from '../../models/location.models';

@Component({
  selector: 'app-locations',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './locations.component.html',
  styleUrl: './locations.component.css'
})
export class LocationsComponent {
  locations: InputSignal<LocationResponse> = input.required<LocationResponse>();
  disabledBtnPrev: InputSignal<boolean> = input(true);
  disabledBtnNext: InputSignal<boolean> = input(false);
  prevPage: InputSignal<number> = input(0);
  nextPage: InputSignal<number> = input(0);
  @Output() updatePageOut = new EventEmitter<string>();


  updatePage(page:number): void {
    this.updatePageOut.emit(page.toString());
  }
}
