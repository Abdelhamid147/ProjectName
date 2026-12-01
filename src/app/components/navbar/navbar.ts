import { Component, inject, signal } from '@angular/core';
import { ConfS } from '../../services/conf-s';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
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

  service = inject(ConfS);

  length = this.service.size();
}