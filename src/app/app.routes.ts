import { Routes } from '@angular/router';
import { ConferenceList } from './components/conference-list/conference-list';
import { Friends } from './components/friends/friends';
import { Notifications } from './components/notifications/notifications';
import { Profile } from './components/profile/profile';

export const routes: Routes = [
    {path :'',redirectTo:'conflist',pathMatch:'full'},
    {path :'Conflist',component:ConferenceList},
    {path :'Friends',component:Friends},
    {path :'Notifications',component:Notifications},
    {path :'Profile',component:Profile},
    {path :'*',component:Error}
];
