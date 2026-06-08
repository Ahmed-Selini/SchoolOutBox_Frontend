import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CreatequestionRoutingModule } from './createquestion-routing.module';
import { CreatequestionComponent } from './createquestion/createquestion.component';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    CreatequestionComponent
  ],
  imports: [
    CommonModule,
    CreatequestionRoutingModule,FormsModule
  ]
})
export class CreatequestionModule { }
