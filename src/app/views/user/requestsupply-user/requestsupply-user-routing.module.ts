import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RequestsupplyUserComponent } from './requestsupply-user/requestsupply-user.component';

const routes: Routes = [
  {path:"",component:RequestsupplyUserComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RequestsupplyUserRoutingModule { }
