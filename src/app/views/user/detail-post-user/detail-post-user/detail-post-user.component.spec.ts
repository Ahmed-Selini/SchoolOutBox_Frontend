import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailPostUserComponent } from './detail-post-user.component';

describe('DetailPostUserComponent', () => {
  let component: DetailPostUserComponent;
  let fixture: ComponentFixture<DetailPostUserComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DetailPostUserComponent]
    });
    fixture = TestBed.createComponent(DetailPostUserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
