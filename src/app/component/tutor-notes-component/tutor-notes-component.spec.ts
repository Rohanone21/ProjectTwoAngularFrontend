import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TutorNotesComponent } from './tutor-notes-component';

describe('TutorNotesComponent', () => {
  let component: TutorNotesComponent;
  let fixture: ComponentFixture<TutorNotesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TutorNotesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TutorNotesComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
