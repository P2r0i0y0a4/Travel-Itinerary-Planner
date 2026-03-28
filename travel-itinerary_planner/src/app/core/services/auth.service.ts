import { Injectable } from '@angular/core';

export interface User {
  name:     string;
  email:    string;
  password: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {

  private USERS_KEY   = 'wp_users';
  private SESSION_KEY = 'wp_session';

  signup(user: User): void {
    const users = this.getAllUsers();
    users.push(user);
    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
  }

  login(email: string, password: string): boolean {
    const users = this.getAllUsers();
    const found = users.find(u => u.email === email && u.password === password);
    if (found) {
      localStorage.setItem(this.SESSION_KEY, JSON.stringify(found));
      return true;
    }
    return false;
  }

  logout(): void {
    localStorage.removeItem(this.SESSION_KEY);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem(this.SESSION_KEY);
  }

  getLoggedInUser(): User | null {
    const raw = localStorage.getItem(this.SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  }

  emailExists(email: string): boolean {
    return this.getAllUsers().some(u => u.email === email);
  }

  private getAllUsers(): User[] {
    const raw = localStorage.getItem(this.USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  }
}