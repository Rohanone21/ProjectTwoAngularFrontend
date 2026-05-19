import { TestBed } from '@angular/core/testing';

import { StudyPlan } from './study-plan';

describe('StudyPlan', () => {
  let service: StudyPlan;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StudyPlan);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
