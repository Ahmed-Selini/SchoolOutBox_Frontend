import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RequestsupplyUserRoutingModule } from './requestsupply-user-routing.module';
import { RequestsupplyUserComponent } from './requestsupply-user/requestsupply-user.component';


@NgModule({
  declarations: [
    RequestsupplyUserComponent
  ],
  imports: [
    CommonModule,
    RequestsupplyUserRoutingModule
  ]
})
export class RequestsupplyUserModule { }
