import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-notifications',
  imports: [],
  templateUrl: './notifications.html',
  styleUrl: './notifications.css',
})
export class Notifications {

  notifications = signal([
    'Nouvelle conférence disponible',
    'Votre inscription est confirmée',
    'Une nouvelle conférence a été ajoutée'
  ]);

  afficher = signal(true);

}