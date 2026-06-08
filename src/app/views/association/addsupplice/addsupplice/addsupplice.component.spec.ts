import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddsuppliceComponent } from './addsupplice.component';

describe('AddsuppliceComponent', () => {
  let component: AddsuppliceComponent;
  let fixture: ComponentFixture<AddsuppliceComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AddsuppliceComponent]
    });
    fixture = TestBed.createComponent(AddsuppliceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
