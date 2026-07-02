import { Routes } from '@angular/router';
import { Login } from './component/login/login';
import { Dashboard } from './component/dashboard/dashboard';
import { loginGuard } from './guards/login-guard';
import { authGuard } from './guards/auth-guard';
import { CourseComponent } from './component/course-component/course-component';
import { TutorComponent } from './component/tutor-component/tutor-component';
import { CourseContents } from './component/course-contents/course-contents';
import { QuizComponent } from './component/quiz-component/quiz-component';
import { ChatComponent } from './component/chat-component/chat-component';
import { CodingComponent } from './component/coding-component/coding-component';
import { StudyPlan } from './service/study-plan';
import { StudyPlanComponent } from './component/study-plan-component/study-plan-component';
import { DayWiseNotes } from './component/day-wise-notes/day-wise-notes';
import { DayWiseQuizComponent } from './component/day-wise-quiz-component/day-wise-quiz-component';
import { InterviewQuestionComponent } from './component/interview-question-component/interview-question-component';
import { CompanyWiseCodingQuestionComponent } from './component/company-wise-coding-question-component/company-wise-coding-question-component';
import { Compiler } from './component/compiler/compiler';
import { NewCompilerComponent } from './component/new-compiler-component/new-compiler-component';
import { AssessmentComponent } from './component/assessment-component/assessment-component';
import { TutorNotesComponent } from './component/tutor-notes-component/tutor-notes-component';
import { TutorAssessmentComponent } from './component/tutor-assessment-component/tutor-assessment-component';
import { ResultComponent } from './component/result-component/result-component';
import { SignalrComponent } from './component/signalr-component/signalr-component';
import { NotificationComponent } from './component/notification-component/notification-component';
import { SpeectToTextComponent } from './component/speect-to-text-component/speect-to-text-component';
import { MockInterviewComponent } from './component/mock-interview-component/mock-interview-component';
import { EvaluateAnswerComponent } from './component/evaluate-answer-component/evaluate-answer-component';
import { EvaluateQuestionComponent } from './component/evaluate-question-component/evaluate-question-component';
import { RevisionComponent } from './component/revision-component/revision-component';

export const routes: Routes = [
  {path:'login',component:Login},
  {path:'dashboard',component:Dashboard},
  {path:'Course',component:CourseComponent},
  {path:'Tutor',component:TutorComponent},
  {path:'Notes',component:CourseContents},
  {path:'Quiz',component:QuizComponent},
  {path:'Chat',component:ChatComponent},
  {path:'Coding',component:CodingComponent},
  {path:'Plan',component:StudyPlanComponent},
  {path:'DayPlan',component:DayWiseNotes},
  {path:'DayQuiz',component:DayWiseQuizComponent},
  {path:'Question',component:InterviewQuestionComponent},
  {path:'CodingQuestion',component:CompanyWiseCodingQuestionComponent},
  
  {path:'Compiler',component:Compiler},
  {path:'NewCompiler',component:NewCompilerComponent},
  {path:'Assesment',component:AssessmentComponent},
  {path:'TutorNotes',component:TutorNotesComponent},
  {path:'TutorAssessment',component:TutorAssessmentComponent},
  {path:'Result',component:ResultComponent},
  {path:'Chats',component:SignalrComponent},
  {path:'Notification',component:NotificationComponent},
  {path:'Text',component:SpeectToTextComponent},
  {path:'Interview',component:MockInterviewComponent},
  {path:'Evaluate',component:EvaluateAnswerComponent},
  {path:'Pquestion',component:EvaluateQuestionComponent},
  {path:'Revision',component:RevisionComponent},
];
