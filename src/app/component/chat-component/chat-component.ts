import { Component, inject } from '@angular/core';
import { ChatService } from '../../service/chat-service';
import { CourseService } from '../../service/course-service';

@Component({
  selector: 'app-chat-component',
  imports: [],
  templateUrl: './chat-component.html',
  styleUrl: './chat-component.css',
})
export class ChatComponent {
public ChatsService=inject(ChatService);
 public CourseServices=inject(CourseService);
ask(){
 const question= this.ChatsService.Questions();
if(!question) return ;
const courseid=this.CourseServices.CurrentCourseId();

this.ChatsService.AddChat(courseid,question);
console.log("Ask course id",courseid);
console.log("Ask Question",question);
this.ChatsService.Questions.set('');
}

}
