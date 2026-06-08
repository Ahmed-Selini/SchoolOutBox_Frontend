import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UpdatesuppliceComponent } from './updatesupplice/updatesupplice.component';

const routes: Routes = [
  {path:"",component:UpdatesuppliceComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UpdatesuppliceRoutingModule { }
