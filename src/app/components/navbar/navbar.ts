import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  menu = signal([
    'Accueil',
    'Profil',
    'Conférences',
    'Amis',
    'Notifications',
    'Administration'
  ]);

}