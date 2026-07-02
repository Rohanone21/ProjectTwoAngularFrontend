import { Component, effect, inject } from '@angular/core';
import { ApiService } from '../../service/api-service';
import { CourseService } from '../../service/course-service';
import { CodingSerivce } from '../../service/coding-serivce';

@Component({
  selector: 'app-assessment-component',
  imports: [],
  templateUrl: './assessment-component.html',
  styleUrl: './assessment-component.css',
})
export class AssessmentComponent {
 public courseservice = inject(CourseService);
  public apiservice = inject(ApiService);
  public codingservice = inject(CodingSerivce);

  mcqs:any[]=[];
  codingData:any[]=[];

  currentProblem:string='';

  ngOnInit(){

    const mcqdata=localStorage.getItem('mcqdata');

    if(mcqdata){
      this.mcqs=JSON.parse(mcqdata);
    }

  }

  selectAnswer(
    questionId:number,
    answer:string,
    correctAnswer:string
  ){

    const index=this.mcqs.findIndex(
      x=>x.questionId===questionId
    );

    const obj={
      questionId,
      answer,
      correctAnswer
    };

    if(index>=0){
      this.mcqs[index]=obj;
    }
    else{
      this.mcqs.push(obj);
    }

    localStorage.setItem(
      'mcqdata',
      JSON.stringify(this.mcqs)
    );

  }

  solveCoding(coding:any){

    this.currentProblem=coding.title;

    localStorage.setItem(
      'currentProblem',
      coding.title
    );

    this.courseservice.AssesmentCodingQuestion(
      coding
    );

  }


  submitAssessment(){

    const problem=
    localStorage.getItem(
      'currentProblem'
    );

    this.codingData=[];

    this.codingData.push({

      problem:problem,

      code:this.codingservice.Code(),

      language:
      this.codingservice.Language()
      || 'cpp'

    });

    localStorage.setItem(
      'codingdata',
      JSON.stringify(this.codingData)
    );
   
   console.log("Current Email check One",this.courseservice.CurrentnEmail());
    this.courseservice.SubmitAssessment(

      this.courseservice
      .AssesmentResult()
      ?.assessmentId ?? 0,

      '3fa85f64-5717-4562-b3fc-2c963f66afa6',
     
      'b81308ed-8b12-4ffc-9f18-4085d87bbf86',
        this.courseservice.Currenttitle(),
     
       this.courseservice.CurrentnEmail(),
      this.mcqs,

      this.codingData

    );

  }

}
