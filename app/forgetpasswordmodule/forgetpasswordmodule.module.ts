import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ForgetpasswordmoduleRoutingModule } from './forgetpasswordmodule-routing.module';
import { ForgetpasswordmoduleComponent } from './forgetpasswordmodule.component';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
@NgModule({
  declarations: [
    ForgetpasswordmoduleComponent
  ],
  imports: [
    CommonModule,
    ForgetpasswordmoduleRoutingModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule
  ]
})
export class ForgetpasswordmoduleModule { }
