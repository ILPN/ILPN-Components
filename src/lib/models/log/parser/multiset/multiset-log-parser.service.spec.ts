import { TestBed } from '@angular/core/testing';

import { MultisetLogParserService } from './multiset-log-parser.service';

describe('MultisetLogParserService', () => {
  let service: MultisetLogParserService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MultisetLogParserService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
