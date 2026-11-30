import { Component } from '@angular/core';
import { Personaje } from '../interfaces/personaje.interface';

@Component({
  selector: 'app-dbz-main-page',
  templateUrl: './main-page.html',
  standalone: false
})
export class MainPageComponent {

  public personajes: Personaje[] = [
    {
      nombre: 'Krilin',
      fuerza: 500
    },
    {
      nombre: 'Goku',
      fuerza: 10000
    }
  ];

  onNuevoPersonaje(personaje: Personaje): void {
    this.personajes.push(personaje);
  }

}
