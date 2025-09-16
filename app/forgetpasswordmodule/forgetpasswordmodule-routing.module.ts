import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ForgetpasswordmoduleComponent } from './forgetpasswordmodule.component';
const routes: Routes = [{ path: '', component: ForgetpasswordmoduleComponent} ];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ForgetpasswordmoduleRoutingModule { }
