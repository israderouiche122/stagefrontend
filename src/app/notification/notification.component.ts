import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Injectable } from '@angular/core';
import { PostuleService } from '../postules/postule.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

export interface Notification {
  title: string;
  message: string;
  time: string;
  job?: Job;
}

export interface Job {
  title: string;
  company: string;
  location: string;
  email: string;
  phone: string;
  contract: string;
  description: string;
  skills: string;
  technologies: string;
}

@Injectable({
  providedIn: 'root'
})
@Component({
  selector: 'app-notification',
  standalone: true,
  imports: [RouterLink,FormsModule,CommonModule],
  templateUrl: './notification.component.html',
  styleUrl: './notification.component.css',
  host: {
    '[style.background-image]': '"url(assets/images/page.jpg)"',
     '[style.display]': '"block"',
     '[style.top]': '"0"',
     '[style.left]': '"0"',
     '[style.width]': '"100vw"',
     '[style.height]': '"310vh"',
     '[style.background-size]': '"cover"',
     '[style.background-position]': '"center"',
     '[style.background-repeat]': '"no-repeat"'
   }
})
export class NotificationComponent {
  constructor(private postuleService: PostuleService) { }
  notifications: any[] = [];

ngOnInit() {
  this.postuleService.getNotifications().subscribe(data => {
    this.notifications = data;
  });
}
}
