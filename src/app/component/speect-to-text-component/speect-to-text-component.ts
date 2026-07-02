import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-speect-to-text-component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './speect-to-text-component.html',
  styleUrl: './speect-to-text-component.css',
})
export class SpeectToTextComponent {
  transcript = signal<string>('');
  isListening = signal<boolean>(false);

  recognition: any;

  constructor() {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (SpeechRecognition) {
      this.recognition = new SpeechRecognition();

      this.recognition.continuous = true;
      this.recognition.interimResults = true;
      this.recognition.lang = 'en-US';

      this.recognition.onstart = () => {
        this.isListening.set(true);
      };

      this.recognition.onend = () => {
        this.isListening.set(false);
      };

      this.recognition.onresult = (event: any) => {
        let text = '';

        for (
          let i = event.resultIndex;
          i < event.results.length;
          i++
        ) {
          text += event.results[i][0].transcript;
        }

        this.transcript.set(text);
      };

      this.recognition.onerror = (error: any) => {
        console.error('Speech Recognition Error:', error);
      };
    }
  }

  startListening(): void {
    if (this.recognition) {
      this.recognition.start();
    } else {
      alert('Speech Recognition is not supported in this browser.');
    }
  }

  stopListening(): void {
    if (this.recognition) {
      this.recognition.stop();
    }
  }

  clearText(): void {
    this.transcript.set('');
  }
}