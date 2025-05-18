import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserLayoutComponent } from './layouts/user-layout/user-layout.component';
import { AdminLayoutComponent } from './layouts/admin-layout/admin-layout.component';
import { SigninComponent } from './layouts/signin/signin.component';
import { VerifemailComponent } from './layouts/verifemail/verifemail.component';
import { AssociationLayoutComponent } from './layouts/association-layout/association-layout.component';
import { SignupComponent } from './layouts/signup/signup.component';
import { ForgetpasswordComponent } from './layouts/forgetpassword/forgetpassword.component';
import { ResetpasswordComponent } from './layouts/resetpassword/resetpassword.component';

const routes: Routes = [

  {path:'',component:UserLayoutComponent,children:[
    {path:'',loadChildren:()=>import('./views/user/home/home.module').then(m=>m.HomeModule)},
    {path:'aboutus',loadChildren:()=>import('./views/user/aboutus/aboutus.module').then(m=>m.AboutusModule)},
    {path:'contact',loadChildren:()=>import('./views/user/contact/contact.module').then(m=>m.ContactModule)},
    {path:'post-user',loadChildren:()=>import('./views/user/post-user/post-user-routing.module').then(m=>m.PostUserRoutingModule)},
    {path:'create-post',loadChildren:()=>import('./views/user/create-post/create-post-routing.module').then(m=>m.CreatePostRoutingModule)},
    {path:'my-account',loadChildren:()=>import('./views/user/my-account/my-account-routing.module').then(m=>m.MyAccountRoutingModule)},
    {path:'my-offer',loadChildren:()=>import('./views/user/my-offer/my-offer-routing.module').then(m=>m.MyOfferRoutingModule)},
    {path:'my-supply',loadChildren:()=>import('./views/user/my-supply/my-supply-routing.module').then(m=>m.MySupplyRoutingModule)},
    {path:'blog',loadChildren:()=>import('./views/user/blog/blog-routing.module').then(m=>m.BlogRoutingModule)},
    {path:'blog-detail',loadChildren:()=>import('./views/user/blog-detail/blog-detail-routing.module').then(m=>m.BlogDetailRoutingModule)},
    {path:'detail-post-user',loadChildren:()=>import('./views/user/detail-post-user/detail-post-user-routing.module').then(m=>m.DetailPostUserRoutingModule)},
    {path:'requestsupply-user',loadChildren:()=>import('./views/user/requestsupply-user/requestsupply-user-routing.module').then(m=>m.RequestsupplyUserRoutingModule)},
    {path:'requestoffer-user',loadChildren:()=>import('./views/user/requestoffer-user/requestoffer-user-routing.module').then(m=>m.RequestofferUserRoutingModule)},
  ]},

  {path:'admin',component:AdminLayoutComponent,children:[
    {path:'',loadChildren:()=>import('./views/admin/dashboard-admin/dashboard-admin.module').then(m=>m.DashboardAdminModule)},
    {path:'dashboard',loadChildren:()=>import('./views/admin/dashboard-admin/dashboard-admin.module').then(m=>m.DashboardAdminModule)},
    {path:'gestionusers',loadChildren:()=>import('./views/admin/gestion-users/gestion-users.module').then(m=>m.GestionUsersModule)},
    {path:'gestionrequestsoffer',loadChildren:()=>import('./views/admin/gestion-requestsoffer/gestion-requestsoffer.module').then(m=>m.GestionRequestsofferModule)},
    {path:'gestionrequestssuplice',loadChildren:()=>import('./views/admin/gestion-requestssuplice/gestion-requestssuplice.module').then(m=>m.GestionRequestssupliceModule)},
    {path:'postcomment',loadChildren:()=>import('./views/admin/gestion-post-comment/gestion-post-comment.module').then(m=>m.GestionPostCommentModule)},
    {path:'gestioncategory',loadChildren:()=>import('./views/admin/gestion-category/gestion-category.module').then(m=>m.GestionCategoryModule)},
    {path:'gestiontypesuplice',loadChildren:()=>import('./views/admin/gestion-typesuplice/gestion-typesuplice.module').then(m=>m.GestionTypesupliceModule)},
    {path:'gestionquestionreply',loadChildren:()=>import('./views/admin/gestion-questionreply/gestion-questionreply.module').then(m=>m.GestionQuestionreplyModule)},
    {path:'gestionusers/adduser',loadChildren:()=>import('./views/admin/adduser/adduser.module').then(m=>m.AdduserModule)},
    {path:'gestionusers/updateuser',loadChildren:()=>import('./views/admin/updateuser/updateuser.module').then(m=>m.UpdateuserModule)},
  ]},

  {path:'association',component:AssociationLayoutComponent,children:[
    {path:'',loadChildren:()=>import('./views/association/dashboard-association/dashboard-association.module').then(m=>m.DashboardAssociationModule)},
    {path:'getrequestoffer',loadChildren:()=>import('./views/association/get-requestoffer/get-requestoffer.module').then(m=>m.GetRequestofferModule)},
    {path:'getrequestsuplice',loadChildren:()=>import('./views/association/get-requestsuplice/get-requestsuplice.module').then(m=>m.GetRequestsupliceModule)},
  ]},


  {path:'login',component:SigninComponent},
  {path:'register',component:SignupComponent},
  {path:'forgetPassword',component:ForgetpasswordComponent},
  {path:'resetPassword',component:ResetpasswordComponent},
  {path:'verif-email',component:VerifemailComponent},
  {path:'**',component:SigninComponent},

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
