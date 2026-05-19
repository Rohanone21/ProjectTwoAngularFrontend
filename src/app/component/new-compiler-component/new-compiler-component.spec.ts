import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewCompilerComponent } from './new-compiler-component';

describe('NewCompilerComponent', () => {
  let component: NewCompilerComponent;
  let fixture: ComponentFixture<NewCompilerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewCompilerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewCompilerComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
