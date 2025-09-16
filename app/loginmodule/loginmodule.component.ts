import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators, EmailValidator, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { __values } from 'tslib';
// import { AuthenticationService } from '../authentication.service';
import { SigninserviceService } from '../service/signinservice.service';

@Component({
  selector: 'app-loginmodule',
  templateUrl: './loginmodule.component.html', 
  styleUrls: ['./loginmodule.component.scss']
})
export class LoginmoduleComponent implements OnInit {
  alert: boolean = false

  public loginForm!: FormGroup
  // public forgetpasswordForm!: FormGroup
 
  // public signin = [
  //   {
  //     email: "ramyacse2021@gmail.com",
  //     password: "Ramya meena"
  //   }
  // ];
  formdata = { name: "" };
  submit = false;

  // public loginForm: FormGroup;

  constructor(private router: Router, private fb: FormBuilder, private service:SigninserviceService) {
    console.log("login");
    this.loginForm = this.fb.group({
      email: ['ramyacse2021@gmail.com', [Validators.email,Validators.required]],
      password: ['Ramya meena', Validators.required],
    });
  }


  ngOnInit(): void { }

  onLogin() {
    //  console.log(Array.prototype.find.call(this.signin, (x) => !EmailValidator.toString()));
    console.log(this.loginForm.value);
    // this.router.navigate(['/layoutmodule/dashboard'])

    let values = {
      email: this.loginForm.get('email')?.value,
      password: this.loginForm.get('password')?.value
    }
    console.log("values=",values)

    //  let result=this.signin.find((x) => x.emailid === x.emailid && x.password);
    let result = this.service.signin.find((x:any) => x.email === values.email && x.password === values.password);
    console.log(result)
    if (result) {
   
      this.router.navigate(['/layoutmodule/dashboard'])
    }
    else {
      // this.router.navigate(['/login'])
      this.alert=true
    }
    // else if(result = this.signin.find((x)=>x.emailid==="" || x.password ==="")){
    //     this.alert=true
    //   }
    // else if(result = this.signin.find((x)=>x.emailid!==values.email || x.password !==values.password )){
    //   this.alert=true
    // }
    // else{
    //     this.alert=true
    //   }
    // // this.alert==true 
    
    // let result = this.signin.find((x) => x.emailid===x.emailid && x.password);
    // if (result){
    //   this.router.navigate(['/layoutmodule/dashboard'])
    // }
    // else if(result = this.signin.find((x)=>x.emailid==="" && x.password)){
    //   this.alert=true
    // }
    // else if(result = this.signin.find((x)=>x.emailid==="" && "")){
    //   this.alert=true
    // }
    // else{

    // }


  }
  closeAlert()
  {
    this.alert=false
  }
onForgetpassword(){
 
  this.router.navigate(['/forgetpasswordmodule'])

  // console.log(this.onForgetpassword);
  console.log('forgetpassword');
}
  // public.result=this.signin.find(x => x.emailid===value.email) && xdescribe.pass===values.pass);
onSignup(){
  this.router.navigate(['/signupmodule'])
  console.log('signup');
}

}
