import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardmoduleComponent } from './dashboardmodule.component';
const routes: Routes = [
  {
    path: '',
    component: DashboardmoduleComponent 
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DashboardmoduleRoutingModule { }
