import { Injectable } from '@angular/core';

export interface User {
  id: number;
  username: string;
  password: string;
  storeName: string;
  storeImageUrl: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUser: User | null = null;

  constructor() { }

  // Registro de usuario
  register(user: User): boolean {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.find((u: User) => u.username === user.username)) {
      return false; // Usuario ya existe
    }
    user.id = Date.now();
    users.push(user);
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('currentUser', JSON.stringify(user));
    this.currentUser = user;
    return true;
  }

  // Login
  login(username: string, password: string): boolean {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find((u: User) => u.username === username && u.password === password);
    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
      this.currentUser = user;
      return true;
    }
    return false;
  }

  // Obtener usuario actual
  getCurrentUser(): User | null {
    if (!this.currentUser) {
      this.currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
    }
    return this.currentUser;
  }

  // Logout
  logout() {
    this.currentUser = null;
    localStorage.removeItem('currentUser');
  }

  // Verificar si hay usuario logueado
  isLoggedIn(): boolean {
    return this.getCurrentUser() !== null;
  }
}