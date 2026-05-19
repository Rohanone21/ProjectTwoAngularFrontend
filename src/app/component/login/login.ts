import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../service/auth-service';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
constructor(private auth: AuthService, private router: Router) {}

  login() {
    this.auth.loginWithGoogle();
this.router.navigate(['/Course']);
  }
}
