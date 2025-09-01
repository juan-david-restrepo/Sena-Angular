import { Component } from '@angular/core';
import { Nav } from '../shared/components/nav/nav';
import { Footer } from '../shared/components/footer/footer';
import { Header } from '../shared/components/header/header';

@Component({
  selector: 'app-ayuda',
  imports: [Nav, Footer, Header],
  templateUrl: './ayuda.html',
  styleUrl: './ayuda.css'
})
export class Ayuda {

}
