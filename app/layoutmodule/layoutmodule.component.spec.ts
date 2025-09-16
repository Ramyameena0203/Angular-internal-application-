import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LayoutmoduleComponent } from './layoutmodule.component';

describe('LayoutmoduleComponent', () => {
  let component: LayoutmoduleComponent;
  let fixture: ComponentFixture<LayoutmoduleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LayoutmoduleComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LayoutmoduleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
