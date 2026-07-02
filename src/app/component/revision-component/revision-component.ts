import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../../service/auth-service';
import { ApiService } from '../../service/api-service';
import { RevisionResponse } from '../../models/Assesment';
import { CourseService } from '../../service/course-service';

@Component({
  selector: 'app-revision-component',
  imports: [],
  templateUrl: './revision-component.html',
  styleUrl: './revision-component.css',
})
export class RevisionComponent {

  
public authservice=inject(AuthService);
 public Courses=inject(ApiService);
 public courseservice=inject(CourseService);
RevisionData=signal<RevisionResponse[]>([]);
public apiservice=inject(ApiService);
GenerateRevisions(notes:string){
  this.apiservice.RevisionData(notes).subscribe((data)=>{
    console.log("Revision Data",data);
    this.RevisionData.set([data]);
     console.log("Input Notes",notes);
    
  })
}

}
