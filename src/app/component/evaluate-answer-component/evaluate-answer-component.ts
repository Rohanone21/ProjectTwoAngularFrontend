import { Component, inject } from '@angular/core';
import { ApiService } from '../../service/api-service';
import { CourseService } from '../../service/course-service';

@Component({
  selector: 'app-evaluate-answer-component',
  imports: [],
  templateUrl: './evaluate-answer-component.html',
  styleUrl: './evaluate-answer-component.css',
})
export class EvaluateAnswerComponent {
public courseservice = inject(CourseService);
  public apiservice=inject(ApiService);
  
}
