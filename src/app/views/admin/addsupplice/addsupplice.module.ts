import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AddsuppliceRoutingModule } from './addsupplice-routing.module';
import { AddsuppliceComponent } from './addsupplice/addsupplice.component';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    AddsuppliceComponent
  ],
  imports: [
    CommonModule,
    AddsuppliceRoutingModule, FormsModule
  ]
})
export class AddsuppliceModule { }
