import { Component, Input, OnInit, VERSION } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
// import { Interface } from 'readline';

import { start } from 'repl';
import { CalendarInterface } from 'src/app/calendarinterface';
// import {FormGroup,FormControl,Validators,FormArray} from '@angular/forms';
@Component({
  selector: 'app-dashboardmodule',
  templateUrl: './dashboardmodule.component.html',
  styleUrls: ['./dashboardmodule.component.scss']
})
export class DashboardmoduleComponent implements OnInit {
  editing: boolean = false;
  title: string = "title";
  alert: boolean = false;

  public leavearray: string[] = ['SL', 'CL', 'PL'];
  public stickynotes: string[] | undefined = [];
  // public stickynotes: CalendarInterface[] | undefined;
  // public stickynotes: string = (new Date());
  public selectedNotes: string | undefined = 'check';
  // public lines: string[] | undefined = [];
 
  //  public notedisplay: string[] =[]

  // getName(value:any){
  //    console.log("date")
  //    console.log(value)
  //  let values={
  //       date: this.notes.get('date')?.value,
  //       // password: this.stickynotes.get('notes')?.value
  //      }
  //     console.log(values)

  //     let result=this.notes.find(x => x.date===values.notes);
  //    }
  // alert("Ramya")
  // }

  // public todaydat:string[]=['new Date().toISOString().substring(0,10)'] 
  // public todaydat:Date=new Date()
  // startDate = new Date().toISOString().substring(0, 10);
  public startDate=new Date();
  
  // public startDate = (new Date().toISOString().substring(0, 10));
  public display: string = (new Date().toISOString().substring(0, 10), 'this.notes');
  public click = this.startDate.toISOString().substring(0,10);

  public notes:CalendarInterface[] = [
    {
      start:new Date("2022-12-01"),
      title: [
        'Demo preperation',
        'standup'
      ]
    },
    {
      start: new Date("2022-12-02"),
      title: [
        'Create calender with default date',
        'study angular array push concept',
        'angular find concept'
      ]
    },
    {
      start:new Date("2022-12-03"),
      title: [
        'Giri Demo',
        'standup'
      ]
    },
    {
      start: new Date("2022-12-04"),
      title: [
        'SO',
        'Giri'
      ]
    },
    {
      start: new Date("2022-12-05"),
      title: [
        'Smart Academy',
        'Meeting'
      ]
    },
    {
      start: new Date("2022-12-06"),
      title: [
        'Login',
        'Dashboard'
      ]
    },
    {
      start: new Date("2022-12-07"),
      title: [
        'angular',
        'Js'
      ]
    },
    {
      start: new Date("2022-12-08"),
      title: [
        'HTML',
        'CSS'
      ]
    },
    {
      start:new Date("2022-12-09"),
      title: [
        'Holiday',
        'client call'
      ]
    },
    {
      start: new Date("2022-12-10"),
      title: [
        'Half LEave',
        'standup'
      ]
    },

    {
      start: new Date("2022-12-11"),
      title: [
        'Demo preperation',
        'standup'
      ]
    },

    {
      start: new Date("2022-12-12"),
      title: [
        'Demo preperation',
        'standup'
      ]
    },
    {
      start: new Date("2022-12-13"),
      title: [
        'angular',
        'standup'
      ]
    },
    {
      start: new Date("2022-12-14"),
      title: [
        'Demo preperation',
        'standup'
      ]
    },
    {
      start:new Date("2022-12-15"),
      title: [
        'Demo preperation',
        'standup'
      ]
    },
    {
      start: new Date("2022-12-16"),
      title: [
        'Demo preperation',
        'standup'
      ]
    },
    {
      start:new Date("2022-12-17"),
      title: [
        'Demo preperation',
        'standup'
      ]
    },
    {
      start: new Date("2022-12-18"),
      title: [
        'Demo preperation',
        'standup'
      ]
    },
    {
      start:new Date("2022-12-19"),
      title: [
        'edit option',
        'meeting'
      ]
    },
    {
      start:new Date("2022-12-20"),
      title: [
        'Java',
        'JavaScript'
      ]
    },
    {
      start: new Date("2022-12-21"),
      title: [
        'TypeScript',
        'css'
      ]
    },
    {
      start:new Date("2022-12-22"),
      title: [
        'dashboard',
        'standup'
      ]
    },
    {
      start:new Date("2022-12-23"),
      title: [
        'Demo',
        'Giri close'
      ]
    },
    {
      start:new Date("2022-12-24"),
      title: [
        'Saturday Leave',
      ]
    },
    {
      start: new Date("2022-12-25"),
      title: [
        'Sunday Leave',
      ]
    },
    {
      start: new Date("2022-12-26"),
      title: [
        'Pen Function Click',
        'Login alert structure change'
      ]
    },
    {
      start:new Date("2022-12-27"),
      title: [
        'Pen function to save',
        'Design & Align Stickynotes',
        'Start Calendar'
      ]
    },
    {
      start:new Date("2022-12-28"),
      title: [
        'Start Calendar',
        'Change Alingment',
        'Login alert change'
      ]
    },
    {
      start: new Date("2022-12-29"),
      title: [
        'Pen function save',
        'Complete Dashboard page',
        'Project Meeting'
      ]
    },
    {
      start:new Date("2022-12-30"),
      title: [
        'Demo preperation',
        'standup'
      ]
    },
    {
      start: new Date("2022-12-31"),
      title: [
        'Saturday Leave',
        'Pending works complete'
      ]
    },
    {
      start:new Date("2023-01-01"),
      title: [
        'New year leave'
      ]
    },
    {
      start: new Date("2023-01-02"),
      title: [
        'complete Forget Password',
        'Sign up Page',
        'textbox contains max 6 records'
      ]
    },
    {
      start:new Date("2023-01-03"),
      title: [
        'complete Login form',
        'Forget password',
        'signup page'
      ]
    },
    {
      start: new Date("2023-01-04"),
      title: [
        'completed Forget password',
        'signup page',
        'Internal meeting'
      ]
    },
    {
      start: new Date("2023-01-05"),
      title: [
        'completed signup page',
        'added Some functionslity signup',
        'alert function added'

      ]
    },
    {
      start: new Date("2023-01-06"),
      title: [
        'Calender Function',
        'Text box Align',
        'Internal meeting'
      ]
    },
    {
      start: new Date("2023-01-07"),
      title: [
        'Saturday Leave',  
      ]
    },
    {
      start: new Date("2023-01-08"),
      title: [
        
      ]
    },
    {
      start: new Date("2023-01-09"),
      title: [
        'Avoid Shift in Signup page',
        'Changes in login page shift',
      ]
    },
    {
      start: new Date("2023-01-10"),
      title: [
        'Calender Function',
        'Remove background color',
        'Design Stickynotes'
      ]
    },
    {
      start: new Date("2023-01-11"),
      title: [
        'Calender Function',
        'Angular version Upgrade',
      ]
    },
    {
      start:new Date("2023-01-12"),
      title: [
        'Calender Function',
      ]
    },
    {
      start:new Date("2023-01-13"),
      title: [
        'Displayed Calender Function',
        'Office Pongal Celebration'
      ]
    },
    {
      start:new Date("2023-01-14"),
      title: [
        'Saturday',
      ]
    },
    {
      start:new Date("2023-01-15"),
      title: [
        'Pongal Holiday',
      ]
    },
    {
      start:new Date("2023-01-16"),
      title: [
        'Cow Pongal Holiday',
      ]
    },
    {
      start:new Date("2023-01-17"),
      title: [
        'Pongal Holiday',
      ]
    },
    {
      start:new Date("2023-01-18"),
      title: [
        'Data Binding in calendar',
        'Stickynotes calendar & date split'
      ]
    },
    {
      start:new Date("2023-01-19"),
      title: [
        'Data Binding in calendar',
        'So'
      ]
    },
    {
      start:new Date("2023-01-20"),
      title: [
        'pending task',
        'So',
        'zoho Sprint meeting'
      ]
    },

    {
      start:new Date("2024-07-03"),
      title: [
        'pending task',
        'So',
        'zoho Sprint meeting'
      ]
    },

    
  ]
  // getName(value:any){
  //   console.log("date")
  //   console.log(value)
  //   let values={
  //           date: this.notes.get("date")?.value,
  //           // password: this.stickynotes.get('notes')?.value
  //          }
  //         console.log(values)

