import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { Personaje } from '../../interfaces/personaje.interface';

@Component({
  selector: 'dbz-lista',
  styleUrl: './dbz-lista.css',
  templateUrl: './dbz-lista.html',
  standalone:false
})
/*export class Lista implements OnInit {
  public nombreHeroes:string[] = ['Goku', 'Piccolo', 'Vegeta', 'Gohan', 'Trunks'];

  constructor() {}

  ngOnInit(): void {}
}*/

export class DbzListaComponent{
   @Input()
  public listaPersonajes: Personaje[] = [{
    nombre: 'Trunks',
    fuerza: 7000
  }]

  @Output()
  public onDelete: EventEmitter<string> = new EventEmitter();

   public borrarPersonaje(id?: string): void {
    if (!id) return;
    this.onDelete.emit(id);
    console.log("personaje eliminado", id)
  }

}
