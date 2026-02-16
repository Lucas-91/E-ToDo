import { Routes } from '@angular/router';
import { Main } from './main/main';
import { Login } from './login/login';
import { Myspace } from './myspace/myspace';
import { Dashboard } from './dashboard/dashboard';
import { Todo } from './todo/todo';
import { Calendar } from './calendar/calendar';
import { Profil } from './profil/profil';

export const appRoutes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'main', component: Main },
  { path: 'myspace', component: Myspace},
  { path: 'dashboard', component: Dashboard},
  { path: 'todo', component: Todo},
  { path: 'calendar', component: Calendar},
  { path: 'profil', component: Profil},

];
