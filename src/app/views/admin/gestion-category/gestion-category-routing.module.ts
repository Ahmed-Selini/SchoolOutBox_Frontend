import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GestionCategoryComponent } from './gestion-category/gestion-category.component';

const routes: Routes = [
  {path:'',component:GestionCategoryComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GestionCategoryRoutingModule { }
