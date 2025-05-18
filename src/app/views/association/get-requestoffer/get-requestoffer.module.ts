import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GetRequestofferRoutingModule } from './get-requestoffer-routing.module';
import { GetRequestofferComponent } from './get-requestoffer/get-requestoffer.component';


@NgModule({
  declarations: [
    GetRequestofferComponent
  ],
  imports: [
    CommonModule,
    GetRequestofferRoutingModule
  ]
})
export class GetRequestofferModule { }
