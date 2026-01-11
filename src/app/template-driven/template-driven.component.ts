import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-template-driven',
  templateUrl: './template-driven.component.html',
  styleUrls: ['./template-driven.component.scss']
})
export class TemplateDrivenComponent implements OnInit {

@ViewChild('signUpForm') signUpForm !: NgForm

  constructor() { }

  ngOnInit(): void {
  }
  
  userDetails ={
    userName : 'iAmJhonnDoe',
    email : 'jhonnDoe1234@gmail.com',
    secretQuestion : 'favBook',
    answer : 'Wings Of Fire',
    isSubsscribed : true,
    mocContact  : 'phone'
}

 onsubmit(){
  if (this.signUpForm.valid){
    this.signUpForm.reset()
  }
 }
 patchdata(){
  this.signUpForm.form.patchValue(this.userDetails)
 }

}