  //         let result=this.notes.find(x => x.date===values.notes);
  //        }


  //   // alert("Ramya")
  // }

  // console.log(notes.date);
  //  textarea = document.getElementById("your-textarea");


  constructor(private router: Router, private fb: FormBuilder) {
    console.log("dashboard");
    console.log(this.startDate);
    // console.log(this.stickynotes);
    // console.log(this.startDate);
    

    //(this code is to display today date with todays notes if it writtens)
    // console comment(startdate html type as text now 432 to works fine)
    let res = this.notes.find(x=> x.start.toISOString().substring(0,10) === this.startDate.toISOString().substring(0,10));
    this.selectedNotes = res?.title.join('\n');
    this.stickynotes = res?.title;
      console.log(this.selectedNotes);

  }

  ngOnInit(): void {
    // this.todaydat = new FormGroup({    
    //   'presentDate': new FormControl((new Date()).toISOString().substring(0,10))
    //  });

  }
  getName(value: any) {
    // console.log("date")
    // console.log(value.target.value)

    // console comment
    let result = this.notes.find(x => x.start.toISOString().substring(0,10) === value.target.value);
    this.stickynotes = result?.title;
    this.click = value.target.value;
    console.log(value.target.value)
    console.log(this.stickynotes);
  }

  edit() {
    //this comment for toggling when it is true it becomes false & when it is false it becomes true
    this.editing = !this.editing;

    //  let res = this.notes.find(x => x.date === this.startDate);
    this.selectedNotes = this.stickynotes?.join('\n');
   
  }
  getclick(value: any): void {
    // const selectedNotes="";
    //saran code
    //console comment
    const res = this.selectedNotes?.split("\n");
      // console
    const index = this.notes.findIndex(note =>note.start.toISOString().substring(0,10) === this.click);
    if (index !== -1) {
      this.notes[index].title = res ? res : [];
      this.stickynotes = this.notes[index].title;
      this.alert=false;
      console.log(this.stickynotes);
      // this.click=value.target.value;
    }

    // const res = this.selectedNotes?.split("\n");
    // let re=this.notes.findIndex(x => x.date === this.startDate);
    // if(re!==-1){
    //   this.notes[re].notes=res? res: [];
    //   this.stickynotes=this.notes[re].notes;

    // }


    // let res = this.notes.find(x => x.date === this.startDate);
    // this.selectedNotes = res?.notes
    // let notes="";
    // var selectedNotes;
    // const string="";
    // const arr=string.split("")
    // document.write(arr.split("&"));
    // document.write();
    //  console.log(arr);

    // res?.notes=this.selectedNotes;
    //  console comment
    // console.log(res);
    console.log(this.selectedNotes);
    
    // console.log("click works");
  }
  // textarea(): void{
  //   var lines=6;
  //   var newLines='\n';
  //   // var linesUsed=('#linesUsed');
  //   // // public newLines=this.split("\n").length;
  //   // linesUsed.text(newLines);
  //   };
  onKeydownEvent($event: KeyboardEvent) {
    // const text = document.querySelector('#limit');
    const CHAR_LIMIT_PER_LINE = 20;
    // const LINES_LIMIT = 4;
  //  const CHAR_LIMIT_PER_LINE=93;
    const LINES_LIMIT=6;
    let lines = this.selectedNotes?.split('\n');
    // for(let i=0; lines && lines.length >= LINES_LIMIT; i++){
    for(let i=0; lines && i < lines.length; i++){
      console.log(lines[i].length);
      if(lines[i].length < CHAR_LIMIT_PER_LINE) 
      continue;
      // {
      lines[i] = lines[i].substring(0, CHAR_LIMIT_PER_LINE);
      lines[i + 1] = `${lines[i].substring(CHAR_LIMIT_PER_LINE + 1)}${lines[i + 1] || ''}`;
      this.selectedNotes = lines.join('\n')
      // this.alert = true
          //  return false;
      // }
    }

    if (lines && lines.length >= 7 && CHAR_LIMIT_PER_LINE) {
      this.alert = true
      lines = lines.splice(0, 6);
      this.selectedNotes = lines.join('\n')
      // return false;

    }
    else {
      console.log(false);
      // return true;
    }
  //   text?.addEventListener('keyup',event => {
  //   const lines = this.selectedNotes?.split('\n');
  //   for(let i=0; lines && lines.length>= LINES_LIMIT; i++){
  //     if(lines[i].length < CHAR_LIMIT_PER_LINE) continue;{
  //     lines[i] = lines[i].substring(0, CHAR_LIMIT_PER_LINE);
  //         lines[i + 1] = `${lines[i].substring(CHAR_LIMIT_PER_LINE + 1)}${lines[i + 1] || ''}`;
  //         this.alert = true
  //         //  return false;
  //     }
  //   }

  //   // text.value = lines&&lines.slice(0, LINES_LIMIT).join('\n');
  // });
  // const textarea = document.querySelector('textarea')
  // const lineNumbers = document.querySelector('.line-numbers')

  // textarea?.addEventListener('keyup', event => {
  //   const lines = this.selectedNotes?.split('\n').length;
  //   lineNumbers.innerHTML = Array(lines)
  //     .fill('<span></span>')
  //     .join('')
  // })

  // this. textarea.addEventListener('keydown', event => {
  //   if (event.key === 'Tab') {
  //     const start = textarea.selectionStart
  //     const end = textarea.selectionEnd

  //     textarea.value = textarea.value.substring(0, start) + '\t' + textarea.value.substring(end)

  //     event.preventDefault()

    //old commands below
  //   if ($event.key === 'Enter') {
  //     const lines = this.selectedNotes?.split('\n');
  //     if (lines && lines.length >= 6 && CHAR_LIMIT_PER_LINE) {
  //       this.alert = true
  //       return false;

  //     }
  //     else {
  //       console.log(false);
  //       return true;
  //     }
  //     console.log(lines); // Enter
  //   }
    
  //   else {
  //     return true;
  //   }


  //   // if ($event.key === 'Enter' && 'shiftKey') {        
  //   // }
  // }
// this.stickynotes=[
//   {
//     start:new Date("2023-01-12"),
//     title:"calendar function",
//   }
// ]

}


//  {
//     this.editing=false
// }
  // alert("Ramya")
  //calendar icon click funtion 
//   format(date: Date, displayFormat: Object): string {
//     if (displayFormat === 'input') {
//         const day = date.getDate();
//         const month = date.getMonth() + 1;
//         const year = date.getFullYear();
//         return `${day}/${month}/${year}`;
//     } else {
//         return date.toDateString();
//     }
// }


  // getName(event:any){
  //     console.log(event)
  //   let values={
  //     date: this.notes.get('date')?.value,
  //     // password: this.stickynotes.get('notes')?.value
  //    }
  //   console.log(values)

  //   let result=this.notes.find(x => x.date===values.notes);
  //  }
}
