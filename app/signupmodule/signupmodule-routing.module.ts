import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SignupmoduleComponent } from './signupmodule.component';
const routes: Routes = [{ path: '', component: SignupmoduleComponent}];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SignupmoduleRoutingModule { }
