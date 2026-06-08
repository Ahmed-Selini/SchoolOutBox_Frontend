import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MyQuestionComponent } from './my-question/my-question.component';

const routes: Routes = [
  {path:"",component:MyQuestionComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MyQuestionRoutingModule { }
