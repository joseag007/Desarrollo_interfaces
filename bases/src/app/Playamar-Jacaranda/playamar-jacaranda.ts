import { Component } from '@angular/core';
import { NgIf, NgFor } from '@angular/common';

@Component({
  imports: [NgIf, NgFor],
  selector: 'app-Playamar-Jacaranda',
  styleUrl: './Playamar-Jacaranda.css',
  templateUrl: './Playamar-Jacaranda.html',
})
export class PlayamarJacaranda {
  public nombre: string = "IES Playamar";
  public localidad: string = "Torremolinos";
  public familiasProfesionales: string[] = ["Informática y Comunicaciones", "Transporte y Mantenimiento de Vehículos"];
  public centro: string = "IES PLAYAMAR";
  public img: string = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSp0jWehmx93KAKnNpHuwsq2XjOqrKPpHaOMHsw61i2Xw&s=10";

  public centros: any[] = [
    {
      nombre: "IES Playamar",
      localidad: "Torremolinos",
      familiasProfesionales: ["Informática y Comunicaciones", "Transporte y Mantenimiento de Vehículos"],
      centro: "IES PLAYAMAR",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSp0jWehmx93KAKnNpHuwsq2XjOqrKPpHaOMHsw61i2Xw&s=10",
    },
    {
      nombre: "IES Jacaranda",
      localidad: "Churriana",
      familiasProfesionales: ["Hostelería y Turismo"],
      centro: "IES JACARANDA",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSU8dVXiKOEMrGw5eXIJa2Du6XPiYlDYFR_-j7N9octNg&s=10",
    }
  ];

  public pila: any[] = [];
  public posicion: number = 0;

  public Siguiente(): void {
    this.posicion = 1;
    this.nombre = "IES Jacaranda";
    this.localidad = "Churriana";
    this.familiasProfesionales = ["Hostelería y Turismo"];
    this.centro = "IES JACARANDA";
    this.img= "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSU8dVXiKOEMrGw5eXIJa2Du6XPiYlDYFR_-j7N9octNg&s=10";
  }

  public Anterior(): void {
    this.posicion = 0;
    this.nombre = "IES Playamar";
    this.localidad = "Torremolinos";
    this.familiasProfesionales = ["Informática y Comunicaciones", "Transporte y Mantenimiento de Vehículos"];
    this.centro = "IES PLAYAMAR";
    this.img = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSp0jWehmx93KAKnNpHuwsq2XjOqrKPpHaOMHsw61i2Xw&s=10";
  }

  public Eliminar(): void {
    if (this.centros.length > 0) {
      let borrado = this.centros.splice(this.posicion, 1)[0];
      this.pila.push(borrado);

      if (this.posicion >= this.centros.length && this.posicion > 0) {
        this.posicion--;
      }

      if (this.centros.length > 0) {
        this.nombre = this.centros[this.posicion].nombre;
        this.localidad = this.centros[this.posicion].localidad;
        this.familiasProfesionales = this.centros[this.posicion].familiasProfesionales;
        this.centro = this.centros[this.posicion].centro;
        this.img = this.centros[this.posicion].img;
      } else {
        this.nombre = "";
        this.localidad = "";
        this.familiasProfesionales = [];
        this.centro = "";
        this.img = "";
      }
    }
  }

  public Insertar(): void {
    if (this.pila.length > 0) {
      let recuperado = this.pila.pop();
      this.centros.splice(this.posicion, 0, recuperado);

      this.nombre = this.centros[this.posicion].nombre;
      this.localidad = this.centros[this.posicion].localidad;
      this.familiasProfesionales = this.centros[this.posicion].familiasProfesionales;
      this.centro = this.centros[this.posicion].centro;
      this.img = this.centros[this.posicion].img;
    }
  }
}
