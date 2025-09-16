import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-layoutmodule',
  templateUrl: './layoutmodule.component.html',
  styleUrls: ['./layoutmodule.component.scss']
})
export class LayoutmoduleComponent implements OnInit {

  constructor(private router: Router) {
   }

  navigate() {
    this.router.navigate(['/dashboard']);
    // this.router.navigate(['/calendar']);
  }

  ngOnInit(): void{

  }

}
