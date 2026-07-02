import { Component, inject } from '@angular/core';
import { CourseService } from '../../service/course-service';
import { ApiService } from '../../service/api-service';
import { SpeechToText } from '../../service/speech-to-text';

@Component({
  selector: 'app-evaluate-question-component',
  imports: [],
  templateUrl: './evaluate-question-component.html',
  styleUrl: './evaluate-question-component.css',
})
export class EvaluateQuestionComponent {
public courseservice = inject(CourseService);
public apiservice=inject(ApiService);
public speechservice=inject(SpeechToText);
}
