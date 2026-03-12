import { Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, switchMap, tap, catchError, of } from 'rxjs';
import { UsernameService } from '../../services/username.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-username-checker',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './username-checker.component.html',
  styleUrl: './username-checker.component.scss'
})
export class UsernameCheckerComponent {

  usernameControl = new FormControl('');

  status = signal<'idle' | 'checking' | 'available' | 'taken'>('idle');

  constructor(private usernameService: UsernameService) {

    this.usernameControl.valueChanges.pipe(

      debounceTime(500),

      distinctUntilChanged(),

      tap(() => this.status.set('checking')),

      switchMap(username => {

        if (!username) {
          this.status.set('idle');
          return of(null);
        }

        return this.usernameService.checkUsername(username).pipe(
          catchError(() => {
            this.status.set('idle');
            return of(null);
          })
        );

      })

    ).subscribe(result => {

      if (result === true) {
        this.status.set('available');
      }

      if (result === false) {
        this.status.set('taken');
      }

    });

  }

}