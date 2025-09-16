import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ForgetpasswordmoduleComponent } from './forgetpasswordmodule.component';

describe('ForgetpasswordmoduleComponent', () => {
  let component: ForgetpasswordmoduleComponent;
  let fixture: ComponentFixture<ForgetpasswordmoduleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ForgetpasswordmoduleComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ForgetpasswordmoduleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
