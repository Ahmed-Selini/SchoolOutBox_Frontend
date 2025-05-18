import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GestionPostCommentRoutingModule } from './gestion-post-comment-routing.module';
import { GestionPostCommentComponent } from './gestion-post-comment/gestion-post-comment.component';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    GestionPostCommentComponent
  ],
  imports: [
    CommonModule,
    GestionPostCommentRoutingModule, FormsModule
  ]
})
export class GestionPostCommentModule { }
