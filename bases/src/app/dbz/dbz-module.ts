import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MainPageComponent } from './pages/main-page';
import { DbzListaComponent } from './components/dbz-lista/dbz-lista';
import { DbzAddPersonaje } from './components/dbz-add-personaje/dbz-add-personaje';

@NgModule({
  declarations: [
    MainPageComponent,
    DbzListaComponent,
    DbzAddPersonaje
  ],
  exports: [
    MainPageComponent
  ],
  imports: [
    CommonModule,
    FormsModule
  ]
})
export class DbzModule { }
