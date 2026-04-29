import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthGuard } from './guards/auth-guard';



@Component({
  selector: 'app-root',
  standalone: true,                 // 🔑 obligatorio
  imports: [RouterOutlet],          // 🔑 importa el AdminTemplate
  template: `<router-outlet></router-outlet>`, // inline template
  styleUrls: ['./app.css'],           // 🔑 corregido
})
export class App {
  protected readonly title = signal('sistemas-pagos-frontend');
}
