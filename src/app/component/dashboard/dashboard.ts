import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../service/auth-service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

  user: any;

 public route = inject(ActivatedRoute);
  public auth = inject(AuthService);
 public router = inject(Router);

 

  logout() {
     console.log("Logout clicked");
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}