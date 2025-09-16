import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SignupmoduleRoutingModule } from './signupmodule-routing.module';
import { SignupmoduleComponent } from './signupmodule.component';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    SignupmoduleComponent
  ],
  imports: [
    CommonModule,
    SignupmoduleRoutingModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule
  ]
})
export class SignupmoduleModule { }
