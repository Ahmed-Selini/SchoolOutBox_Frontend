import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GestionPostCommentComponent } from './gestion-post-comment/gestion-post-comment.component';

const routes: Routes = [
  {path:'', component:GestionPostCommentComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GestionPostCommentRoutingModule { }
