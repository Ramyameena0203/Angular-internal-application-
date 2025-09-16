import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LayoutmoduleRoutingModule } from './layoutmodule-routing.module';
import { LayoutmoduleComponent } from './layoutmodule.component';
// import { CalendarmoduleComponent } from './calendarmodule.component';


@NgModule({
  declarations: [
    LayoutmoduleComponent,
    //CalendarmoduleComponent
    
  ],
  imports: [
    CommonModule,
    LayoutmoduleRoutingModule
  ]
})
export class LayoutmoduleModule { }
