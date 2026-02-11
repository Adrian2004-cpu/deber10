import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroComponent } from '../../share/hero/hero';
import { TeamsComponent } from '../../share/teams/teams';

@Component({
  selector: 'app-acerca',
  standalone: true,
  imports: [CommonModule, HeroComponent, TeamsComponent],
  templateUrl: './acerca.html',
  styleUrls: ['./acerca.css']   
})
export class AcercaComponent {}
