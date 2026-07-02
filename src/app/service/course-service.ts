import { effect, inject, Injectable, Signal, signal } from '@angular/core';
import { ApiService } from './api-service';
import { Course } from '../models/Course';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from './auth-service';
import { Quiz } from '../models/Quiz';
import { AskDoubtRequest, AskDoubtResponse } from '../models/Chatbot';
import { CodingProblem } from '../models/CodingProblem';
import { InterviewQuestionResponse } from '../models/InterviewQuestion';
import { CompanyCodingQuestionResponse, DaywiseCodingQuestionResponse } from '../models/CompanyCodingQuestion';
import { AssesmentResponse, AssessmentResultResponse, EvaluateResponse, FinalResultResponse, InterviewQuestionRequest, InterviewQuestionResponses, NotesSumarizeResponse, RevisionResponse, SubmitAssessmentResponse } from '../models/Assesment';
import { single } from 'rxjs';
import { CourseComponent } from '../component/course-component/course-component';

@Injectable({
  providedIn: 'root',
})
export class CourseService {
 public router=inject(Router)
//  public coursecomp=inject(CourseComponent);
public authservice=inject(AuthService);
 public Courses=inject(ApiService);
 public isLoading = signal<boolean>(false);
  InterviewLoading = signal<boolean>(false);
 CoursesData=signal<Course[]>([]);
 ContentData=signal<Course[]>([]);
 QuizData=signal<Quiz[]>([]);
 Showscore=signal<boolean>(false);
 Question=signal<string>('');
 ChatAnswer=signal<AskDoubtRequest[]>([]);
 CurrentCourseId = signal<number>(0);
Currenttitle=signal<string>('');
CurrentnEmail=signal<string>('');

    public apiservice=inject(ApiService);
  Questions=signal<InterviewQuestionResponse[]>([]);
  CompanyName=signal<string>('');
  numberOfQuestions=signal<number>(0);
  CodingQuestion=signal<CompanyCodingQuestionResponse[]>([]);

  PageLoading=signal<boolean>(false);
SelectedCodingQuestion =
signal<CompanyCodingQuestionResponse | null>(null);
newSelectedCodingQuestion=signal<DaywiseCodingQuestionResponse|null>(null);
TutorId=signal<string>('3fa85f64-5717-4562-b3fc-2c963f66afa6');

AssesmentResult=signal<AssesmentResponse|null>(null);
SubmitAssementResult=signal<SubmitAssessmentResponse|null>(null);
mcqcount=signal<number>(0);
codingcount=signal<number>(0);
 Id=signal<number>(0);
 title=signal<string>('');
 description=signal<string>('');
 price=signal<number>(0);
 category=signal<string>('');
 codingproblem=signal<CodingProblem[]>([]);
  
  count=signal<number>(0);
  ShowResult=signal<boolean>(false);
 user:any;
 AssessmentResultStore=signal<AssessmentResultResponse[]>([]);



 Role=signal<string>('');
 Company=signal<string>('');
 NumberOfQuestions=signal<number>(0);

 Questions2=signal<string>('');
 Answer2=signal<string>('');


