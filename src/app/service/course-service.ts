import { effect, inject, Injectable, signal } from '@angular/core';
import { ApiService } from './api-service';
import { Course } from '../models/Course';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from './auth-service';
import { Quiz } from '../models/Quiz';
import { AskDoubtRequest, AskDoubtResponse } from '../models/Chatbot';
import { CodingProblem } from '../models/CodingProblem';
import { InterviewQuestionResponse } from '../models/InterviewQuestion';
import { CompanyCodingQuestionResponse, DaywiseCodingQuestionResponse } from '../models/CompanyCodingQuestion';

@Injectable({
  providedIn: 'root',
})
export class CourseService {
 public router=inject(Router)
 public Courses=inject(ApiService);
 CoursesData=signal<Course[]>([]);
 ContentData=signal<Course[]>([]);
 QuizData=signal<Quiz[]>([]);
 Showscore=signal<boolean>(false);
 Question=signal<string>('');
 ChatAnswer=signal<AskDoubtRequest[]>([]);
 CurrentCourseId = signal<number>(0);
Currenttitle=signal<string>('');

    public apiservice=inject(ApiService);
  Questions=signal<InterviewQuestionResponse[]>([]);
  CompanyName=signal<string>('');
  numberOfQuestions=signal<number>(0);
  CodingQuestion=signal<CompanyCodingQuestionResponse[]>([]);

SelectedCodingQuestion =
signal<CompanyCodingQuestionResponse | null>(null);
newSelectedCodingQuestion=signal<DaywiseCodingQuestionResponse|null>(null);

 Id=signal<number>(0);
 title=signal<string>('');
 description=signal<string>('');
 price=signal<number>(0);
 category=signal<string>('');
 codingproblem=signal<CodingProblem[]>([]);
  
  count=signal<number>(0);

 user:any;
  
 
 constructor() {
this.GetAllCourses();
const contentdata=localStorage.getItem('cdata');
const quizdata=localStorage.getItem('qdata');
const cproblem=localStorage.getItem('cpproblem');
const cid=localStorage.getItem('ciid');
if(contentdata){
  this.ContentData.set(JSON.parse(contentdata));
}
if(quizdata){
  this.QuizData.set(JSON.parse(quizdata));
}
if(cproblem){
  this.codingproblem.set(JSON.parse(cproblem));
}
if(cid){
  this.CurrentCourseId.set(JSON.parse(cid));
}
effect(()=>{
  localStorage.setItem('cdata',JSON.stringify(this.ContentData()));
  localStorage.setItem('qdata',JSON.stringify(this.QuizData()));
  localStorage.setItem('cproblem',JSON.stringify(this.codingproblem()));
  localStorage.setItem('ciid',JSON.stringify(this.CurrentCourseId()));
})
 }
 GetAllCourses(){
  this.Courses.GetCourse().subscribe((data)=>{
    this.CoursesData.set(data);
  })
  this.Id.set(0);
 }
  GetCourseById(id:number){
   this.Courses.GetCourseById(id).subscribe((data)=>{
    this.CoursesData.set([data]);
   })
  }

 DeleteCourseById(id: number) {
  this.Courses.DeleteCourse(id).subscribe(() => {
  this.CoursesData.set(this.CoursesData().filter(course => course.courseId !== id));
  });
  console.log(id);
  alert("Course Deleted Successfully");
}

ViewContents(id:number){
  const content=this.CoursesData()[id];
  console.log("ID",id);
  console.log("Data check",this.CoursesData()[id]);
  this.ContentData.set([content]);
  console.log("Content Data",content);
  console.log("Content Signal",this.ContentData());
 this.router.navigate(['/Notes']);
}


ViewQuiz(id:number){
    console.log("Quiz ID",id);
  this.Courses.GenerateQuiz(id).subscribe((res)=>{
    this.QuizData.set(res);

    console.log("RES",res);
  })
  this.router.navigate(['/Quiz']);
}

selectedAnswers: { [key: number]: string } = {};

CalculateScore(qindex:number,option:string,canswer:string){
  console.log("Selected Option",option);
  console.log("Correct Answer",canswer);
   console.log("Qindex",qindex);
  if(this.selectedAnswers[qindex]) return;

  this.selectedAnswers[qindex]=option

if(option===canswer){
  this.count.update(c=>c+1);
  
}
console.log("count",this.count());
}

ShowCount(){
  this.Showscore.set(true);
}



GoToChat(id:number){
  console.log("Go To Chat ID",id);
  this.CurrentCourseId.set(id);
this.router.navigate(['/Chat']);
}
 
ViewCodingProblem(id:number){
this.Courses.GenerateCodingProblem(id).subscribe((data)=>{
  this.CurrentCourseId.set(id);
  this.codingproblem.set([data]);
  
  this.router.navigate(['/Coding'])
})
}

ViewCoursePlan(id:number){
 this.CurrentCourseId.set(id);

 this.router.navigate(['/Plan'])
}
 
 ShowInterviewQuestions(id:number){
const course= this.CoursesData().find(c=>c.courseId===id);
if(course){
  this.Currenttitle.set(course.title);
  this.router.navigate(['/Question']);
}
 } 
  ShowQuestions(companyName:string,topic:string,numberOfQuestions:number){
  this.apiservice.CompanyInterviewQuestions(companyName,topic,numberOfQuestions).subscribe((data)=>{
    this.Questions.set(data);
    console.log("interview question and answer",data);
  })
  }

   ShowCodingInterviewQuestions(id:number){
const course= this.CoursesData().find(c=>c.courseId===id);
if(course){
  this.Currenttitle.set(course.title);
  this.router.navigate(['/CodingQuestion']);
}
 }


 ShowCodingQuestions(companyName:string,topic:string,numberOfQuestions:number){
  this.apiservice.CompanyCodingInterviewQuestions(companyName,topic,numberOfQuestions).subscribe((data)=>{
    this.CodingQuestion.set(data);
    console.log("coding interview question and answer",data);
  })
  }

 OpenCompanyCodingQuestion(question:CompanyCodingQuestionResponse){
  this.SelectedCodingQuestion.set(question)
  console.log("New Coding problem",question);
  this.router.navigate(['/Compiler'])
 }

  DayWiseCoding(dayNumber:number,dayTitle:string){
this.apiservice.DaywiseCodingInterviewQuestion(dayNumber,dayTitle).subscribe((data)=>{
  this.newSelectedCodingQuestion.set(data);
  console.log("Daywise Coding problem",data);
  
})
  this.router.navigate(['/NewCompiler']);
 }
}

