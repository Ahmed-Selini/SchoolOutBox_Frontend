import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GetRequestsupliceRoutingModule } from './get-requestsuplice-routing.module';
import { GetRequestsupliceComponent } from './get-requestsuplice/get-requestsuplice.component';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    GetRequestsupliceComponent
  ],
  imports: [
    CommonModule,
    GetRequestsupliceRoutingModule,FormsModule
  ]
})
export class GetRequestsupliceModule { }
