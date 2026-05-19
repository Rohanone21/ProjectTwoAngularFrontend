import { Component, inject, signal } from '@angular/core';
import { CourseService } from '../../service/course-service';
import { FormsModule } from '@angular/forms'; // 1. Import FormsModule
import { CommonModule } from '@angular/common'; // 2. Import CommonModule
import { ApiService } from '../../service/api-service';
import { InterviewQuestionResponse } from '../../models/InterviewQuestion';

@Component({
  selector: 'app-course-contents',
  standalone: true, // This must be true for imports to work
  imports: [
    FormsModule,   // 3. Add to the imports array
    CommonModule   // 4. Add for other basic Angular features
  ],
  templateUrl: './course-contents.html',
  styleUrl: './course-contents.css',
})
export class CourseContents {
  public courseservice = inject(CourseService);
     public apiservice=inject(ApiService);

  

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