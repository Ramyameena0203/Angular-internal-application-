import { Component, TemplateRef, ViewChild, } from '@angular/core';
import { ChangeDetectorRef } from '@angular/core';
import { ChangeDetectionStrategy, OnInit, ViewEncapsulation, } from '@angular/core';
import {
  CalendarEvent, CalendarEventTitleFormatter, CalendarEventAction,
  CalendarEventTimesChangedEvent, CalendarView
} from 'angular-calendar';
import { WeekViewHourSegment } from 'calendar-utils';
import {
  addDays, addMinutes, endOfWeek, startOfDay,
  endOfDay,
  subDays,
  endOfMonth,
  isSameDay,
  isSameMonth,
  addHours
} from 'date-fns';
import { fromEvent, Subject } from 'rxjs';
import { finalize, takeUntil } from 'rxjs/operators';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { title } from 'process';
import { CalendarInterface } from 'src/app/calendarinterface';

// import { CommonModule } from '@angular/common';

function floorToNearest(amount: number, precision: number) {
  return Math.floor(amount / precision) * precision;
}


function ceilToNearest(amount: number, precision: number) {
  return Math.ceil(amount / precision) * precision;
}

const colors: any = {
  red: {
    primary: '#ad2121',
    secondary: '#FAE3E3'
  },
  blue: {
    primary: '#1e90ff',
    secondary: '#D1E8FF'
  },
  yellow: {
    primary: '#e3bc08',
    secondary: '#FDF1BA'
  }
};

@Component({
  selector: 'app-calendar',
  templateUrl: './calendar.component.html',
  styleUrls: ['./calendar.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: CalendarEventTitleFormatter,
    },
  ],
  encapsulation: ViewEncapsulation.None,
})
export class CalendarComponent {
  //  public view: string[] | undefined;
  //  public viewDate: Date | undefined;
  public local: string = 'en';
  //  public CalendarEventAction: string[] | undefined; 
  @ViewChild('modalContent') modalContent!: TemplateRef<any>;
  // modalContent: TemplateRef<any>;

  view: CalendarView = CalendarView.Month;
  //  wview: CalendarView = CalendarView.Week;
  //  dview: CalendarView = CalendarView.Day;
  CalendarView = CalendarView;

  viewDate: Date = new Date();

  events: CalendarEvent[] = [
    {
      start: new Date(),
      title: 'Event 1',
    },
    {
      start: new Date(),
      title: 'Event 2',
    }
  ];

  //  view: CalendarView = CalendarView.Month;

  // actions: CalendarEventAction[] = [
  //   {
  //     label: '<i class="fa fa-fw fa-pencil"></i>',
  //     onClick: ({ event }: { event: CalendarEvent }): void => {
  //       this.handleEvent('Edited', event);
  //     }
  //   },
  //   {
  //     label: '<i class="fa fa-fw fa-times"></i>',
  //     onClick: ({ event }: { event: CalendarEvent }): void => {
  //       this.events = this.events.filter(iEvent => iEvent !== event);
  //       this.handleEvent('Deleted', event);
  //     }
  //   }
  // ];

  // refresh: Subject<any> = new Subject();


  //  viewDate = new Date();
  //  weekStartsOn: 0 = 0;
  //  dragToCreateActive = false;
  //  events: CalendarEvent[] = [];
  //  days: any[] = [];
  //  slots: any[] = [];

  actions: CalendarEventAction[] = [
    {
      label: '<i class="fa fa-fw fa-pencil"></i>',
      onClick: ({ event }: { event: CalendarEvent }): void => {
        this.handleEvent('Edited', event);
      }
    },
    {
      label: '<i class="fa fa-fw fa-times"></i>',
      onClick: ({ event }: { event: CalendarEvent }): void => {
        this.notes = this.notes.filter((iEvent:any) => iEvent !== event);
        this.handleEvent('Deleted', event);
      }
    }
  ];
  handleEvent(action: string, event: CalendarEvent): void {
    // this.modalData = { event, action };
    this.modal.open(this.modalContent, { size: 'lg' });
  }

 refresh: Subject<any> = new Subject();

