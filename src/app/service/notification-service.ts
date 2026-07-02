import { Injectable } from '@angular/core';
import * as signalR from '@microsoft/signalr';
@Injectable({
  providedIn: 'root',
})
export class NotificationService {
 private hubconnection!:
signalR.HubConnection;

notifications:any[]=[];


startConnection(){

this.hubconnection=

new signalR
.HubConnectionBuilder()

.withUrl(
'http://localhost:5198/NotificationHub'
)

.withAutomaticReconnect()

.build();



this.hubconnection
.start()

.then(()=>{

console.log(
'Notification Connected'
);

});



this.hubconnection.on(

'ReceiveNotification',

(

sender:string,

receiver:string,

text:string,

time:string

)=>{


const obj={

sender,

receiver,

text,

time

};


this.notifications
.push(obj);



/* SOUND */

//this.playSound();
this.playNotificationTone();

/* VOICE */



}

);

}



sendNotification(

sender:string,

receiver:string,

text:string

){

this.hubconnection
.invoke(

'SendNotification',

sender,

receiver,

text

)

.catch(

err=>console
.error(err)

);

}



/* SOUND */

playSound(){

const audio=

new Audio(

'assets/notify.mp3'

);

audio.play();

}



/* VOICE */

speakNotification(

sender:string,

message:string

){

if(
'speechSynthesis'
in window
){

const speech=

new SpeechSynthesisUtterance(

`New message from ${sender}. ${message}`

);

speech.rate=1;

speech.pitch=1;

speech.volume=1;

window
.speechSynthesis
.speak(
speech
);

}

}

playNotificationTone(){

const ctx=
new AudioContext();


const beep=(

freq:number,

delay:number

)=>{

const osc=
ctx.createOscillator();

const gain=
ctx.createGain();


osc.connect(gain);

gain.connect(
ctx.destination
);


osc.frequency.value=
freq;


gain.gain.value=
0.15;


osc.start(

ctx.currentTime
+delay

);


osc.stop(

ctx.currentTime
+delay
+0.08

);

};


beep(
1000,
0
);

beep(
1200,
0.12
);
}
}