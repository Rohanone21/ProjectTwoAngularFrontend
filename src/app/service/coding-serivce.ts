import { effect, inject, Injectable, signal } from '@angular/core';
import { CodeResponse } from '../models/SubmitCode';
import { ApiService } from './api-service';

@Injectable({
  providedIn: 'root',
})
export class CodingSerivce {


constructor(){
const codedata=localStorage.getItem('code');
const languagedata=localStorage.getItem('language');
if(codedata){
this.Code.set(codedata);
}
if(languagedata){
this.Language.set(languagedata);
}
effect(()=>{
  localStorage.setItem('code',this.Code());
  localStorage.setItem('language',this.Language());
})
}
Code =signal<string>('');
Language=signal<string>('');
 public Courses=inject(ApiService);
CodeAnswer=signal<CodeResponse[]>([]);

ShowCodeAnswer(id:number,code:string,language:string){
  this.Courses.SubmitCode(id,code,language).subscribe((data)=>{
    this.CodeAnswer.set([data]);
    console.log("Marks",data.marks);
    console.log("Output",data.output);
    console.log("IsCorrect",data.isCorrect);
    console.log("Feedback",data.feedback);
    console.log("ExpectedOutput",data.expectedOutput);
     console.log("Errors",data.errors);
  })
}

Reset(){
  this.Code.set('');
  console.log("Code Reset");
}




}
