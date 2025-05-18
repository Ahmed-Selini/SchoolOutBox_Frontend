import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminLayoutComponent } from './admin-layout/admin-layout.component';
import { AssociationLayoutComponent } from './association-layout/association-layout.component';
import { SigninComponent } from './signin/signin.component';
import { VerifemailComponent } from './verifemail/verifemail.component';
import { ForgetpasswordComponent } from './forgetpassword/forgetpassword.component';
import { ResetpasswordComponent } from './resetpassword/resetpassword.component';
import { UserLayoutComponent } from './user-layout/user-layout.component';
import { RouterModule } from '@angular/router';
import { SignupComponent } from './signup/signup.component';
import { FormsModule } from '@angular/forms';



@NgModule({
  declarations: [
    AdminLayoutComponent,
    AssociationLayoutComponent,
    SigninComponent,
    VerifemailComponent,
    ForgetpasswordComponent,
    ResetpasswordComponent,
    UserLayoutComponent,
    SignupComponent
  ],
  imports: [
    CommonModule,
    RouterModule, 
    FormsModule,
  ]
})
export class LayoutModule {}
