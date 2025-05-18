import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RequestsupplyUserComponent } from './requestsupply-user.component';

describe('RequestsupplyUserComponent', () => {
  let component: RequestsupplyUserComponent;
  let fixture: ComponentFixture<RequestsupplyUserComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RequestsupplyUserComponent]
    });
    fixture = TestBed.createComponent(RequestsupplyUserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
