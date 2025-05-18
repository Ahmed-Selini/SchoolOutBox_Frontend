import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GestionRequestssupliceRoutingModule } from './gestion-requestssuplice-routing.module';
import { GestionRequestssupliceComponent } from './gestion-requestssuplice/gestion-requestssuplice.component';


@NgModule({
  declarations: [
    GestionRequestssupliceComponent
  ],
  imports: [
    CommonModule,
    GestionRequestssupliceRoutingModule
  ]
})
export class GestionRequestssupliceModule { }
