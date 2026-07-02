import { Component, inject } from '@angular/core';
import { CourseService } from '../../service/course-service';
import { ApiService } from '../../service/api-service';

@Component({
  selector: 'app-mock-interview-component',
  imports: [],
  templateUrl: './mock-interview-component.html',
  styleUrl: './mock-interview-component.css',
})
export class MockInterviewComponent {

  public courseservice = inject(CourseService);
  public apiservice=inject(ApiService);
  
}
