import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Estudiante, Pago } from '../models/estudantes.model';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class EstudiantesService {
  constructor(private http: HttpClient) { }

  public getAllPagos(): Observable<Array<Pago>> {
    return this.http.get<Array<Pago>>(`${environment.backendHost}/pagos`);
  }

  public getAllEstudents(): Observable<Array<Estudiante>> {
    return this.http.get<Array<Estudiante>>(`${environment.backendHost}/estudiantes`);
  }
  public getEstudentPayments(codigo: string): Observable<Array<Pago>> {
    return this.http.get<Array<Pago>>(`${environment.backendHost}/estudiantes/${codigo}/pagos`);
  }

  public savePayment(formData:any): Observable<Pago>{
    return this.http.post<Pago>(`${environment.backendHost}/pagos`, formData);
  }
}
