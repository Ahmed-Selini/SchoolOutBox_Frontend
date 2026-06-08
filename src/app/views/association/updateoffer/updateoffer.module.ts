import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UpdateofferRoutingModule } from './updateoffer-routing.module';
import { UpdateofferComponent } from './updateoffer/updateoffer.component';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    UpdateofferComponent
  ],
  imports: [
    CommonModule,
    UpdateofferRoutingModule, FormsModule
  ]
})
export class UpdateofferModule { }
