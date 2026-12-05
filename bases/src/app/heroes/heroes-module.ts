import { NgModule } from '@angular/core';
import { Heroe } from './heroe/heroe';
import { ListaComponent } from './lista/lista';
import { CommonModule } from '@angular/common';

@NgModule({
  declarations: [Heroe, ListaComponent],
  exports: [Heroe, ListaComponent],
  imports: [CommonModule],
})
export class HeroesModule {}
