import { Injectable } from '@angular/core';
import { Personaje } from '../interfaces/personaje.interface';
import {v4 as uuid} from 'uuid';

@Injectable({ providedIn: 'root' })
export class DbzService {
  constructor() { }

  public personajes: Personaje[] = [{
    id: uuid(),
    nombre: 'Krilin',
    fuerza: 500
  }, {
    id: uuid(),
    nombre: 'Goku',
    fuerza: 10000
  }];

  public onNewPersonaje(personaje: Personaje): void{
    this.personajes = [...this.personajes, {id: uuid(),...personaje}];

  }

  public onDeletePersonaje(indice: number): void {
  const eliminado = this.personajes.splice(indice, 1);
  console.log('Personaje eliminado:', eliminado);
  }

  public deletePersonajeById(id: string){
    this.personajes = this.personajes.filter (personaje => personaje.id !== id)
  }

}