  // events: CalendarEvent[] = [
  notes:CalendarInterface[]=[
    // {
    //   start: subDays(startOfDay(new Date()), 1),
    //   end: addDays(new Date(), 1),
    //   title: 'A 3 day event',
    //   color: colors.red,
    //   actions: this.actions,
    //   allDay: true,
    //   resizable: {
    //     beforeStart: true,
    //     afterEnd: true
    //   },
    //   draggable: true
    // },
    {
      start: new Date("2023-01-12"),
      title: ['My First Event in angular'],
      // color: colors.green,
      // color: colors.yellow,
      // actions: this.actions
    },
    


    // {
    //   start:this.stickynotes
    // },
    // {
    //   start: selectedNotes(new Date()),
    //   title:'Notes',
    //   color: colors.green,
    //   // actions: this.actions
    // },
    // {
    //   start: subDays(endOfMonth(new Date()), 3),
    //   end: addDays(endOfMonth(new Date()), 3),
    //   title: 'A long event that spans 2 months',
    //   color: colors.blue,
    //   allDay: true
    // },
    // check
    // {
    //   start: addHours(startOfDay(new Date()), 2),
    //   end: new Date(),
    //   title: 'A draggable and resizable event',
    //   color: colors.yellow,
    //   actions: this.actions,
    //   resizable: {
    //     beforeStart: true,
    //     afterEnd: true
    //   },
    //   draggable: true
    // }
  ];


  //  refresh: Subject<any> = new Subject();

  // event: CalendarEvent[] = [
  //   {
  //     start: subDays(startOfDay(new Date()), 1),
  //     end: addDays(new Date(), 1),
  //     title: 'A 3 day event',
  //     color: colors.red,
  //     actions: this.actions,
  //     allDay: true,
  //     resizable: {
  //       beforeStart: true,
  //       afterEnd: true
  //     },
  //     draggable: true
  //   },
  //   {
  //     start: startOfDay(new Date()),
  //     title: 'An event with no end date',
  //     color: colors.yellow,
  //     actions: this.actions
  //   },
  //   {
  //     start: subDays(endOfMonth(new Date()), 3),
  //     end: addDays(endOfMonth(new Date()), 3),
  //     title: 'A long event that spans 2 months',
  //     color: colors.blue,
  //     allDay: true
  //   },
  //   {
  //     start: addHours(startOfDay(new Date()), 2),
  //     end: new Date(),
  //     title: 'A draggable and resizable event',
  //     color: colors.yellow,
  //     actions: this.actions,
  //     resizable: {
  //       beforeStart: true,
  //       afterEnd: true
  //     },
  //     draggable: true
  //   }
  // ];

  activeDayIsOpen: boolean = true;


  constructor(private cdr: ChangeDetectorRef, private modal: NgbModal) { }

  // dayClicked({ date, notes }: { date: Date; notes: CalendarInterface[] }): void {
  //   if (isSameMonth(date, this.viewDate)) {
  //     this.viewDate = date;
  //     if (
  //       (isSameDay(this.viewDate, date) && this.activeDayIsOpen === true) ||
  //       notes.length === 0
  //     ) {
  //       this.activeDayIsOpen = false;
  //     } else {
  //       this.activeDayIsOpen = true;
  //     }
  //   }
  // }
  eventTimesChanged({
    event,
    newStart,
    newEnd
  }: CalendarEventTimesChangedEvent): void {
    event.start = newStart;
    event.end = newEnd;
    // this.handleEvent('Dropped or resized', event);
    this.refresh.next(true);
  }

  // handleEvent(action: string, event: CalendarEvent): void {
  //   // this.modalData = { event, action };
  //   this.modal.open(this.modalContent, { size: 'lg' });
  // }

  addEvent(): void {
    this.notes.push({
      title: ['New event'],
      start: startOfDay(new Date()),
      // end: endOfDay(new Date()),
      // color: colors.red,
      // draggable: true,
      // resizable: {
      //   beforeStart: true,
      //   afterEnd: true
      // }
    });
    this.refresh.next(true);
  }



  //  ngOnInit(): void {
  //    this.initDays();
  //  }

  //  initDays() {
  //   this.days = [
  //     'Sunday',
  //     'Monday',
  //     'Tuesday',
  //     'Wednesday',
  //     'Thursday',
  //     'Friday',
  //     'Saturday',
  //   ];
  //   for (let i = 0; i < this.days.length; i++) {
  //     let a = { day: this.days[i], time: [] };
  //     this.slots.push(a);
  //   }
  // }

