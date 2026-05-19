import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Course } from '../models/Course';
import { HttpClient } from '@angular/common/http';
import { CreateCourse } from '../models/CreateCourse';
import { Quiz } from '../models/Quiz';
import { AskDoubtRequest, AskDoubtResponse } from '../models/Chatbot';
import { CodingProblem } from '../models/CodingProblem';
import { CodeResponse, SubmitCode } from '../models/SubmitCode';
import { studyplan, studyPlanResponse } from '../models/studyplan';
import { StudyPlanDay, StudyPlanDayResponse } from '../models/StudyPlanDay';
import { DayWiseQuizResponse } from '../models/DayWiseQuiz';
import { InterviewQuestionResponse } from '../models/InterviewQuestion';
import { CompanyCodingQuestionResponse, DaywiseCodingQuestionResponse } from '../models/CompanyCodingQuestion';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
   public apiUrl="https://localhost:7211/api/Courses";
   constructor(private http:HttpClient){}

   GetCourse():Observable<Course[]>{
    return this.http.get<Course[]>(this.apiUrl);
   }
   GetCourseById(id:number):Observable<Course>{
     return this.http.get<Course>(`${this.apiUrl}/${id}`);
   }

 DeleteCourse(id:number):Observable<void>{
  return this.http.delete<void>(`${this.apiUrl}/${id}`,{responseType:'text' as 'json'});
 }

 CreateCourse(course:CreateCourse):Observable<CreateCourse>{
  return this.http.post<CreateCourse>(this.apiUrl,course);
 }
 
 GenerateQuiz(id:number):Observable<Quiz[]>{
  console.log("API Quiz Id",id)
  return this.http.get<Quiz[]>(`${this.apiUrl}/${id}/quiz`);
 }

 AskDoubt(id:number,question:string):Observable<AskDoubtResponse>{
  return this.http.post<AskDoubtResponse>(`${this.apiUrl}/${id}/ask`,{question}
    ,{
      headers:{ 'Content-Type': 'application/json'}
    }
  )
 }


 GenerateCodingProblem(id:number):Observable<CodingProblem>{
  return this.http.get<CodingProblem>(`${this.apiUrl}/${id}/coding-problem`);
 }

SubmitCode(id:number,code:string,language:string):Observable<CodeResponse>{
  return this.http.post<CodeResponse>(`${this.apiUrl}/${id}/submit`,{code,language}
    ,{
      headers:{ 'Content-Type': 'application/json'}
    }
  );
}





StudyPlan(id:number,days:number):Observable<studyPlanResponse>{
return this.http.get<studyPlanResponse>(`${this.apiUrl}/${id}/study-plan?days=${days}`);
}


StudyPlanNotes(id:number,dayNumber:number, title:string):Observable<StudyPlanDayResponse>{
  return this.http.post<StudyPlanDayResponse>(`${this.apiUrl}/${id}/study-day-notes`,{dayNumber,title});

}

DayWiseQuiz(dayNumber:number,dayTitle:string,notes:string):Observable<DayWiseQuizResponse[]>{
  return this.http.post<DayWiseQuizResponse[]>(`${this.apiUrl}/study-plan/day-quiz`,{dayNumber,dayTitle,notes});
  
}

CompanyInterviewQuestions(companyName:string,topic:string,numberOfQuestions:number):Observable<InterviewQuestionResponse[]>{
  return this.http.post<InterviewQuestionResponse[]>(`${this.apiUrl}/interview-question`,{companyName,topic,numberOfQuestions});
}

CompanyCodingInterviewQuestions(companyName:string,topic:string,numberOfQuestions:number):Observable<CompanyCodingQuestionResponse[]>{
  return this.http.post<CompanyCodingQuestionResponse[]>(`${this.apiUrl}/company-coding`,{companyName,topic,numberOfQuestions});
}


DaywiseCodingInterviewQuestion(dayNumber:number,dayTitle:string):Observable<DaywiseCodingQuestionResponse>{
return this.http.post<DaywiseCodingQuestionResponse>(`${this.apiUrl}/study-day-coding`,{dayNumber,dayTitle});
}


  
}
