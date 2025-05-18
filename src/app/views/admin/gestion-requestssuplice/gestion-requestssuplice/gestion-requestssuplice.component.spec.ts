import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionRequestssupliceComponent } from './gestion-requestssuplice.component';

describe('GestionRequestssupliceComponent', () => {
  let component: GestionRequestssupliceComponent;
  let fixture: ComponentFixture<GestionRequestssupliceComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GestionRequestssupliceComponent]
    });
    fixture = TestBed.createComponent(GestionRequestssupliceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
