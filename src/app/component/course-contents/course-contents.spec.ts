import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CourseContents } from './course-contents';

describe('CourseContents', () => {
  let component: CourseContents;
  let fixture: ComponentFixture<CourseContents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourseContents]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CourseContents);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
