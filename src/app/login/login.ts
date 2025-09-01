import { Component } from '@angular/core';
import { Nav } from '../shared/components/nav/nav';
import { Footer } from '../shared/components/footer/footer';
import { Header } from '../shared/components/header/header';

@Component({
  selector: 'app-login',
  imports: [Nav, Footer, Header],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  
}
