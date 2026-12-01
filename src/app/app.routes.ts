import { Routes } from '@angular/router';
import { Home } from './Component/home/home';
import { ContactsList } from './Component/contacts-list/contacts-list';



export const routes: Routes = [

{ path: '', component: Home },
  { path: 'contact-list', component: ContactsList },
];
