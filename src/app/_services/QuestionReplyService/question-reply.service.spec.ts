import { TestBed } from '@angular/core/testing';

import { QuestionReplyService } from './question-reply.service';

describe('QuestionReplyService', () => {
  let service: QuestionReplyService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(QuestionReplyService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
