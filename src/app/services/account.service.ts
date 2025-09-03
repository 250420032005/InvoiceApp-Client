import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { userLoginType, userRegistrationType } from '../types/types';
import { Observable, catchError, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  http = inject(HttpClient);

  postUserToApi(user: userLoginType): Observable<any> {
    const url = 'http://localhost:5223/api/Auth/login';
    return this.http.post(url, user).pipe(catchError(this.handleError));
  }

  postNewUserToApi(newUser: userRegistrationType): Observable<any> {
    const url = 'http://localhost:5223/api/Auth/register';
    return this.http.post(url, newUser).pipe(catchError(this.handleError));
  }

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'An error occurred';
    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = error.error.message;
    } else {
      // Server-side error
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
    }
    console.error(errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}
