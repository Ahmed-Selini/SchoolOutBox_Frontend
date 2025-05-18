import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MySupplyRoutingModule } from './my-supply-routing.module';
import { MySupplyComponent } from './my-supply/my-supply.component';


@NgModule({
  declarations: [
    MySupplyComponent
  ],
  imports: [
    CommonModule,
    MySupplyRoutingModule
  ]
})
export class MySupplyModule { }
