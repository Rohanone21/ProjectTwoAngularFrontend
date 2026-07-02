import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SignalrComponent } from './signalr-component';

describe('SignalrComponent', () => {
  let component: SignalrComponent;
  let fixture: ComponentFixture<SignalrComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignalrComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SignalrComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
