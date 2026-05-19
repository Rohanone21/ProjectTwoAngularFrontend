import { Component, inject } from '@angular/core';
import { CourseService } from '../../service/course-service';
import { CodingSerivce } from '../../service/coding-serivce';

@Component({
  selector: 'app-coding-component',
  imports: [],
  templateUrl: './coding-component.html',
  styleUrl: './coding-component.css',
})
export class CodingComponent {
public courseservice=inject(CourseService);
public codingservice=inject(CodingSerivce)

ShowAnswer(){
  const code=this.codingservice.Code();
  const language=this.codingservice.Language();
  if(!code||!language){
    return;
  }
  const courseid=this.courseservice.CurrentCourseId();
  this.codingservice.ShowCodeAnswer(courseid,code,language);
  console.log(" code answer ID",courseid);
  console.log("code answer code",code);
  console.log("code answer Language",language);
}

}
