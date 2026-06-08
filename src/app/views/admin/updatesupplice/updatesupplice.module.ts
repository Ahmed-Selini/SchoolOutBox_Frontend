import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UpdatesuppliceRoutingModule } from './updatesupplice-routing.module';
import { UpdatesuppliceComponent } from './updatesupplice/updatesupplice.component';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    UpdatesuppliceComponent
  ],
  imports: [
    CommonModule,
    UpdatesuppliceRoutingModule,
    FormsModule
  ]
})
export class UpdatesuppliceModule { }
