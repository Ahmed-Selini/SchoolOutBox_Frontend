import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionPostCommentComponent } from './gestion-post-comment.component';

describe('GestionPostCommentComponent', () => {
  let component: GestionPostCommentComponent;
  let fixture: ComponentFixture<GestionPostCommentComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GestionPostCommentComponent]
    });
    fixture = TestBed.createComponent(GestionPostCommentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
