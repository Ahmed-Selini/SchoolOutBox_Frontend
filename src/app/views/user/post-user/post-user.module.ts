import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PostUserRoutingModule } from './post-user-routing.module';
import { PostUserComponent } from './post-user/post-user.component';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    PostUserComponent
  ],
  imports: [
    CommonModule,
    PostUserRoutingModule,FormsModule
  ]
})
export class PostUserModule { }
