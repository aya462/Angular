import { TestBed } from '@angular/core/testing';

import { SLunette } from './slunette';

describe('SLunette', () => {
  let service: SLunette;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SLunette);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
