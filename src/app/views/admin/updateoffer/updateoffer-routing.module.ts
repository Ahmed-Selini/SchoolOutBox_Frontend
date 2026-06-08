import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UpdateofferComponent } from './updateoffer/updateoffer.component';

const routes: Routes = [
  {path:"",component:UpdateofferComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UpdateofferRoutingModule { }
