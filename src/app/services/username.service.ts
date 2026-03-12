import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class UsernameService {

  private takenUsernames = ['admin', 'john', 'test'];

  checkUsername(username: string): Observable<boolean> {

    return of(username).pipe(
      delay(1000),
      map(name => !this.takenUsernames.includes(name.toLowerCase()))
    );

  }
}