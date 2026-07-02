import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EvaluateAnswerComponent } from './evaluate-answer-component';

describe('EvaluateAnswerComponent', () => {
  let component: EvaluateAnswerComponent;
  let fixture: ComponentFixture<EvaluateAnswerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EvaluateAnswerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EvaluateAnswerComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
