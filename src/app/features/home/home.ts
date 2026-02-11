import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';


import { NavBarComponent } from '../../share/nav-bar/nav-bar';
import { HeroComponent } from '../../share/hero/hero';
import { PacientesComponent } from '../../share/pacientes/pacientes';
import { TeamsComponent } from '../../share/teams/teams';



@Component({
  selector: 'app-home',
  standalone: true,
  
  imports: [
    CommonModule, 
    NavBarComponent, 
    HeroComponent, 
    TeamsComponent
,
    PacientesComponent
  ], 
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent {
}