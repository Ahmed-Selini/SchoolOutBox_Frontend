import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GestionTypesupliceRoutingModule } from './gestion-typesuplice-routing.module';
import { GestionTypesupliceComponent } from './gestion-typesuplice/gestion-typesuplice.component';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    GestionTypesupliceComponent
  ],
  imports: [
    CommonModule,
    GestionTypesupliceRoutingModule, FormsModule
  ]
})
export class GestionTypesupliceModule { }
