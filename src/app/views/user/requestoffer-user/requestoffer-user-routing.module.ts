import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RequestofferUserComponent } from './requestoffer-user/requestoffer-user.component';

const routes: Routes = [
  {path:"",component:RequestofferUserComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RequestofferUserRoutingModule { }
