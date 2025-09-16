import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { FlatpickrModule } from 'angularx-flatpickr';
// import { CalendarModule, DateAdapter } from 'angular-calendar';
// import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
// import { NgbModalModule } from '@ng-bootstrap/ng-bootstrap';
// import { DemoComponent } from './component';
// import { SharedmoduleRoutingModule } from './sharedmodule-routing.module';
// import { CalendarComponent } from '../calendar/calendar.component';
import { CalendarComponent } from './calendar/calendar.component';

import { BrowserModule } from '@angular/platform-browser';
// import { AppRoutingModule } from './app-routing.module';
// import { AppComponent } from './app.component';
import { CalendarModule, DateAdapter } from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
// import { MaterialModule } from 'src/app/material.module';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
// import { DragCompComponent } from 'angular-draggable-droppable';
// import { DragCompComponent } from './view/drag-comp/drag-comp.component';
// import { calenderModule } from './calendar/calendar.component'
// import { ViewChild } from '@angular/core'; 
@NgModule({
  declarations: [
    CalendarComponent,
    // AppComponent,
    // DragCompComponent
    // DemoComponent
    // ViewChild
  ],
  imports: [
    CommonModule,
    // BrowserModule,
    // AppRoutingModule,
    CalendarModule.forRoot({
      provide: DateAdapter,
      useFactory: adapterFactory,
    }),
    ReactiveFormsModule,
     FormsModule
    // FormsModule,
    // NgbModalModule,
    // FlatpickrModule.forRoot(),
    // CalendarModule.forRoot({
    //   provide: DateAdapter,
    //   useFactory: adapterFactory,
    // SharedmoduleRoutingModule,
    // CalendarComponent
    // }),
  ],
  exports: [
    CalendarComponent,
    // DemoComponent
  ]
})
export class SharedmoduleModule { }
