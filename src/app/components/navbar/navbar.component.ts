import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  template: `
    <nav class="navbar">
      <a routerLink="/" class="navbar-brand">
        <span class="dot"></span>
        StudentHub
      </a>
      <ul class="navbar-links">
        <li><a routerLink="/"         routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}">Dashboard</a></li>
        <li><a routerLink="/students" routerLinkActive="active">Students</a></li>
        <li><a routerLink="/add"      class="btn btn-primary btn-sm">+ Add Student</a></li>
      </ul>
    </nav>
  `,
})
export class NavbarComponent {}
