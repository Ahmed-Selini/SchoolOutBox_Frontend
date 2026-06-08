import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MyQuestionRoutingModule } from './my-question-routing.module';
import { MyQuestionComponent } from './my-question/my-question.component';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    MyQuestionComponent
  ],
  imports: [
    CommonModule,
    MyQuestionRoutingModule,FormsModule
  ]
})
export class MyQuestionModule { }
