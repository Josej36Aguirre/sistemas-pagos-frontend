import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EstudentsDetails } from './estudents-details';

describe('EstudentsDetails', () => {
  let component: EstudentsDetails;
  let fixture: ComponentFixture<EstudentsDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EstudentsDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EstudentsDetails);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
