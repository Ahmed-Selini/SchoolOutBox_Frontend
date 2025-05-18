import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionRequestsofferComponent } from './gestion-requestsoffer.component';

describe('GestionRequestsofferComponent', () => {
  let component: GestionRequestsofferComponent;
  let fixture: ComponentFixture<GestionRequestsofferComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GestionRequestsofferComponent]
    });
    fixture = TestBed.createComponent(GestionRequestsofferComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
