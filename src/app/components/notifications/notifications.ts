import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-notifications',
  imports: [],
  templateUrl: './notifications.html',
  styleUrl: './notifications.css',
})
export class Notifications {

  notifications = signal([
    {msg:"Nouvelle conférence disponible"},
    {msg:"Votre inscription est confirmée"},
    {msg:"Une nouvelle conférence a été ajoutée"}
  ]);
  show=signal(false);
  shownotif(){
    this.show.set(!this.show())
  }

}