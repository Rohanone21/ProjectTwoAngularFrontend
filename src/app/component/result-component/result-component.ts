import { Component, inject } from '@angular/core';
import { CourseService } from '../../service/course-service';

@Component({
  selector: 'app-result-component',
  imports: [],
  templateUrl: './result-component.html',
  styleUrl: './result-component.css',
})
export class ResultComponent {
public courseservice=inject(CourseService);
}
