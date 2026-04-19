import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Salutation } from './salutation/salutation';
import { Profil } from './profil/profil';

@Component({
  selector: 'app-root',
  imports: [Salutation,Profil],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('first-app');
  titre = 'Mon Application Angular 21';
  description = 'Ma première application Angular !';
  annee = 2026;
  version = 'Angular v21';
  
  //Ex 1:
  prenom: string = 'Saad'; 
  noteMax: number = 20; 
  estEtudiant: boolean = true;

  //Ex 2:
  
}

