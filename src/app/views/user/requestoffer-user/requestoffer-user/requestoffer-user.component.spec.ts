import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RequestofferUserComponent } from './requestoffer-user.component';

describe('RequestofferUserComponent', () => {
  let component: RequestofferUserComponent;
  let fixture: ComponentFixture<RequestofferUserComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RequestofferUserComponent]
    });
    fixture = TestBed.createComponent(RequestofferUserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
