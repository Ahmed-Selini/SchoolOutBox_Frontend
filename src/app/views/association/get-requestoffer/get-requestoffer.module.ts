import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GetRequestofferRoutingModule } from './get-requestoffer-routing.module';
import { GetRequestofferComponent } from './get-requestoffer/get-requestoffer.component';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    GetRequestofferComponent
  ],
  imports: [
    CommonModule,
    GetRequestofferRoutingModule,FormsModule
  ]
})
export class GetRequestofferModule { }
