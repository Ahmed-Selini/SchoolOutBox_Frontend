import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GestionCategoryRoutingModule } from './gestion-category-routing.module';
import { GestionCategoryComponent } from './gestion-category/gestion-category.component';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    GestionCategoryComponent
  ],
  imports: [
    CommonModule,
    GestionCategoryRoutingModule, FormsModule
  ]
})
export class GestionCategoryModule { }
