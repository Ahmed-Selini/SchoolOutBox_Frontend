import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GestionQuestionreplyRoutingModule } from './gestion-questionreply-routing.module';
import { GestionQuestionreplyComponent } from './gestion-questionreply/gestion-questionreply.component';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    GestionQuestionreplyComponent
  ],
  imports: [
    CommonModule,
    GestionQuestionreplyRoutingModule, FormsModule
  ]
})
export class GestionQuestionreplyModule { }
