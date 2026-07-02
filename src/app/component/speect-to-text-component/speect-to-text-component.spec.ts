import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpeectToTextComponent } from './speect-to-text-component';

describe('SpeectToTextComponent', () => {
  let component: SpeectToTextComponent;
  let fixture: ComponentFixture<SpeectToTextComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SpeectToTextComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SpeectToTextComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
