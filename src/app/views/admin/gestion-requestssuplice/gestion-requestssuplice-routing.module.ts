import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GestionRequestssupliceComponent } from './gestion-requestssuplice/gestion-requestssuplice.component';

const routes: Routes = [
  {path:'',component:GestionRequestssupliceComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GestionRequestssupliceRoutingModule { }
