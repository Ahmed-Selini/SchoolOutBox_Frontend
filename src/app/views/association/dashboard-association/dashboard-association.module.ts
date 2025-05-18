import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DashboardAssociationRoutingModule } from './dashboard-association-routing.module';
import { DashboardAssociationComponent } from './dashboard-association/dashboard-association.component';


@NgModule({
  declarations: [
    DashboardAssociationComponent
  ],
  imports: [
    CommonModule,
    DashboardAssociationRoutingModule
  ]
})
export class DashboardAssociationModule { }
