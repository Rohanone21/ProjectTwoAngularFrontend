import {
Component,
inject,
OnInit,
ViewChild,
ElementRef,
ChangeDetectorRef
}
from '@angular/core';

import {FormsModule} from '@angular/forms';
import {CommonModule} from '@angular/common';

import {Signalr}
from '../../service/signalr';

import {
NotificationService
}
from '../../service/notification-service';

@Component({

selector:'app-signalr-component',

standalone:true,

imports:[
FormsModule,
CommonModule
],

templateUrl:
'./signalr-component.html',

styleUrl:
'./signalr-component.css'

})

export class SignalrComponent
implements OnInit{

public signalService=
inject(Signalr);

public notifyService=
inject(
NotificationService
);

private cdr=
inject(
ChangeDetectorRef
);

@ViewChild(
'chatBody'
)

chatBody!:
ElementRef;


user='';

message='';


messages:any[]=[];

notifications:any[]=[];


constructor(){

const mdata=
localStorage.getItem(
'msgdata'
);

const ndata=
localStorage.getItem(
'notifydata'
);

if(mdata){

this.messages=
JSON.parse(mdata);

}

if(ndata){

this.notifications=
JSON.parse(ndata);

}

}


ngOnInit(){

const savedUser=

localStorage.getItem(
'chatUser'
);

if(savedUser){

this.user=
savedUser;

}

else{

this.user=
'Student';

localStorage.setItem(

'chatUser',

this.user

);

}


this.signalService
.startConnection();

this.notifyService
.startConnection();


this.signalService
.addReceiveMessageListener(

(
user:string,
message:string

)=>{

const msgObj={

user:user,

message:message,

time:new Date()
.toLocaleTimeString()

};

this.messages.push(
msgObj
);

localStorage.setItem(

'msgdata',

JSON.stringify(
this.messages
)

);

this.cdr
.detectChanges();

setTimeout(()=>{

this.scrollBottom();

},100);

}

);


setInterval(()=>{

this.notifications=

[
...this.notifyService
.notifications
];

localStorage.setItem(

'notifydata',

JSON.stringify(
this.notifications
)

);

},500);

}



sendMessage(){

if(
!this.message.trim()
)
return;


this.signalService
.sendMessage(

this.user,

this.message

);


let receiver=

this.user===
'Student'

?

'Tutor'

:

'Student';


this.notifyService
.sendNotification(

this.user,

receiver,

this.message

);


this.message='';

}



scrollBottom(){

if(this.chatBody){

this.chatBody
.nativeElement
.scrollTop=

this.chatBody
.nativeElement
.scrollHeight;

}

}

clearChat(){

this.messages=[];

this.notifications=[];

localStorage.removeItem(
'msgdata'
);

localStorage.removeItem(
'notifydata'
);

}

}