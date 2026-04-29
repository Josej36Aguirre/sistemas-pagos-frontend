import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  public users: any = {
    admin: { password: "1234", roles: ['ESTUDIANTE', 'ADMIN'] },
    user1: { password: "1234", roles: ['ESTUDIANTE'] }
  };

  public userName: any;
  public isAuthenticated: boolean = false;
  public roles: string[] = [];

  constructor(private router: Router) {

  }

  public login(userName: string, password: String): boolean {
    if (this.users[userName] && this.users[userName]['password'] == password) {
      this.userName = userName;
      this.isAuthenticated = true;
      this.roles = this.users[userName]['roles'];
      return true;
    } else {
      return false;
    }
  }

  logout() {
    this.isAuthenticated = false;
    this.roles = [];
    this.userName = undefined;
    this.router.navigateByUrl("/login")
  }
}
