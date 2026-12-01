import { Component, input } from '@angular/core';
import { Conference } from '../../models/conference';
import { DatePipe, UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-confdetail',
  imports: [DatePipe, UpperCasePipe],
  templateUrl: './confdetail.html',
  styleUrl: './confdetail.css',
})
export class Confdetail {

  conference=input.required<Conference>();

}
