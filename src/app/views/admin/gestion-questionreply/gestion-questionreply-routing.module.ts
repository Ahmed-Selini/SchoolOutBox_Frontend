import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GestionQuestionreplyComponent } from './gestion-questionreply/gestion-questionreply.component';

const routes: Routes = [
  {path:'',component:GestionQuestionreplyComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GestionQuestionreplyRoutingModule { }
