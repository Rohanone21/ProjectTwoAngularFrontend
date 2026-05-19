import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompanyWiseCodingQuestionComponent } from './company-wise-coding-question-component';

describe('CompanyWiseCodingQuestionComponent', () => {
  let component: CompanyWiseCodingQuestionComponent;
  let fixture: ComponentFixture<CompanyWiseCodingQuestionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompanyWiseCodingQuestionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CompanyWiseCodingQuestionComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
