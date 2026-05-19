import { Component, inject } from '@angular/core';
import { CourseService } from '../../service/course-service';

@Component({
  selector: 'app-quiz-component',
  imports: [],
  templateUrl: './quiz-component.html',
  styleUrl: './quiz-component.css',
})
export class QuizComponent {
public CourseServices=inject(CourseService)
}
