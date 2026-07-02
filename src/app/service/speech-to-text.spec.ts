import { TestBed } from '@angular/core/testing';

import { SpeechToText } from './speech-to-text';

describe('SpeechToText', () => {
  let service: SpeechToText;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SpeechToText);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
