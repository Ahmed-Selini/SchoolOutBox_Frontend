import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RequestofferUserRoutingModule } from './requestoffer-user-routing.module';
import { RequestofferUserComponent } from './requestoffer-user/requestoffer-user.component';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    RequestofferUserComponent
  ],
  imports: [
    CommonModule,
    RequestofferUserRoutingModule, FormsModule
  ]
})
export class RequestofferUserModule { }
