import { Component, inject } from '@angular/core';
import { StudyPlanService } from '../../service/study-plan-service';

@Component({
  selector: 'app-day-wise-quiz-component',
  imports: [],
  templateUrl: './day-wise-quiz-component.html',
  styleUrl: './day-wise-quiz-component.css',
})
export class DayWiseQuizComponent {
public studyplanservice=inject(StudyPlanService);

 selectedAnswers: { [key: number]: string } = {};

  selectAnswer(questionIndex: number, option: string) {
    this.selectedAnswers[questionIndex] = option;
  }
}
