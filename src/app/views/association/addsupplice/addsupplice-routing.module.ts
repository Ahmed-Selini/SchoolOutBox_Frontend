import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddsuppliceComponent } from './addsupplice/addsupplice.component';

const routes: Routes = [
  {path:"",component:AddsuppliceComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AddsuppliceRoutingModule { }
