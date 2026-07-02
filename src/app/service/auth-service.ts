import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private apiUrl = 'https://localhost:7053/api/Login';
  
  CurrentEmail = signal<string>('');

  constructor() {
    const user = JSON.parse(
      localStorage.getItem('user') || '{}'
    );

    if (user?.email) {
      this.CurrentEmail.set(user.email);
    }
  }

  loginWithGoogle() {
    window.location.href = `${this.apiUrl}/login`;
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('user');
  }

  setUser(user: any) {
    localStorage.setItem('user', JSON.stringify(user));

    if (user?.email) {
      this.CurrentEmail.set(user.email);
    }
  }

  getUser() {
    return JSON.parse(localStorage.getItem('user') || '{}');
  }

  logout() {
    localStorage.removeItem('user');
    this.CurrentEmail.set('');
  }
}