import { effect, inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from './api-service';
import { AskDoubtRequest, AskDoubtResponse } from '../models/Chatbot';
import { CourseService } from './course-service';

@Injectable({
  providedIn: 'root',
})
export class ChatService {
   public router=inject(Router)
 public Courses=inject(ApiService);
 public CourseServices=inject(CourseService)

 

 Questions=signal<string>('');
 ChatAnswer=signal<AskDoubtResponse[]>([]);

  AddChat(id:number,question:string){
  console.log("Add Chat ID",id);
this.Courses.AskDoubt(id,question).subscribe((data)=>{
  this.ChatAnswer.set([...this.ChatAnswer(),data]);
  console.log("Chat Data",data);
  console.log("Chat Answer signal",this.ChatAnswer());
  console.log("Chat Question",data.question)
   console.log("Chat Question",data.answer)

})
}
}
