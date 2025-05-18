import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GestionRequestsofferRoutingModule } from './gestion-requestsoffer-routing.module';
import { GestionRequestsofferComponent } from './gestion-requestsoffer/gestion-requestsoffer.component';


@NgModule({
  declarations: [
    GestionRequestsofferComponent
  ],
  imports: [
    CommonModule,
    GestionRequestsofferRoutingModule
  ]
})
export class GestionRequestsofferModule { }
