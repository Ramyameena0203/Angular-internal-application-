import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators} from '@angular/forms';
import { Router } from '@angular/router';
// import { AbstractControl, FormBuilder, FormControl, FormGroup, ValidatorFn, Validators } from '@angular/forms';
// import { Router } from '@angular/router';
import { SigninserviceService } from '../service/signinservice.service';
import { SigninService } from '../services/signin.service';
@Component({
  selector: 'app-signupmodule',
  templateUrl: './signupmodule.component.html',
  styleUrls: ['./signupmodule.component.scss']
})
export class SignupmoduleComponent implements OnInit {
   title='signup';
   public signupForm!:FormGroup;
   alert: boolean = false;
   
  constructor(private router: Router, private FormBuilder: FormBuilder,private service:SigninserviceService) { 
    this.signupForm! = this.FormBuilder.group({
      name:['',[Validators.required]],
      contact:['',[Validators.required, Validators.pattern('[0-9]{10}')]],
      email:['',[Validators.email, Validators.required]],
      password:['',[Validators.required]],
    })
  }
onRegister(){
  let values={
    name:this.signupForm.get('name')?.value,
    email:this.signupForm.get('email')?.value,
    password:this.signupForm.get('password')?.value,
    // confirmpassword: this.reactiveForm.get('confirmpassword')?.value
  }
  console.log("values",values);

  let check=this.service.signin.some((x:any) => x.email === values.email );
  if(check){
    console.log('check');
      this.alert=true;
  }
  else{
    this.service.signin.push(values);

    console.log(this.service.signin);
    this.router.navigate(['/']);
  }
  // alert()
  // {
  //   this.alert
  // }
 
  //value pushing into to service file
  // this.service.signin.push(values);

  // console.log(this.service.signin);
  // this.router.navigate(['/']);
}
  ngOnInit(): void {
  }

}
