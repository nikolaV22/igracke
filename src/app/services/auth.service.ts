import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { User, LoginCredentials, RegisterData } from '../interfaces';
import { MOCK_USERS } from '../data/mock-users';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private users: User[] = [...MOCK_USERS];
  private currentUser = new BehaviorSubject<User | null>(null);
  private isLoggedIn = new BehaviorSubject<boolean>(false);

  constructor() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      const user = JSON.parse(savedUser);
      this.currentUser.next(user);
      this.isLoggedIn.next(true);
    }
  }

  getCurrentUser(): Observable<User | null> {
    return this.currentUser.asObservable();
  }

  getIsLoggedIn(): Observable<boolean> {
    return this.isLoggedIn.asObservable();
  }

  isAuthenticated(): boolean {
    return this.isLoggedIn.value;
  }

  login(credentials: LoginCredentials): Observable<{ success: boolean; message: string; user?: User }> {
    const user = this.users.find(
      u => u.email === credentials.email && u.password === credentials.password
    );
    if (user) {
      this.currentUser.next(user);
      this.isLoggedIn.next(true);
      localStorage.setItem('currentUser', JSON.stringify(user));
      return of({ success: true, message: 'Dobrodošao nazad, mladi čitaoče!', user });
    }
    return of({ success: false, message: 'Pogrešan email ili lozinka.' });
  }

  register(data: RegisterData): Observable<{ success: boolean; message: string; user?: User }> {
    if (this.users.some(u => u.email === data.email)) {
      return of({ success: false, message: 'Email adresa je već registrovana.' });
    }
    const newUser: User = {
      ...data,
      id: Math.max(...this.users.map(u => u.id), 0) + 1
    };
    this.users.push(newUser);
    this.currentUser.next(newUser);
    this.isLoggedIn.next(true);
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    return of({ success: true, message: 'Dobrodošao u Čarobnu Kutiju!', user: newUser });
  }

  logout(): void {
    this.currentUser.next(null);
    this.isLoggedIn.next(false);
    localStorage.removeItem('currentUser');
  }

  updateProfile(updatedData: Partial<User>): Observable<{ success: boolean; message: string }> {
    const current = this.currentUser.value;
    if (!current) {
      return of({ success: false, message: 'Nisi prijavljen.' });
    }
    const userIndex = this.users.findIndex(u => u.id === current.id);
    if (userIndex !== -1) {
      const updatedUser = { ...current, ...updatedData };
      this.users[userIndex] = updatedUser;
      this.currentUser.next(updatedUser);
      localStorage.setItem('currentUser', JSON.stringify(updatedUser));
      return of({ success: true, message: 'Profil je uspešno ažuriran!' });
    }
    return of({ success: false, message: 'Greška pri ažuriranju profila.' });
  }
}
