import { Component } from '@angular/core';
import { Search } from "./search/search";
import { Body } from "./body/body";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [CommonModule, Body],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

}
