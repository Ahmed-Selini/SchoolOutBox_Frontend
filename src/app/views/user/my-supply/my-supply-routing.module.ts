import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MySupplyComponent } from './my-supply/my-supply.component';

const routes: Routes = [
  {path:"",component:MySupplyComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MySupplyRoutingModule { }
