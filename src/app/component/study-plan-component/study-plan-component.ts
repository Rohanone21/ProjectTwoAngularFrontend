import { Component, inject } from '@angular/core';
import { CourseService } from '../../service/course-service';
import { StudyPlanService } from '../../service/study-plan-service';

@Component({
  selector: 'app-study-plan-component',
  imports: [],
  templateUrl: './study-plan-component.html',
  styleUrl: './study-plan-component.css',
})
export class StudyPlanComponent {
public courseservice=inject(CourseService);
public studyplanservice=inject(StudyPlanService);

ShowPlan(){
const courseid=this.courseservice.CurrentCourseId();
const day=this.studyplanservice.Days();
if(!courseid||!day){
  return;
}
this.studyplanservice.ShowPlan(courseid,day);
console.log("Plan Course id",courseid);
console.log("Plan Day",day);
}
}
