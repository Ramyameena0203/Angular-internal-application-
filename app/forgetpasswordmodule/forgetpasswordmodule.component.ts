import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, ValidatorFn, Validators } from '@angular/forms';
import { Router } from '@angular/router';
// import { SigninService } from '../services/signin.service';
// import { SigninserviceService } from '../signinservice.service';
import { SigninserviceService } from '../service/signinservice.service';
// import { ValidatoService } from
@Component({
  selector: 'app-forgetpasswordmodule',
  templateUrl: './forgetpasswordmodule.component.html',
  styleUrls: ['./forgetpasswordmodule.component.scss']
})
export class ForgetpasswordmoduleComponent implements OnInit {
   title='forgetpassword';
   public reactiveForm!: FormGroup;
  //  submitted:boolean = false;
  alert: boolean = false
  // public submit= [
  //   {
  //     email: "ramyacse2021@gmail.com",
  //     newpassword: " ",
  //     confrompassword: " "
  //   }
  // ];

  constructor(private router: Router,private FormBuilder: FormBuilder, private service:SigninserviceService) { 
    console.log("forgetpass");
      this.reactiveForm! = this.FormBuilder.group({
        email: ['', [Validators.email,Validators.required]],
        newpassword: ['',[Validators.required, this.forbiddenNameValidator]],
        confirmpassword: ['',[Validators.required, this.forbiddenNameValidator]]
      });
    // this.reactivform = this.formbuilder.group({
    //   email: new FormControl(),
    //   password: new FormControl(),
    //   conformpassword: new FormControl()
    // })
  }
  // get f (){return this.reactiveForm.controls}

  onSubmit(){
    

    let values={
      email:this.reactiveForm.get('email')?.value,
      newpassword:this.reactiveForm.get('newpassword')?.value,
      confirmpassword: this.reactiveForm.get('confirmpassword')?.value
    }
    console.log("values",values)

    // let res={
    //   email:this.service.signin.get('email')?.value,
      
    // }
    // console.log('res');

    // let result = this.service.signin.find((x:any) => x.email === values.email);
    let result = this.service.signin.find((x:any) => x.email === values.email);
    console.log(result);
    if(result){
      result.password=values.newpassword;
      console.log("result:",result);
    }
    else{
     this.alert=true
    }
    

    

    let pwd = values.newpassword === values.confirmpassword;
    console.log("valid:" ,pwd);
   
    

    
    // result?.password= values.newpassword;
    // if(result){
    //   result.password=values.newpassword;
    //   console.log("result:",result);
    // }
    // else{
    //  this.alert=true
    // }
    // console.log("result:",result);
    // result.password=values.newpassword;
    // console.log(result)
    if(result){
      this.router.navigate(['/'])
    }
    else{
      this.alert=true
    }
  }
  ngOnInit(): void {
  }
  // forbiddenNameValidator(forbiddenName: RegExp): ValidatorFn{
  // // (nameRe: RegExp): ValidatorFn {
  //   return (control: AbstractControl): {[key: string]:any} | null => {
  //     const forbidden = forbiddenName.test(control.value);
  //     //  const forbidden = nameRe.test(control.value);
  //     return forbidden ? {forbiddenName: {value: control.value}} : null;
  //   };
  // }
  forbiddenNameValidator(control : AbstractControl){
      if(control &&(control.value!== null || control.value !== undefined)){
      const confirmpassword=control.value;
      const passwordControl = control.parent?.get('newpassword');
      if(passwordControl){
        const newpassword = passwordControl.value;
        if(newpassword !== confirmpassword){
          return newpassword ? {forbiddenName: {value: control.value}} : null;
          // {forbiddenName: {value: control.value}}
        }
      }
    }
    return null;
  }
  // ch(e:any){
  //   if(e.checked){
  //   this.reactiveForm.controls['password'].setValidators([Validators.required])
  //   this.reactiveForm.controls['password'].updateValueAndValidity()
  //   }
  //   else{
  //   this.reactiveForm.controls['password'].setValidators(null)
  //   this.reactiveForm.controls['password'].updateValueAndValidity()
  //   }
  //   }

}


  // MustMatch(controlName: string, matchingControlName: string) {
  //   return (formGroup: FormGroup) => {
  //   const control = formGroup.controls[controlName];
  //   const matchingControl = formGroup.controls[matchingControlName];
  //   if (matchingControl.errors && !matchingControl.errors) {
  //   return;
  //   }
    // if (control.value !== matchingControl.value) {
    // matchingControl.setErrors({ mustMatch: true });
    // } else {
    // matchingControl.setErrors(null);
    // }
    // }
    // }

  