import { Component, inject } from '@angular/core';
import { CodingSerivce } from '../../service/coding-serivce';
import { CourseService } from '../../service/course-service';

@Component({
  selector: 'app-compiler',
  imports: [],
  templateUrl: './compiler.html',
  styleUrl: './compiler.css',
})
export class Compiler {
public courseservice=inject(CourseService);
public codingservice=inject(CodingSerivce);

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
