import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutmoduleComponent } from './layoutmodule.component';

const routes: Routes = [{ path: '', component: LayoutmoduleComponent,
   
      children:[
        {
          path:"dashboard",
          loadChildren: ()=>
          import("./dashboardmodule/dashboardmodule.module").then((m)=>m.DashboardmoduleModule),
        },
        // {
        //   path:"calendar",
        //   loadChildren: ()=>
        //   import("./calendarmodule/calendarmodule.module").then((m) => m.CalendarmoduleModule)
        // },
        // path:"calendar",
        // loadChildren: ();
        // import("./sharedmodule/calend")
      ]
}];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LayoutmoduleRoutingModule { }
