import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { HomeComponent } from './features/home/home';
import { NavBarComponent } from './share/nav-bar/nav-bar';

import { FooterComponent } from './share/footer/footer'; 
import { PacientesComponent } from './share/pacientes/pacientes';
import {  TeamsComponent } from './share/teams/teams';

@Component({
  selector: 'app-root',
  standalone: true,

  imports: [
    RouterOutlet,
    HomeComponent,
    NavBarComponent,
    FooterComponent,
    TeamsComponent,
    
    PacientesComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'veterinaria';
}