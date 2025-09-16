import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-search',
  templateUrl: './search.html',
  styleUrl: './search.css'
})
export class Search {
  @Output() searchEvent = new EventEmitter<string>();

  search(input: string) {
    this.searchEvent.emit(input);
  }
}
