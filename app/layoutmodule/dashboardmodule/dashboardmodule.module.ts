import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DashboardmoduleRoutingModule } from './dashboardmodule-routing.module';
import { DashboardmoduleComponent } from './dashboardmodule.component';
import { SharedmoduleModule } from 'src/app/sharedmodule/sharedmodule.module';
// import { CalendarmoduleComponent } from './calendarmodule/calendarmoduleComponent'
// import { CalendarmoduleModule } from '../calendarmodule/calendarmodule.module';
// import { CalendarmoduleRoutingModule } from '../calendarmodule/calendarmodule-routing.module';
// import { CalendarmoduleComponent } from '../calendarmodule/calendarmodule.component';
// import { SharedmoduleRoutingModule } from './sharedmodule-routing.module';
// import { CalendarComponent } from '../calendar/CalendarComponent.component';
// import { SharedmoduleModule } from 'src/app/sharedmodule/sharedmodule.module';
// import { SharedmoduleRoutingModule } from 'src/app/sharedmodule/sharedmodule-routing.module';


// import { CalendarComponent } from 'src/app/calendar/calendar.component';

@NgModule({
  declarations: [
    DashboardmoduleComponent,

    // CalendarComponent
    // CalendarmoduleRoutingModule,
    // CalendarmoduleComponent
  ],
  imports: [
    CommonModule,
    DashboardmoduleRoutingModule,
    FormsModule,
    SharedmoduleModule,
    // SharedmoduleRoutingModule
    // SharedmoduleRoutingModule
    // CalendarmoduleRoutingModule,
    // CalendarmoduleRoutingModule
  ]
})
export class DashboardmoduleModule { }
