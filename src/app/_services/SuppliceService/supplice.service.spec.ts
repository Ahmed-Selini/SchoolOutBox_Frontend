import { TestBed } from '@angular/core/testing';

import { SuppliceService } from './supplice.service';

describe('SuppliceService', () => {
  let service: SuppliceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SuppliceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
