import { Component, inject } from '@angular/core';
import { CourseService } from '../../service/course-service';
import { ApiService } from '../../service/api-service';

@Component({
  selector: 'app-tutor-assessment-component',
  imports: [],
  templateUrl: './tutor-assessment-component.html',
  styleUrl: './tutor-assessment-component.css',
})
export class TutorAssessmentComponent {
public courseservice = inject(CourseService);
public apiservice=inject(ApiService);


}
