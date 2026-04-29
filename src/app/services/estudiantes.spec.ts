import { Estudents } from './../estudents/estudents';
import { TestBed } from '@angular/core/testing';



describe('Estudiantes', () => {
  let service: Estudents;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Estudents);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
