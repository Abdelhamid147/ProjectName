
import { Component, inject } from '@angular/core';
import { Conference } from '../../models/conference';
import { NgClass } from '@angular/common';
import { Confdetail } from '../confdetail/confdetail';
import { ConfS } from '../../services/conf-s';

@Component({
  selector: 'app-conference-list',
  imports: [NgClass, Confdetail],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {

  service = inject(ConfS);

  conferences: Conference[] = this.service.conferences;

  today = new Date();

  selectedConference: Conference | null = null;

  selectConference(conf: Conference) {
    this.selectedConference = conf;
  }
}
