import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MySupplyRoutingModule } from './my-supply-routing.module';
import { MySupplyComponent } from './my-supply/my-supply.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    MySupplyComponent
  ],
  imports: [
    CommonModule,
    MySupplyRoutingModule,FormsModule,ReactiveFormsModule
  ]
})
export class MySupplyModule { }
