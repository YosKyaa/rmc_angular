import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { startWith } from 'rxjs';
import { Router } from '@angular/router';
import { AuthStateService } from '../core/auth-state.service';
import { MockDbService } from '../core/mock-db.service';
import { ToastMessage } from '../core/types';

@Component({
  selector: 'app-rmc-shell',
  templateUrl: './rmc-shell.component.html',
  styleUrls: ['./rmc-shell.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RmcShellComponent {
  private readonly authState = inject(AuthStateService);
  private readonly mockDb = inject(MockDbService);
  private readonly router = inject(Router);

  readonly role$ = this.authState.currentRole$;
  readonly user$ = this.authState.currentUser$;
  readonly toast$ = this.mockDb.toast$.pipe(startWith(null));
  readonly availableRoles = this.authState.availableRoles;

  readonly navItems = [
    { label: 'Dashboard', route: '/rmc/dashboard', roles: ['ADMIN', 'DOSEN', 'REVIEWER', 'WAREK1', 'WAREK2'] },
    { label: 'Proposal', route: '/rmc/proposals', roles: ['ADMIN', 'DOSEN', 'WAREK1', 'WAREK2'] },
    { label: 'Review', route: '/rmc/review', roles: ['ADMIN', 'REVIEWER', 'WAREK1'] },
    { label: 'Monev', route: '/rmc/monev', roles: ['ADMIN', 'DOSEN', 'REVIEWER'] },
    { label: 'Laporan', route: '/rmc/reports', roles: ['ADMIN', 'DOSEN', 'WAREK2'] },
    { label: 'Pengumuman', route: '/rmc/announcements', roles: ['ADMIN'] },
    { label: 'Persetujuan', route: '/rmc/approvals', roles: ['ADMIN', 'WAREK1', 'WAREK2'] },
    { label: 'Pencairan Dana', route: '/rmc/disbursement', roles: ['ADMIN', 'WAREK2'] },
    { label: 'User Management', route: '/rmc/admin/users', roles: ['ADMIN'], icon: 'users' },
  ];

  switchRole(role: any): void {
    this.authState.impersonate(role);
  }

  hasRole(allowedRoles: string[], currentRole: string | null): boolean {
    if (!currentRole) return false;
    return allowedRoles.includes(currentRole) || currentRole === 'ADMIN';
  }

  logout(): void {
    this.authState.logout();
    this.router.navigate(['/auth/login']);
  }

  toastClass(type: ToastMessage['type']): string {
    switch (type) {
      case 'success':
        return 'bg-success';
      case 'warning':
        return 'bg-warning text-dark';
      case 'error':
        return 'bg-danger';
      default:
        return 'bg-info';
    }
  }
}
