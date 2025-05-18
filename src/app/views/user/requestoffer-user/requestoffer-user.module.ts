import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RequestofferUserRoutingModule } from './requestoffer-user-routing.module';
import { RequestofferUserComponent } from './requestoffer-user/requestoffer-user.component';


@NgModule({
  declarations: [
    RequestofferUserComponent
  ],
  imports: [
    CommonModule,
    RequestofferUserRoutingModule
  ]
})
export class RequestofferUserModule { }
