import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit, AfterViewInit, ViewChild } from '@angular/core';

import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { EstudiantesService } from '../services/estudianteService';

@Component({
  selector: 'app-payments',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatDividerModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule
  ],
  templateUrl: './payments.html',
  styleUrls: ['./payments.css'],
})
export class Payments implements OnInit, AfterViewInit {
  displayedColumns: string[] = [
    'id', 'fecha', 'cantidad', 'paymentType', 'paymentStatus', 'estudiante'
  ];

  dataSource = new MatTableDataSource<any>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private http: HttpClient, private estudianteService:EstudiantesService) {}

  ngOnInit(): void {
    this.estudianteService.getAllPagos().subscribe({
      next: (data) => {
        // Transformar datos si es necesario antes de asignar
        this.dataSource.data = data.map(pago => ({
          ...pago,
          // Si el estudiante puede ser null, garantizamos que tenga nombre
          estudiante: pago.estudiante || { nombre: 'Sin nombre' }
        }));
      },
      error: (err) => console.error('Error al cargar pagos:', err)
    });
  }

  ngAfterViewInit(): void {
    // setTimeout no es obligatorio si usamos AfterViewInit correctamente,
    // pero podemos mantenerlo si persiste algún error de inicialización
    setTimeout(() => {
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    });
  }
}
