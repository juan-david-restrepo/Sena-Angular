import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Ayuda } from './ayuda/ayuda';
import { Login } from './login/login';

export const routes: Routes = [
    {path: '', component: Home},
    {path: 'login', component: Login },
    {path: 'ayuda', component: Ayuda }
];
