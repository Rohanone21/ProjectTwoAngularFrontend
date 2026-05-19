import { inject, Injectable, signal } from '@angular/core';
import { ApiService } from './api-service';
import { studyplan, studyPlanResponse } from '../models/studyplan';
import { StudyPlanDayResponse } from '../models/StudyPlanDay';
import { Router } from '@angular/router';
import { DayWiseQuizResponse } from '../models/DayWiseQuiz';

@Injectable({
  providedIn: 'root',
})
export class StudyPlanService {
  
    public router=inject(Router)
  public Courses=inject(ApiService);
  Days=signal<number>(0);
  DayPlan=signal<StudyPlanDayResponse|null>(null);
DailyQuiz=signal<DayWiseQuizResponse[]>([]);
 
Plan = signal<studyPlanResponse | null>(null);
  ShowPlan(id:number,days:number){
    this.Courses.StudyPlan(id,days).subscribe((data)=>{
      this.Plan.set(data);
      console.log("Study Plan data",data);
    })
  }

  ShowDayWiseNote(id:number,dayNumber:number,title:string){
    this.Courses.StudyPlanNotes(id,dayNumber,title).subscribe((data)=>{
      this.DayPlan.set(data);
      console.log("Day wise notes",data);
      this.router.navigate(['/DayPlan']);
    })
  }


   
   GotToDayWiseQuiz(dayNumber:number,dayTitle:string,notes:string){
    this.Courses.DayWiseQuiz(dayNumber,dayTitle,notes).subscribe((data)=>{
      this.DailyQuiz.set(data);
      console.log("daily quiz question",data);
       this.router.navigate(['/DayQuiz']);
    })
  }



}
