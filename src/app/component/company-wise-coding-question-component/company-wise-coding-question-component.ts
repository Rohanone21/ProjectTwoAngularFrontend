import { Component, inject } from '@angular/core';
import { CourseService } from '../../service/course-service';

@Component({
  selector: 'app-company-wise-coding-question-component',
  imports: [],
  templateUrl: './company-wise-coding-question-component.html',
  styleUrl: './company-wise-coding-question-component.css',
})
export class CompanyWiseCodingQuestionComponent {
  public courseservice = inject(CourseService);

  
}
