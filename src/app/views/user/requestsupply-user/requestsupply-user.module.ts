import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RequestsupplyUserRoutingModule } from './requestsupply-user-routing.module';
import { RequestsupplyUserComponent } from './requestsupply-user/requestsupply-user.component';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    RequestsupplyUserComponent
  ],
  imports: [
    CommonModule,
    RequestsupplyUserRoutingModule,FormsModule
  ]
})
export class RequestsupplyUserModule { }
