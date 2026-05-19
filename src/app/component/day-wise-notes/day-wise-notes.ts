import { Component, inject, signal } from '@angular/core';
import { CourseService } from '../../service/course-service';
import { StudyPlanService } from '../../service/study-plan-service';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../service/api-service';
import { DayWiseQuizResponse } from '../../models/DayWiseQuiz';
import { Router } from '@angular/router';

@Component({
  selector: 'app-day-wise-notes',
  imports: [FormsModule],
  templateUrl: './day-wise-notes.html',
  styleUrl: './day-wise-notes.css',
})
export class DayWiseNotes {
public courseservice=inject(CourseService);
 public router=inject(Router);
public studyplanservice=inject(StudyPlanService);
public apiservice=inject(ApiService);
DailyQuiz=signal<DayWiseQuizResponse[]>([]);

  textToSpeak: string = '';
  voices: SpeechSynthesisVoice[] = [];
  selectedVoice?: SpeechSynthesisVoice;

  constructor() {
    const loadVoices = () => {
      this.voices = window.speechSynthesis.getVoices();
      if (this.voices.length > 0 && !this.selectedVoice) {
        this.selectedVoice = this.voices[0];
      }
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  speak(text?: string) {
    const content = text || this.textToSpeak;
    if (!content) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(content);
    
    if (this.selectedVoice) {
      utterance.voice = this.selectedVoice;
    }
    window.speechSynthesis.speak(utterance);
  }

  stop() {
    window.speechSynthesis.cancel();
  }
  
 


 

}
