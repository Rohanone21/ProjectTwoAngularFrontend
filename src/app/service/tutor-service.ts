import { inject, Injectable, signal } from '@angular/core';
import { ApiService } from './api-service';

import { CreateCourse } from '../models/CreateCourse';

@Injectable({
  providedIn: 'root',
})
export class TutorService {

 public Courses=inject(ApiService);
 CoursesData=signal<CreateCourse[]>([]);
 Id=signal<number>(0);
 title=signal<string>('');
 description=signal<string>('');
 price=signal<number>(0);
  category=signal<string>('');
  topic=signal<string>('');
  keywords=signal<string>('');

   user:any;

  CreateCourse(){
  if(!this.title()||!this.description()||!this.price()||!this.category()||!this.topic()||!this.keywords()){
    alert("Please fill all the fields");
    return;
  }

  const newcourse:CreateCourse={
    title:this.title(),
    description:this.description(),
    price:this.price(),
    category:this.category(),
    topic:this.topic(),
    keywords:this.keywords()
  }
  this.Courses.CreateCourse(newcourse).subscribe((data)=>{
    this.CoursesData.set([...this.CoursesData(),data]);
  })
  console.log(newcourse);
  this.title.set('');
  this.description.set('');
  this.price.set(0);
  this.category.set('');
  this.topic.set('');
  this.keywords.set('');

  alert("Course Created Successfully");
  
}
}
