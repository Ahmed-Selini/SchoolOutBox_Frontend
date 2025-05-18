import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GetRequestsupliceComponent } from './get-requestsuplice/get-requestsuplice.component';

const routes: Routes = [
  {path:'',component:GetRequestsupliceComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GetRequestsupliceRoutingModule { }
