import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MyOfferRoutingModule } from './my-offer-routing.module';
import { MyOfferComponent } from './my-offer/my-offer.component';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    MyOfferComponent
  ],
  imports: [
    CommonModule,
    MyOfferRoutingModule,FormsModule
  ]
})
export class MyOfferModule { }
