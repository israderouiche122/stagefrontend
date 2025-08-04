import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  constructor() { }
  getDonne(): any[] {
    const jobsString = localStorage.getItem('jobs');
    if (jobsString) {
      return JSON.parse(jobsString);
    } else {
      return [];
    }
  }
}
