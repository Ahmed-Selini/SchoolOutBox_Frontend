import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetRequestsupliceComponent } from './get-requestsuplice.component';

describe('GetRequestsupliceComponent', () => {
  let component: GetRequestsupliceComponent;
  let fixture: ComponentFixture<GetRequestsupliceComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GetRequestsupliceComponent]
    });
    fixture = TestBed.createComponent(GetRequestsupliceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
