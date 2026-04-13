import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor() { }

  login(username: string, password: string): Observable<any> {

    // Mock API (fake JWT)
    if (username === 'admin' && password === '1234') {
      const fakeToken = 'fake-jwt-token-123456';

      localStorage.setItem('token', fakeToken);

      return of({
        success: true,
        token: fakeToken
      });
    }

    return of({
      success: false,
      message: 'Invalid credentials'
    });
  }

  logout() {
    localStorage.removeItem('token');
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }
}