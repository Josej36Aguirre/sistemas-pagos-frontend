import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';

@Component({
  selector: 'app-load-payments',
  imports: [
    MatCardModule,
    MatDividerModule
  ],
  templateUrl: './load-payments.html',
  styleUrl: './load-payments.css',
})
export class LoadPayments {

}
