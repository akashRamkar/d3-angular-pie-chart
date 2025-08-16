import { TestBed } from '@angular/core/testing';

import { PieChartProcess } from './pie-chart-process';

describe('PieChartProcess', () => {
  let service: PieChartProcess;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PieChartProcess);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
