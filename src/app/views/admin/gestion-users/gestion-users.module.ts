import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GestionUsersRoutingModule } from './gestion-users-routing.module';
import { GestionUsersComponent } from './gestion-users/gestion-users.component';
import { AdmingestionusersFilter } from './admingestionusersFilter';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    GestionUsersComponent,
    AdmingestionusersFilter
  ],
  imports: [
    CommonModule,
    GestionUsersRoutingModule,
    FormsModule
  ]
})
export class GestionUsersModule { }
