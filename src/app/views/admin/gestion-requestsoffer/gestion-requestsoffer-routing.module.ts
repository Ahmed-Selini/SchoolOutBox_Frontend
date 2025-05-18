import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GestionRequestsofferComponent } from './gestion-requestsoffer/gestion-requestsoffer.component';

const routes: Routes = [
  {path:'',component:GestionRequestsofferComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GestionRequestsofferRoutingModule { }
