import { Component, inject } from '@angular/core';
import { CourseService } from '../../service/course-service';

@Component({
  selector: 'app-interview-question-component',
  imports: [],
  templateUrl: './interview-question-component.html',
  styleUrl: './interview-question-component.css',
})
export class InterviewQuestionComponent {
  public courseservice = inject(CourseService);
  
}
