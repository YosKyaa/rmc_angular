import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { ROLE_OPTIONS, Role, User } from './types';

const ROLE_DEMO_USERS: Record<Role, User> = {
  ADMIN: {
    id: 'USR-ADM-01',
    name: 'Admin RMC',
    role: 'ADMIN',
    nidn: '000000',
    prodi: 'Manajemen RMC',
    email: 'admin@rmc.local'
  },
  DOSEN: {
    id: 'USR-DSN-99',
    name: 'Prof. Yosua Immanuel',
    role: 'DOSEN',
    nidn: '0512345678',
    prodi: 'Teknik Informatika',
    email: 'yosua.immanuel@rmc.local'
  },
  REVIEWER: {
    id: 'USR-RVW-01',
    name: 'Prof. Raka Pratama',
    role: 'REVIEWER',
    nidn: '0111223344',
    prodi: 'Teknik Elektro',
    email: 'reviewer@rmc.local'
  },
  WAREK1: {
    id: 'USR-WR1-01',
    name: 'Warek I Akademik',
    role: 'WAREK1',
    nidn: '0999888777',
    prodi: 'Pimpinan',
    email: 'warek1@rmc.local'
  },
  WAREK2: {
    id: 'USR-WR2-01',
    name: 'Warek II Keuangan',
    role: 'WAREK2',
    nidn: '0888777666',
    prodi: 'Pimpinan',
    email: 'warek2@rmc.local'
  }
};

@Injectable({ providedIn: 'root' })
export class AuthStateService {
  private readonly currentRoleSubject = new BehaviorSubject<Role>('ADMIN');
  private readonly currentUserSubject = new BehaviorSubject<User>(ROLE_DEMO_USERS.ADMIN);
  private readonly loggedInSubject = new BehaviorSubject<boolean>(false);

  readonly currentRole$ = this.currentRoleSubject.asObservable();
  readonly currentUser$ = this.currentUserSubject.asObservable();
  readonly isLoggedIn$ = this.loggedInSubject.asObservable();
  readonly availableRoles = ROLE_OPTIONS;

  constructor() {
    const storedRole = localStorage.getItem('rmcRole') as Role | null;
    const isLogged = localStorage.getItem('isLoggedin') === 'true';
    if (storedRole && ROLE_DEMO_USERS[storedRole]) {
      this.setActiveRole(storedRole, false);
      this.loggedInSubject.next(isLogged);
    }
  }

  login(role: Role): void {
    this.setActiveRole(role);
    localStorage.setItem('isLoggedin', 'true');
    this.loggedInSubject.next(true);
  }

  logout(): void {
    localStorage.removeItem('isLoggedin');
    localStorage.removeItem('rmcRole');
    this.loggedInSubject.next(false);
    this.setActiveRole('ADMIN', false);
  }

  impersonate(role: Role): void {
    this.setActiveRole(role);
  }

  get currentRole(): Role {
    return this.currentRoleSubject.value;
  }

  get currentUser(): User {
    return this.currentUserSubject.value;
  }

  getRoleDisplay(role: Role): string {
    switch (role) {
      case 'ADMIN':
        return 'Administrator';
      case 'DOSEN':
        return 'Dosen';
      case 'REVIEWER':
        return 'Reviewer';
      case 'WAREK1':
        return 'Warek I';
      case 'WAREK2':
        return 'Warek II';
      default:
        return role;
    }
  }

  private setActiveRole(role: Role, persist = true): void {
    const demoUser = ROLE_DEMO_USERS[role];
    this.currentRoleSubject.next(role);
    this.currentUserSubject.next(demoUser);
    if (persist) {
      localStorage.setItem('rmcRole', role);
    }
  }
}
