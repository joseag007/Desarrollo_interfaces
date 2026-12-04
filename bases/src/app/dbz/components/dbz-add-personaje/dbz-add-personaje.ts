import { Component, EventEmitter, Output } from '@angular/core';
import { Personaje } from '../../interfaces/personaje.interface';

@Component({
  selector: 'dbz-add-personaje',
  styleUrl: './dbz-add-personaje.css',
  templateUrl: './dbz-add-personaje.html',
  standalone: false
})
export class DbzAddPersonaje {

  @Output()
  public onNewPersonaje: EventEmitter<Personaje> = new EventEmitter();

  public personaje: Personaje = {
    nombre: '',
    fuerza: 0
  };

  public addPersonaje(): void {

    if (this.personaje.nombre.length === 0) return;

    this.onNewPersonaje.emit({ ...this.personaje });

    this.personaje = {
      nombre: '',
      fuerza: 0
    }
  }

  public borrarPersonaje(): void {

    if (this.personaje.nombre.length === 0) return;

    this.onNewPersonaje.emit({ ...this.personaje });

    this.personaje = {
      nombre: '',
      fuerza: 0
    }
  }

}
