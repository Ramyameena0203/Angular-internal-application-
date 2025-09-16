import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [{ path: "", loadChildren: () => import('./loginmodule/loginmodule.module').then(m => m.LoginmoduleModule) },
  { path: 'layoutmodule', loadChildren: () => import('./layoutmodule/layoutmodule.module').then(m => m.LayoutmoduleModule) },
  { path: 'forgetpasswordmodule', loadChildren: () => import('./forgetpasswordmodule/forgetpasswordmodule.module').then(m => m.ForgetpasswordmoduleModule) },
  { path: 'signupmodule', loadChildren: () => import('./signupmodule/signupmodule.module').then(m => m.SignupmoduleModule) }
  // {
  //   path: "/login",
  //   loadChildren: ()=>
  //   import("./loginmodule/loginmodule.module").then((m)=> m.LoginmoduleModule),
  // },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
