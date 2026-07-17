import { TestBed } from '@angular/core/testing';

import { ChackPlateformService } from './chack-plateform.service';

describe('ChackPlateformService', () => {
  let service: ChackPlateformService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ChackPlateformService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