  // startDragToCreate(
  //   segment: WeekViewHourSegment,
  //   mouseDownEvent: MouseEvent,
  //   segmentElement: HTMLElement
  // )
  // {
  //   const dragToSelectEvent: CalendarEvent = {
  //     id: this.events.length,
  //     title: 'New slot',
  //     start: segment.date,
  //     meta: {
  //       tmpEvent: true,
  //     },
  //     actions: [
  //       {
  //         label: '',
  //         onClick: ({ event }: { event: CalendarEvent }): void => {
  //           this.events = this.events.filter((iEvent) => iEvent !== event);
  //           this.removeSlot(event.id);
  //         },
  //       },
  //     ],
  //   };
  //   this.events = [...this.events, dragToSelectEvent];

  //     const segmentPosition = segmentElement.getBoundingClientRect();
  //     this.dragToCreateActive = true;
  //     const endOfView = endOfWeek(this.viewDate, {
  //       weekStartsOn: this.weekStartsOn,
  //     });
  //     fromEvent(document, 'mousemove')
  //       .pipe(
  //         finalize(() => {
  //           delete dragToSelectEvent.meta.tmpEvent;
  //           this.dragToCreateActive = false;
  //           this.refresh();
  //         }),
  //         takeUntil(fromEvent(document, 'mouseup'))
  //       )
  // .subscribe((mouseMoveEvent: MouseEvent) => {
  //   const minutesDiff = ceilToNearest(
  //     mouseMoveEvent.clientY - segmentPosition.top,
  //     30
  //   );

  //   const daysDiff =
  //     floorToNearest(
  //       mouseMoveEvent.clientX - segmentPosition.left,
  //       segmentPosition.width
  //     ) / segmentPosition.width;

  //   const newEnd = addDays(addMinutes(segment.date, minutesDiff), daysDiff);
  //   if (newEnd > segment.date && newEnd < endOfView) {
  //     dragToSelectEvent.end = newEnd;
  //   }
  //   this.refresh();
  // });
  // }

  // private refresh() {
  //   this.events = [...this.events];
  //   this.cdr.detectChanges();
  //   this.getSlots();
  // }

  // convertTime(t:any) {
  //   return new Date(t).toTimeString();
  // }

  // convertDay(d:any) {
  //   return new Date(d).toLocaleString('en-us', {
  //     weekday: 'long',
  //   });
  // }

  // getSlots() {
  //   this.slots.map((day, i) => {
  //     this.slots[i].time = [];
  //     this.events.forEach((e) => {
  //       if (day.day == this.convertDay(e.start)) {
  //         this.slots[i].time.push({
  //           startTime: e.start,
  //           endTime: e.end,
  //           id: e.id,
  //         });
  //       }
  //     });
  //   });
  // }

  // removeSlot(id:any) {
  //   for (let j = 0; j < this.slots.length; j++) {
  //     this.slots[j].time = this.slots[j].time.filter((t:any) => t.id !== id);
  //   }
  // }
  // addEvent(): void {
  //   this.events.push({
  //     title: 'New event',
  //     start: startOfDay(new Date()),
  //     end: endOfDay(new Date()),
  //     color: colors.red,
  //     draggable: true,
  //     resizable: {
  //       beforeStart: true,
  //       afterEnd: true
  //     }
  //   });
  // this.refresh.next();
  // }
//   <ion-item>
//    <ion-label>Select Month and Year</ion-label>
//    <ion-datetime [(ngModel)]="selectedDate" (ionChange)="onChangeDate(selectedDate)" display-format="MMM YYYY" picker-format="MMM YYYY"></ion-datetime>
// </ion-item>

// this.stickynotes=[

// ]

// selectedDate:any; 
// onChangeDate(value:any)
//   {
//     this.selectedDate = value;
//     console.log(this.selectedDate);
//   }


dayClicked({ date, events }: { date: Date; events: CalendarEvent[] }): void {
  if (events.length > 0) {
    this.viewDate = date;
    this.activeDayIsOpen = !this.activeDayIsOpen || date !== this.viewDate;
  } else {
    this.activeDayIsOpen = false;
  }
}

}






function selectedNotes(arg0: Date): Date {
  throw new Error('Function not implemented.');
}


// public fullCalendar: string[]| undefined

//  @Input('name') name: string;

//  viewChange: EventEmitter<string> = new EventEmitter();

