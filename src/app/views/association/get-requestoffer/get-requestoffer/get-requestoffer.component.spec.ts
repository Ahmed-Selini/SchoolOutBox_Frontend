import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetRequestofferComponent } from './get-requestoffer.component';

describe('GetRequestofferComponent', () => {
  let component: GetRequestofferComponent;
  let fixture: ComponentFixture<GetRequestofferComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GetRequestofferComponent]
    });
    fixture = TestBed.createComponent(GetRequestofferComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
