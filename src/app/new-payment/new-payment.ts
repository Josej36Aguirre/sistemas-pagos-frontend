import { Component, OnInit } from '@angular/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { PaymentType } from '../models/estudantes.model';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { CommonModule } from '@angular/common';
import { EstudiantesService } from '../services/estudianteService';
import Swal from 'sweetalert2';
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-new-payment',
  standalone: true,
  imports: [
    MatDatepickerModule,
    MatNativeDateModule,
    MatSelectModule,
    MatCardModule,
    MatInputModule,
    ReactiveFormsModule,
    CommonModule,
    MatFormFieldModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './new-payment.html',
  styleUrl: './new-payment.css',
})
export class NewPayment implements OnInit {

  pagoFormGroup!: FormGroup;
  codigo!: string;
  tipoPago: string[] = [];
  pdfFileUrl!: string;

  constructor(private fb: FormBuilder, private activateRoute: ActivatedRoute, private estudiantesService: EstudiantesService) {

  }
  ngOnInit(): void {
    for (let elt in PaymentType) {
      let value = PaymentType[elt];

      if (typeof value == 'string') {
        this.tipoPago.push(value)
      }
    }

    this.codigo = this.activateRoute.snapshot.params['codigo'];

    this.pagoFormGroup = this.fb.group({
      date: this.fb.control(''),
      cantidad: this.fb.control(''),
      paymentType: this.fb.control(''),
      codigo: this.fb.control(this.codigo),
      fileSource: this.fb.control(''),
      fileName: this.fb.control('')
    })
  }

  selectFile(event: any) {
    if (event.target.files.length > 0) {
      let file = event.target.files[0];
      this.pagoFormGroup.patchValue({
        fileSource: file,
        fileName: file.name
      });
      this.pdfFileUrl = window.URL.createObjectURL(file);
    }
  }

  savePayment() {
    let date: Date = new Date(this.pagoFormGroup.value.date);
    let formatedDate = date.getDate() + "/" + (date.getMonth() + 1) + '/' + date.getFullYear();

    let formData = new FormData();
    formData.set('date', formatedDate);
    formData.set('cantidad', this.pagoFormGroup.value.cantidad);
    formData.set('tipo', this.pagoFormGroup.value.paymentType);
    formData.set('codigoEstudiante', this.pagoFormGroup.value.codigo);
    formData.set('file', this.pagoFormGroup.value.fileSource);

    console.log(formData);

    this.estudiantesService.savePayment(formData).subscribe({
      next: value => {
        Swal.fire({
          title: "Pago Guardado",
          text: "El pago a sido registrado con exito",
          icon: "success"
        });
      },
      error: err => {
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Ha ocurrido un error al resgitrar el pago!",
        });
      }
    })
  }
}
