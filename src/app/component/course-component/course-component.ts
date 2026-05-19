import { Component, inject } from '@angular/core';
import { CourseService } from '../../service/course-service';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../service/auth-service';

@Component({
  selector: 'app-course-component',
  imports: [],
  templateUrl: './course-component.html',
  styleUrl: './course-component.css',
})
export class CourseComponent {
   
public  courseservice=inject(CourseService);
  public route = inject(ActivatedRoute);
  public auth = inject(AuthService);
 public router = inject(Router);
 user:any;
 ngOnInit() {
    this.route.queryParams.subscribe(params => {
      if (params['email']) {
        const user = {
          email: params['email'],
          name: params['name']
        };

        this.auth.setUser(user);
        this.user = user;
      } else {
        this.user = this.auth.getUser();
      }
    });
  }
  logout() {
     console.log("Logout clicked");
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
