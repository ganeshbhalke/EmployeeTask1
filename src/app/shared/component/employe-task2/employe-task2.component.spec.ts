import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeTask2Component } from './employe-task2.component';

describe('EmployeTask2Component', () => {
  let component: EmployeTask2Component;
  let fixture: ComponentFixture<EmployeTask2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EmployeTask2Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeTask2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
