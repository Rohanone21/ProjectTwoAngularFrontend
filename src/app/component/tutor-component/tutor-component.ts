import { Component, inject } from '@angular/core';
import { TutorService } from '../../service/tutor-service';

@Component({
  selector: 'app-tutor-component',
  imports: [],
  templateUrl: './tutor-component.html',
  styleUrl: './tutor-component.css',
})
export class TutorComponent {
public TutorService=inject(TutorService)
}
