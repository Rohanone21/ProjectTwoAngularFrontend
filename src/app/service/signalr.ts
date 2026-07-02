import { Injectable } from '@angular/core';
import * as signalR from '@microsoft/signalr';

@Injectable({
  providedIn: 'root',
})
export class Signalr {
  private hubConnection!: signalR.HubConnection;

  public startConnection(){
    this.hubConnection = new signalR.HubConnectionBuilder()
      .withUrl('http://localhost:5198/ChatHub')
      .withAutomaticReconnect()
      .build();

      this.hubConnection
      .start()
      .then(() => console.log('Connection started'))
      .catch((err: string)=>console.log('Error while starting connection: ' + err))

  }

  public sendMessage(user: string, message: string){
    this.hubConnection.invoke('SendMessage', user, message)
    .catch((err: string) => console.error(err));
  }

  public addReceiveMessageListener(callback: (user: string, message: string) => void){
    this.hubConnection.on('ReceiveMessage', callback);
  }

  



}



