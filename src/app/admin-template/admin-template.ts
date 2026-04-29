import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import {MatMenuModule} from '@angular/material/menu';
import {MatSidenavModule} from '@angular/material/sidenav';
import {MatListModule} from '@angular/material/list';
import {RouterOutlet, RouterLink } from "@angular/router";
import { CommonModule } from '@angular/common';
import { Auth } from '../services/auth';
import {MatTableModule} from '@angular/material/table';
import {MatPaginatorModule} from '@angular/material/paginator';
import {MatSortModule} from '@angular/material/sort';


@Component({
  selector: 'app-admin-template',
  standalone: true,
  imports: [
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatMenuModule,
    MatSidenavModule,
    MatListModule,
    RouterOutlet,
    RouterLink,
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule
],

  templateUrl: './admin-template.html',
  styleUrls: ['./admin-template.css']
})
export class AdminTemplate {
  constructor(public authService: Auth ){

  }
  logout(){
    this.authService.logout();
  }
}
