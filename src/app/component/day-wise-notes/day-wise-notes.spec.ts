import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DayWiseNotes } from './day-wise-notes';

describe('DayWiseNotes', () => {
  let component: DayWiseNotes;
  let fixture: ComponentFixture<DayWiseNotes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DayWiseNotes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DayWiseNotes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
