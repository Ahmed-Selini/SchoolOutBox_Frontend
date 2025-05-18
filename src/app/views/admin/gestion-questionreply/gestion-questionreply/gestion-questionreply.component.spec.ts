import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionQuestionreplyComponent } from './gestion-questionreply.component';

describe('GestionQuestionreplyComponent', () => {
  let component: GestionQuestionreplyComponent;
  let fixture: ComponentFixture<GestionQuestionreplyComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GestionQuestionreplyComponent]
    });
    fixture = TestBed.createComponent(GestionQuestionreplyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
