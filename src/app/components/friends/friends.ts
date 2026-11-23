import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { email } from '@angular/forms/signals';

@Component({
  selector: 'app-friends',
  imports: [FormsModule],
  templateUrl: './friends.html',
  styleUrl: './friends.css',
})
export class Friends {

  friendlist = signal([
    { name: 'Malek', email: 'malek@esprit.tn' },
    { name: 'Ouns', email: 'ounes@esprit.tn' },
    { name: 'Kousai', email: 'kousai@esprit.tn' }
  ]);

}