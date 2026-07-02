import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TutorAssessmentComponent } from './tutor-assessment-component';

describe('TutorAssessmentComponent', () => {
  let component: TutorAssessmentComponent;
  let fixture: ComponentFixture<TutorAssessmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TutorAssessmentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TutorAssessmentComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
