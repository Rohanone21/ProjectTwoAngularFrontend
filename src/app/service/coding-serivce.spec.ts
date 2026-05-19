import { TestBed } from '@angular/core/testing';

import { CodingSerivce } from './coding-serivce';

describe('CodingSerivce', () => {
  let service: CodingSerivce;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CodingSerivce);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
