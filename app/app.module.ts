import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginmoduleComponent } from './loginmodule/loginmodule.component';
import { CommonModule } from '@angular/common';
import { SharedmoduleModule } from './sharedmodule/sharedmodule.module';
// import { LoginmoduleComponent } from './loginmodule.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginmoduleComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    AppRoutingModule,
    ReactiveFormsModule,
    SharedmoduleModule
  ],
   exports:[
    CommonModule,
    FormsModule,
    // ReactiveFormsModule
   ],

  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
