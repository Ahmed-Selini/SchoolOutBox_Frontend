import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardAssociationComponent } from './dashboard-association/dashboard-association.component';

const routes: Routes = [
  {path:'',component:DashboardAssociationComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DashboardAssociationRoutingModule { }
