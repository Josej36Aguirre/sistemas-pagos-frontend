import { Component, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import {  MatPaginatorModule } from '@angular/material/paginator';
import {  MatSortModule } from '@angular/material/sort';
import {  MatTableDataSource, MatTableModule } from '@angular/material/table';

import { MatToolbar } from '@angular/material/toolbar';
import { Payments } from '../payments/payments';
import { ActivatedRoute, Router } from '@angular/router';
import { EstudiantesService } from '../services/estudianteService';
import { Pago } from '../models/estudantes.model';
import { MatAnchor } from "@angular/material/button";


@Component({
  selector: 'app-estudents-details',
  imports: [
    MatCardModule,
    MatDividerModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatToolbar,
    MatAnchor
],
  templateUrl: './estudents-details.html',
  styleUrl: './estudents-details.css',
})
export class EstudentsDetails implements OnInit{

  studentCode!:string;
  studentPayments!: Array<Pago>;
  paymentDataSource = new MatTableDataSource<Pago>([]);

  public displayColumns:string[] = ['id', 'fecha', 'cantidad', 'paymentType', 'paymentStatus', 'nombre'];
  constructor(private activateRoute: ActivatedRoute, private studentService: EstudiantesService, private router: Router){

  }
  ngOnInit(): void {
    this.studentCode = this.activateRoute.snapshot.params['codigo'];
    this.studentService.getEstudentPayments(this.studentCode).subscribe({
      next:(value) =>{
        this.studentPayments = value;
       this.paymentDataSource.data = (value || []).map(pago => ({
  ...pago,
  estudiante: pago.estudiante ?? { nombre: 'Sin nombre' }
}));
      },
      error: err =>{
        console.log(err);
      }
    })
  }

addPayment(){
  this.router.navigateByUrl(`/admin/new-payment/${this.studentCode}`)
}

}
