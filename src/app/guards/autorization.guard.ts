  import { Auth } from '../services/auth';
  import { Injectable } from '@angular/core';
  import { ActivatedRouteSnapshot, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
  import { Observable } from 'rxjs';

  @Injectable({providedIn: 'root'})
  export class AuthoritationGuard {
    constructor(private authService: Auth, private router: Router) {

    }

    canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
      if (this.authService.isAuthenticated) {
        let requiredRoles = route.data['roles'];
        let userRoles = this.authService.roles;

        for(let  role of userRoles){
          if(requiredRoles.includes(role)){
            return true;
          }
        }
      }
      return false;
    }
  };
