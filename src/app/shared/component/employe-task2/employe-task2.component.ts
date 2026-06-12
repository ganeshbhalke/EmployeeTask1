import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-employe-task2',
  templateUrl: './employe-task2.component.html',
  styleUrls: ['./employe-task2.component.scss']
})
export class EmployeTask2Component implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  EmpForm!:NgForm

  formDatevalue:string=''
  toDateValue:string=''

  onSubEmp(gana:NgForm){
    if(gana.valid && this.toDateValue >= this.formDatevalue){
    console.log(gana.value);

    alert('Employe Form Submited  Successfully!!')

    // gana.reset()
    
    }
    
    this.formDatevalue=''
    this.toDateValue=''
    
  }

}
