import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EvaluateQuestionComponent } from './evaluate-question-component';

describe('EvaluateQuestionComponent', () => {
  let component: EvaluateQuestionComponent;
  let fixture: ComponentFixture<EvaluateQuestionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EvaluateQuestionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EvaluateQuestionComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
