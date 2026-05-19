import { Injectable } from '@angular/core';
import { RedirectCommand } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = 'https://localhost:7053/api/Login';

  // 🔥 Redirect to backend OAuth
  loginWithGoogle() {
    window.location.href = `${this.apiUrl}/login`;
    console.log(window.location.href);
   
  }

  // ✅ Check if user is logged in (cookie-based)
  isLoggedIn(): boolean {
    return !!localStorage.getItem('user');
  }

  // ✅ Save user data
  setUser(user: any) {
    localStorage.setItem('user', JSON.stringify(user));
  }

  getUser() {
    return JSON.parse(localStorage.getItem('user') || '{}');
  }

  logout() {
    localStorage.removeItem('user');

  }
}
