import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardAssociationComponent } from './dashboard-association.component';

describe('DashboardAssociationComponent', () => {
  let component: DashboardAssociationComponent;
  let fixture: ComponentFixture<DashboardAssociationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DashboardAssociationComponent]
    });
    fixture = TestBed.createComponent(DashboardAssociationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
