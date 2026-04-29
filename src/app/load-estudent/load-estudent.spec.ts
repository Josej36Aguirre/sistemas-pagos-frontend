import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoadEstudent } from './load-estudent';

describe('LoadEstudent', () => {
  let component: LoadEstudent;
  let fixture: ComponentFixture<LoadEstudent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoadEstudent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoadEstudent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
