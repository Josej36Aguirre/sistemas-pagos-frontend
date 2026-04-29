import { Component, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { EstudiantesService } from '../services/estudianteService';
import { Estudiante } from '../models/estudantes.model';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import {  MatPaginatorModule } from '@angular/material/paginator';
import { Router } from '@angular/router';
import { MatAnchor } from "@angular/material/button";

@Component({
  selector: 'app-estudents',
  imports: [
    MatCardModule,
    MatDividerModule,
    MatTableModule,
    MatPaginatorModule,
    MatAnchor
  ],
  templateUrl: './estudents.html',
  styleUrl: './estudents.css',
})
export class Estudents implements OnInit {

  estudiantes: Estudiante[] = [];
  estudianteDataSource = new MatTableDataSource<Estudiante>([]);
  displayedColumns: string[] = ['id', 'nombre', 'apellido', 'codigo', 'programaId', 'pagos'];
  constructor(private readonly estudianteService: EstudiantesService, private readonly router: Router) { }
  ngOnInit(): void {
    this.estudianteService.getAllEstudents().subscribe({
      next: value => {
        this.estudiantes = value;
        this.estudianteDataSource.data = value//new MatTableDataSource<Estudiante>(this.estudiantes)
      },
      error: err => {
        console.log(err)
      }
    })
  }
  listEstudentPayments(estudiante: Estudiante) {
    this.router.navigateByUrl(`/admin/estudents-details/${estudiante.codigo}`)
  }

}
