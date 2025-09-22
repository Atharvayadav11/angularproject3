import { Component } from '@angular/core';

@Component({
  selector: 'app-server-status',
  standalone: true,
  imports: [],
  templateUrl: './server-status.component.html',
  styleUrl: './server-status.component.css'
})
export class ServerStatusComponent {

  enum=["online","Offline","unknow"];
  currentStatus = this.enum[Math.floor(Math.random()*this.enum.length)];

  constructor(){
    setInterval(()=>{
      this.currentStatus = this.enum[Math.floor(Math.random()*this.enum.length)];
    },1000);
  }

}
