import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DayWiseQuizComponent } from './day-wise-quiz-component';

describe('DayWiseQuizComponent', () => {
  let component: DayWiseQuizComponent;
  let fixture: ComponentFixture<DayWiseQuizComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DayWiseQuizComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DayWiseQuizComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
