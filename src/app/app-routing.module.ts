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

  {
    path: '', component: UserLayoutComponent, children: [
      { path: '', loadChildren: () => import('./views/user/home/home.module').then(m => m.HomeModule) },
      { path: 'aboutus', loadChildren: () => import('./views/user/aboutus/aboutus.module').then(m => m.AboutusModule) },
      { path: 'contact', loadChildren: () => import('./views/user/contact/contact.module').then(m => m.ContactModule) },
      { path: 'post-user', loadChildren: () => import('./views/user/post-user/post-user.module').then(m => m.PostUserModule) },
      { path: 'createquestion', loadChildren: () => import('./views/user/createquestion/createquestion.module').then(m => m.CreatequestionModule) },
      { path: 'questions', loadChildren: () => import('./views/user/questions/questions.module').then(m => m.QuestionsModule) },
      { path: 'my-account', loadChildren: () => import('./views/user/my-account/my-account.module').then(m => m.MyAccountModule) },
      { path: 'my-offer', loadChildren: () => import('./views/user/my-offer/my-offer.module').then(m => m.MyOfferModule) },
      { path: 'my-offer/updateoffer', loadChildren: () => import('./views/user/updateoffer/updateoffer.module').then(m => m.UpdateofferModule) },
      { path: 'my-supply/updatesupplice', loadChildren: () => import('./views/user/updatesupplice/updatesupplice.module').then(m => m.UpdatesuppliceModule) },
      { path: 'my-supply', loadChildren: () => import('./views/user/my-supply/my-supply.module').then(m => m.MySupplyModule) },
      { path: 'my-question', loadChildren: () => import('./views/user/my-question/my-question.module').then(m => m.MyQuestionModule) },
      { path: 'requestsupply-user', loadChildren: () => import('./views/user/requestsupply-user/requestsupply-user.module').then(m => m.RequestsupplyUserModule) },
      { path: 'requestoffer-user', loadChildren: () => import('./views/user/requestoffer-user/requestoffer-user.module').then(m => m.RequestofferUserModule) },
    ]
  },

  {
    path: 'admin', component: AdminLayoutComponent, children: [
      { path: '', loadChildren: () => import('./views/admin/dashboard-admin/dashboard-admin.module').then(m => m.DashboardAdminModule) },
      { path: 'dashboard', loadChildren: () => import('./views/admin/dashboard-admin/dashboard-admin.module').then(m => m.DashboardAdminModule) },
      { path: 'gestionusers', loadChildren: () => import('./views/admin/gestion-users/gestion-users.module').then(m => m.GestionUsersModule) },
      { path: 'gestionrequestsoffer', loadChildren: () => import('./views/admin/gestion-requestsoffer/gestion-requestsoffer.module').then(m => m.GestionRequestsofferModule) },
      { path: 'gestionrequestssuplice', loadChildren: () => import('./views/admin/gestion-requestssuplice/gestion-requestssuplice.module').then(m => m.GestionRequestssupliceModule) },
      { path: 'postcomment', loadChildren: () => import('./views/admin/gestion-post-comment/gestion-post-comment.module').then(m => m.GestionPostCommentModule) },
      { path: 'gestioncategory', loadChildren: () => import('./views/admin/gestion-category/gestion-category.module').then(m => m.GestionCategoryModule) },
      { path: 'gestiontypesuplice', loadChildren: () => import('./views/admin/gestion-typesuplice/gestion-typesuplice.module').then(m => m.GestionTypesupliceModule) },
      { path: 'gestionquestionreply', loadChildren: () => import('./views/admin/gestion-questionreply/gestion-questionreply.module').then(m => m.GestionQuestionreplyModule) },
      { path: 'gestionusers/adduser', loadChildren: () => import('./views/admin/adduser/adduser.module').then(m => m.AdduserModule) },
      { path: 'gestionusers/updateuser', loadChildren: () => import('./views/admin/updateuser/updateuser.module').then(m => m.UpdateuserModule) },
      { path: 'gestionrequestsoffer/updateoffer', loadChildren: () => import('./views/admin/updateoffer/updateoffer.module').then(m => m.UpdateofferModule) },
      { path: 'gestionrequestsoffer/addoffer', loadChildren: () => import('./views/admin/addoffer/addoffer.module').then(m => m.AddofferModule) },
      { path: 'gestionrequestssuplice/addsupplice', loadChildren: () => import('./views/admin/addsupplice/addsupplice.module').then(m => m.AddsuppliceModule) },
      { path: 'gestionrequestssuplice/updatesupplice', loadChildren: () => import('./views/admin/updatesupplice/updatesupplice.module').then(m => m.UpdatesuppliceModule) },
    ]
  },

  {
    path: 'association', component: AssociationLayoutComponent, children: [
      { path: '', loadChildren: () => import('./views/association/dashboard-association/dashboard-association.module').then(m => m.DashboardAssociationModule) },
      { path: 'getrequestoffer', loadChildren: () => import('./views/association/get-requestoffer/get-requestoffer.module').then(m => m.GetRequestofferModule) },
      { path: 'getrequestsuplice', loadChildren: () => import('./views/association/get-requestsuplice/get-requestsuplice.module').then(m => m.GetRequestsupliceModule) },
      { path: 'getrequestoffer/addoffer', loadChildren: () => import('./views/association/addoffer/addoffer.module').then(m => m.AddofferModule) },
      { path: 'getrequestsuplice/addsupplice', loadChildren: () => import('./views/association/addsupplice/addsupplice.module').then(m => m.AddsuppliceModule) },
      { path: 'getrequestoffer/updateoffer', loadChildren: () => import('./views/association/updateoffer/updateoffer.module').then(m => m.UpdateofferModule) },
      { path: 'getrequestsuplice/updatesupplice', loadChildren: () => import('./views/association/updatesupplice/updatesupplice.module').then(m => m.UpdatesuppliceModule) },
      { path: 'posts', loadChildren: () => import('./views/association/posts/posts.module').then(m => m.PostsModule) },
      { path: 'questions', loadChildren: () => import('./views/association/questions/questions.module').then(m => m.QuestionsModule) },
      { path: 'myaccount', loadChildren: () => import('./views/association/my-account/my-account.module').then(m => m.MyAccountModule) },
    ]
  },


  { path: 'login', component: SigninComponent },
  { path: 'register', component: SignupComponent },
  { path: 'forgetPassword', component: ForgetpasswordComponent },
  { path: 'resetPassword', component: ResetpasswordComponent },
  { path: 'verif-email', component: VerifemailComponent },
  { path: '**', component: SigninComponent },

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