 InterviewData=signal<InterviewQuestionResponses[]>([]);
  EvaluateData=signal<EvaluateResponse[]>([]);
  FinalAnswerData=signal<FinalResultResponse|null>(null);


EvaluatedQuestions = signal<string[]>([]);


 
 constructor() {
this.GetAllCourses();
const contentdata=localStorage.getItem('cdata');
const interviewsdata=localStorage.getItem('idata');
const roltedata=localStorage.getItem('roles');
const currenttitle=localStorage.getItem('title');
const quizdata=localStorage.getItem('qdata');
const cproblem=localStorage.getItem('cpproblem');
const cid=localStorage.getItem('ciid');
const assesmentData=localStorage.getItem('assesmentdata');
const currentemail=localStorage.getItem('email');

if(interviewsdata){
this.InterviewData.set(JSON.parse(interviewsdata));
}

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
if(assesmentData){
this.AssesmentResult.set(JSON.parse(assesmentData));
}
if(currenttitle){
this.Currenttitle.set(JSON.parse(currenttitle));
}
if(roltedata){
  this.Role.set(JSON.parse(roltedata));
}
if(currentemail){
  this.CurrentnEmail.set(JSON.parse(currentemail));
}
effect(()=>{
  localStorage.setItem('cdata',JSON.stringify(this.ContentData()));
  localStorage.setItem('qdata',JSON.stringify(this.QuizData()));
  localStorage.setItem('cproblem',JSON.stringify(this.codingproblem()));
  localStorage.setItem('ciid',JSON.stringify(this.CurrentCourseId()));
  localStorage.setItem('assesmentdata',JSON.stringify(this.AssesmentResult()));
  localStorage.setItem('title',JSON.stringify(this.Currenttitle()));
  localStorage.setItem('idata',JSON.stringify(this.InterviewData()));
  localStorage.setItem('roles',JSON.stringify(this.Role()));
  localStorage.setItem('email',JSON.stringify(this.CurrentnEmail()));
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


NewViewContents(id:number){
  const content=this.CoursesData()[id];
  console.log("ID",id);
  console.log("Data check",this.CoursesData()[id]);
  this.ContentData.set([content]);
  console.log("Content Data",content);
  console.log("Content Signal",this.ContentData());
 this.router.navigate(['/TutorNotes']);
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

GoToAssessment(id:number){
  var course=this.CoursesData().find(c=>c.courseId===id);
  if(course){
    this.Currenttitle.set(course.title);
  }
  console.log("Title",this.Currenttitle());
  this.router.navigate(['/Assesment']);
}


NewGoToAssessment(id:number){
  var course=this.CoursesData().find(c=>c.courseId===id);
  if(course){
    this.Currenttitle.set(course.title);
  }
  console.log("Title",this.Currenttitle());
  this.router.navigate(['/TutorAssessment']);
  
}

ShowAssessment(topic:string,mcqCount:number,codingCount:number){
this.apiservice.GenerateAssessment(topic,mcqCount,codingCount).subscribe((data)=>{
  this.AssesmentResult.set(data);
  console.log("Assessment Result",data);
    alert("Assessment Generated Successfully");
})
}


AssesmentCodingQuestion(question:CompanyCodingQuestionResponse){
  this.SelectedCodingQuestion.set(question)
  console.log("New Coding problem",question);
  this.router.navigate(['/Compiler'])
 }

 SubmitAssessment(assessmentId:number,studentId:string,TutorId:string,title:string,email:string,mcqs:{questionId:number,answer:string,correctAnswer:string}[],coding:{problem:string,code:string,language:string}[]){
  this.apiservice.SubmitAssessment(assessmentId,studentId,TutorId,title,this.CurrentnEmail(),mcqs,coding).subscribe((data)=>{
   this.SubmitAssementResult.set(data);
   console.log("Submit Assesmet Current Email",this.CurrentnEmail());
    console.log("Submit Assessment Result",data);
    console.log("MCQ Score",data.mcqScore);
    console.log("Coding Score",data.codingScore);
    console.log("Total Score",data.totalScore);
    console.log("Analysis",data.analysis);
    console.log("Strengths",data.strengths);
    console.log("Weaknesses",data.weaknesses);
    console.log("Recommendation",data.recommendation);
    console.log("Title",data.title);
   

      alert("Assessment Submitted Successfully");
      this.ShowResult.set(true);
  
  })


 }

 ShowResultComponent(){
this.router.navigate(['/Result']);
 }

 ChatWithTutor(id:number){
  this.CurrentCourseId.set(id);
  this.router.navigate(['/Chats']);
 }

 ShowAssessmentResults(tutorId:string){
this.apiservice.AssessmentResult(tutorId).subscribe((data)=>{
  this.AssessmentResultStore.set(data);
  console.log("Assessment Result Store",data);
  console.log("Tutor ID",tutorId);
  alert("Assessment Results Fetched Successfully");
 

})
 }

 GoToInterViewService(id:number){
 const k=this.CoursesData().find(c=>c.courseId==id);
 if(k){
 this.Currenttitle.set(k.title);
 }
 console.log("ID",id);
  this.router.navigate(['Interview']);
 }


ShowInterViewQuestion(topic:string,role:string,company:string,numberOfQuestions:number){
  this.apiservice.InterviewQuestion(topic,role,company,numberOfQuestions).subscribe((data)=>{
    this.InterviewData.set(data);
    console.log("data",data);
   
  })

}

GotoEvaluate(){
  this.router.navigate(['Evaluate']);
}

GoToQuestion(role:string,question:string){
this.Role.set(role);
this.Questions2.set(question);
 localStorage.setItem('roles', JSON.stringify(role));
console.log("Questions",this.Questions2());
console.log("Role",this.Role());
this.router.navigate(['Pquestion']);
}


EvaulateAnswer(
 
  role:string,
  question:string,
  answer:string
){

  if(this.EvaluatedQuestions().includes(question)){
    return;
  }


  console.log("ANSWER SENT:",answer);

  this.apiservice
  .EvaulateAnswer(role,question,answer)
  .subscribe((data)=>{

    console.log("Evaluation Response");
    console.log(data);

    this.EvaluateData.update(
      current => [...current, data]
    );

    console.log("Stored Data");
    console.log(this.EvaluateData());

    this.EvaluatedQuestions.update(
      current => [...current, question]
    );

  });

}



EvaulateFinalAnswer() {

  console.log("Role => ", this.Role());

  console.log("EvaluateData => ", this.EvaluateData());

  console.log("Total Question Count => ", this.EvaluateData().length);
  this.CurrentnEmail.set(this.authservice.CurrentEmail());
   console.log("Current Email Course Service",this.CurrentnEmail());
    
  const request = {
    email:this.CurrentnEmail(),
    role: this.Role(),
      totalQuestions:this.InterviewData().length,
    results: this.EvaluateData()
  };

  console.log("Request => ");
  console.log(JSON.stringify(request));
console.log("numberOfQuestions =", this.numberOfQuestions());
  this.apiservice
    .FinalAnswer(
      this.CurrentnEmail(),
      this.Role(),
    this.InterviewData().length,
      this.EvaluateData()
    )
    .subscribe({
      next: (data) => {

        console.log("SUCCESS");
        console.log(data);

        this.FinalAnswerData.set(data);

      },
      error: (err) => {

        console.log("ERROR");
        console.log(err);

      }
    });

    this.apiservice
    .InterViewMail(
      this.CurrentnEmail(),
      this.Role(),
    this.InterviewData().length,
      this.EvaluateData()
    )
    .subscribe({
      next: (data) => {
         
        console.log("SUCCESS Mail Sent");
        console.log(data);

        this.FinalAnswerData.set(data);

      },
      error: (err) => {

        console.log("ERROR");
        console.log(err);

      }
    });
}
NotesSumData=signal<NotesSumarizeResponse | null>(null);
NotesSummarizer(content:string){
  this.apiservice.NotesSummarizer(content).subscribe((data)=>{
    console.log("Notes Summarizer data",data);
  this.NotesSumData.set(data);
  })
}



RevisionData=signal<RevisionResponse[]>([]);


GoToRevisionComponent(){
this.router.navigate(['/Revision']);
  this.GenerateRevision(this.ContentData()[0].notes);
}
GenerateRevision(notes:string){
  this.apiservice.RevisionData(notes).subscribe((data)=>{
    console.log("Revision Data",data);
    this.RevisionData.set([data]);
     console.log("Input Notes",notes);
    console.log("Revision Data Signal",this.RevisionData());
    console.log("Revision Notes",this.RevisionData()[0].quickRevision);
     
  })
}

}

