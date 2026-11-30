import { Component } from '@angular/core';
import { Personaje } from '../../interfaces/personaje.interface';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'dbz-add-personaje',
  styleUrl: './dbz-add-personaje.css',
  templateUrl: './dbz-add-personaje.html',
  standalone: false
})
export class DbzAddPersonaje {
  public personaje: Personaje ={
    nombre: '',
    fuerza: 0
  };

  public addPersonaje(): void{
    console.log(this.personaje);
  }
}
