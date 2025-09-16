import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LoginmoduleRoutingModule } from './loginmodule-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

// import { LoginmoduleComponent } from './loginmodule.component';


@NgModule({
  declarations: [
    //  LoginmoduleComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    LoginmoduleRoutingModule,
    ReactiveFormsModule,
    FormsModule
  ]
})
export class LoginmoduleModule {}
