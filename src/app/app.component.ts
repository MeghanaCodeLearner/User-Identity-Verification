import { Component } from '@angular/core';
import { UsernameCheckerComponent } from './components/username-checker/username-checker.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [UsernameCheckerComponent],
  template: `
    <!-- <h1>User Availability Checker</h1> -->
    <app-username-checker></app-username-checker>
  `
})
export class AppComponent {}