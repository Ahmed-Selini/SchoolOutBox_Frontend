import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdatesuppliceComponent } from './updatesupplice.component';

describe('UpdatesuppliceComponent', () => {
  let component: UpdatesuppliceComponent;
  let fixture: ComponentFixture<UpdatesuppliceComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UpdatesuppliceComponent]
    });
    fixture = TestBed.createComponent(UpdatesuppliceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
