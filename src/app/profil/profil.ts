import { Component } from '@angular/core';

@Component({
  selector: 'app-profil',
  imports: [],
  templateUrl: './profil.html',
  styleUrl: './profil.css',
})

export class Profil {
  nom: string = 'El-Assali';
  prenom: string = 'Saad';
  email: string = 'saad@example.com';
  niveau: string = '3ème Année Universitaire';
}
