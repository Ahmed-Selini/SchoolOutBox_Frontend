import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GetRequestofferComponent } from './get-requestoffer/get-requestoffer.component';

const routes: Routes = [
  {path:'',component:GetRequestofferComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GetRequestofferRoutingModule { }
