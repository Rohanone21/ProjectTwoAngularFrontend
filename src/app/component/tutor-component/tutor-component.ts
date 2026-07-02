import { Component, inject } from '@angular/core';
import { TutorService } from '../../service/tutor-service';
import { CourseService } from '../../service/course-service';
import { ApiService } from '../../service/api-service';

@Component({
  selector: 'app-tutor-component',
  imports: [],
  templateUrl: './tutor-component.html',
  styleUrl: './tutor-component.css',
})
export class TutorComponent {
public TutorService=inject(TutorService);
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
