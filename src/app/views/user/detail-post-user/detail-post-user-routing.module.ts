import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DetailPostUserComponent } from './detail-post-user/detail-post-user.component';

const routes: Routes = [
  {path:"",component:DetailPostUserComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DetailPostUserRoutingModule { }
