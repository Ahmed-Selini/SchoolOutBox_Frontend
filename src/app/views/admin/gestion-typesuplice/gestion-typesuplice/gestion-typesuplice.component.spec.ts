import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionTypesupliceComponent } from './gestion-typesuplice.component';

describe('GestionTypesupliceComponent', () => {
  let component: GestionTypesupliceComponent;
  let fixture: ComponentFixture<GestionTypesupliceComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GestionTypesupliceComponent]
    });
    fixture = TestBed.createComponent(GestionTypesupliceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
