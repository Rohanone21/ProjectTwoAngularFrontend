import { Component, inject } from '@angular/core';
import { ApiService } from '../../service/api-service';
import { CourseService } from '../../service/course-service';

@Component({
  selector: 'app-tutor-notes-component',
  imports: [],
  templateUrl: './tutor-notes-component.html',
  styleUrl: './tutor-notes-component.css',
})
export class TutorNotesComponent {
  public courseservice = inject(CourseService);
     public apiservice=inject(ApiService);
}
