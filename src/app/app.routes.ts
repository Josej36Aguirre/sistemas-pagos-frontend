import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Login } from './login/login';
import { LoadEstudent } from './load-estudent/load-estudent';
import { LoadPayments } from './load-payments/load-payments';
import { Dashboard } from './dashboard/dashboard';
import { Estudents } from './estudents/estudents';
import { Profile } from './profile/profile';
import { Payments } from './payments/payments';
import { AdminTemplate } from './admin-template/admin-template';
import { AuthGuard } from './guards/auth-guard';
import { AuthoritationGuard } from './guards/autorization.guard';
import { EstudentsDetails } from './estudents-details/estudents-details';
import { NewPayment } from './new-payment/new-payment';

export const routes: Routes = [
  { path: "", component: Login },
  { path: "login", component: Login },

  {
    path: "admin", component: AdminTemplate,
    canActivate: [AuthGuard],
    children: [
      { path: "home", component: Home },
      { path: "profile", component: Profile },
      {
        path: "loadEstudent", component: LoadEstudent,
        canActivate: [AuthoritationGuard], data: { roles: ['ADMIN'] }
      },
      {
        path: "loadPagos", component: LoadPayments,
        canActivate: [AuthoritationGuard], data: { roles: ['ADMIN'] }
      },
      { path: "dashboard", component: Dashboard },
      { path: "estudents", component: Estudents },
      { path: "pagos", component: Payments },
      { path: "estudents-details/:codigo", component: EstudentsDetails },
      { path: "new-payment/:codigo", component: NewPayment }
    ]
  },
];

