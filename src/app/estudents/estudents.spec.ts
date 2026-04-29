import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Estudents } from './estudents';

describe('Estudents', () => {
  let component: Estudents;
  let fixture: ComponentFixture<Estudents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Estudents]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Estudents);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
