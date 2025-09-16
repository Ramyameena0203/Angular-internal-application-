import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginmoduleComponent } from './loginmodule.component';

const routes: Routes = [{ path: '', component: LoginmoduleComponent,
    // children:[
    //   {path:'forgetpassword', loadChildren: () => import('/forgetpasswordmodule').then(m => m.forgetpasswordmodule)}
    // ] 

},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LoginmoduleRoutingModule { }
