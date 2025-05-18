import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GestionTypesupliceComponent } from './gestion-typesuplice/gestion-typesuplice.component';

const routes: Routes = [
  {path:'',component:GestionTypesupliceComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GestionTypesupliceRoutingModule { }
