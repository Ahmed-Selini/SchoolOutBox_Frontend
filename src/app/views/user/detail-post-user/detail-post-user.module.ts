import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DetailPostUserRoutingModule } from './detail-post-user-routing.module';
import { DetailPostUserComponent } from './detail-post-user/detail-post-user.component';


@NgModule({
  declarations: [
    DetailPostUserComponent
  ],
  imports: [
    CommonModule,
    DetailPostUserRoutingModule
  ]
})
export class DetailPostUserModule { }
