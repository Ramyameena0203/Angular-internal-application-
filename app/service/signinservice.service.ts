import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SigninserviceService {
  public signin:any = [
    {
      email: "ramyacse2021@gmail.com",
      password: "Ramya meena"
    }
  ];
  constructor() { }
}
