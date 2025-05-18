import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GetRequestsupliceRoutingModule } from './get-requestsuplice-routing.module';
import { GetRequestsupliceComponent } from './get-requestsuplice/get-requestsuplice.component';


@NgModule({
  declarations: [
    GetRequestsupliceComponent
  ],
  imports: [
    CommonModule,
    GetRequestsupliceRoutingModule
  ]
})
export class GetRequestsupliceModule { }
