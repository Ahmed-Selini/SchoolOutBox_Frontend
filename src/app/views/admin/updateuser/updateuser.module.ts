import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UpdateuserRoutingModule } from './updateuser-routing.module';
import { UpdateuserComponent } from './updateuser/updateuser.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    UpdateuserComponent
  ],
  imports: [
    CommonModule,
    UpdateuserRoutingModule,
    FormsModule,
    ReactiveFormsModule
  ]
})
export class UpdateuserModule { }
