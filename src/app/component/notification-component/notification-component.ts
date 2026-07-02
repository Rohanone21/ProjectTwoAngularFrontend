import {
Component,
inject,
OnInit
}
from '@angular/core';

import {
FormsModule
}
from '@angular/forms';

import {
CommonModule
}
from '@angular/common';

import {
NotificationService
}
from '../../service/notification-service';

@Component({

selector:
'app-notification-component',

standalone:true,

imports:[
FormsModule,
CommonModule
],

templateUrl:
'./notification-component.html',

styleUrl:
'./notification-component.css'

})

export class NotificationComponent
implements OnInit{

service=
inject(
NotificationService
);

title='';

message='';

ngOnInit(){

this.service
.startConnection();

}

send(){

this.service
.sendNotification(

'Tutor',
'Student',
'New message arrived'

);

this.title='';

this.message='';

}

}