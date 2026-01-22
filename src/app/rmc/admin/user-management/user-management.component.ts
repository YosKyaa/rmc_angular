import { ChangeDetectionStrategy, Component, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { BehaviorSubject, combineLatest, map, Observable, startWith, Subject, takeUntil } from 'rxjs';
import Swal from 'sweetalert2';

import { AdminService } from '../../core/admin.service';
import { AuthStateService } from '../../core/auth-state.service';
import { User, Role, ROLE_OPTIONS } from '../../core/types';

interface PagedUsers {
  items: User[];
  total: number;
  page: number;
}

@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule],
  templateUrl: './user-management.component.html',
  styleUrls: ['./user-management.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UserManagementComponent implements OnDestroy {
  private readonly fb = inject(FormBuilder);
  private readonly adminService = inject(AdminService);
  private readonly authState = inject(AuthStateService);
  private readonly router = inject(Router);

  readonly roles = ROLE_OPTIONS;
  readonly currentUser$ = this.authState.currentUser$;

  readonly filterForm = this.fb.nonNullable.group({
    search: [''],
    role: [''],
    isActive: ['']
  });

  private readonly destroy$ = new Subject<void>();
  private readonly pageSubject = new BehaviorSubject(1);
  readonly page$ = this.pageSubject.asObservable();
  readonly pageSize = 10;

  private readonly allUsers$ = this.adminService.getUsers();
  private readonly filters$ = this.filterForm.valueChanges.pipe(startWith(this.filterForm.value));

  private readonly filtered$ = combineLatest([this.allUsers$, this.filters$]).pipe(
    map(([users, filters]) => users.filter((user) => this.matchesFilters(user, filters as any)))
  );

  readonly paged$: Observable<PagedUsers> = combineLatest([this.filtered$, this.page$]).pipe(
    map(([users, page]) => {
      const start = (page - 1) * this.pageSize;
      return {
        total: users.length,
        items: users.slice(start, start + this.pageSize),
        page
      };
    })
  );

  readonly stats$ = this.allUsers$.pipe(
    map((users) => ({
      total: users.length,
      active: users.filter((u) => u.isActive !== false).length,
      byRole: {
        ADMIN: users.filter((u) => u.role === 'ADMIN').length,
        DOSEN: users.filter((u) => u.role === 'DOSEN').length,
        REVIEWER: users.filter((u) => u.role === 'REVIEWER').length,
        WAREK1: users.filter((u) => u.role === 'WAREK1').length,
        WAREK2: users.filter((u) => u.role === 'WAREK2').length
      }
    }))
  );

  selectedUsers = new Set<string>();
  Math = Math; // Make Math available in template

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private matchesFilters(user: User, filters: any): boolean {
    if (filters.search) {
      const search = filters.search.toLowerCase();
      const matchesSearch =
        user.name.toLowerCase().includes(search) ||
        user.nidn.toLowerCase().includes(search) ||
        user.email?.toLowerCase().includes(search) ||
        user.prodi.toLowerCase().includes(search);
      if (!matchesSearch) return false;
    }

    if (filters.role && filters.role !== '') {
      if (user.role !== filters.role) return false;
    }

    if (filters.isActive !== '') {
      const isActive = filters.isActive === 'true';
      if ((user.isActive !== false) !== isActive) return false;
    }

    return true;
  }

  changePage(page: number): void {
    this.pageSubject.next(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  createUser(): void {
    this.router.navigate(['/rmc/admin/users/new']);
  }

  editUser(userId: string): void {
    this.router.navigate(['/rmc/admin/users', userId, 'edit']);
  }

  viewUser(userId: string): void {
    this.router.navigate(['/rmc/admin/users', userId]);
  }

  async deleteUser(user: User): Promise<void> {
    const result = await Swal.fire({
      title: 'Hapus User?',
      html: `Apakah Anda yakin ingin menghapus user <strong>${user.name}</strong>?<br><small>Data yang dihapus tidak dapat dikembalikan.</small>`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#6c757d',
      confirmButtonText: 'Ya, Hapus!',
      cancelButtonText: 'Batal'
    });

    if (result.isConfirmed) {
      try {
        await this.adminService.deleteUser(user.id);
        Swal.fire('Terhapus!', 'User berhasil dihapus.', 'success');
      } catch (error) {
        Swal.fire('Error!', 'Gagal menghapus user.', 'error');
      }
    }
  }

  async toggleUserStatus(user: User): Promise<void> {
    const newStatus = !user.isActive;
    const action = newStatus ? 'mengaktifkan' : 'menonaktifkan';

    const result = await Swal.fire({
      title: `${newStatus ? 'Aktifkan' : 'Nonaktifkan'} User?`,
      text: `Apakah Anda yakin ingin ${action} ${user.name}?`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Ya',
      cancelButtonText: 'Batal'
    });

    if (result.isConfirmed) {
      try {
        await this.adminService.toggleUserStatus(user.id, newStatus);
        Swal.fire('Berhasil!', `User berhasil ${newStatus ? 'diaktifkan' : 'dinonaktifkan'}.`, 'success');
      } catch (error) {
        Swal.fire('Error!', `Gagal ${action} user.`, 'error');
      }
    }
  }

  toggleSelection(userId: string): void {
    if (this.selectedUsers.has(userId)) {
      this.selectedUsers.delete(userId);
    } else {
      this.selectedUsers.add(userId);
    }
  }

  toggleAllSelection(users: User[]): void {
    if (this.selectedUsers.size === users.length) {
      this.selectedUsers.clear();
    } else {
      users.forEach((user) => this.selectedUsers.add(user.id));
    }
  }

  async batchDelete(): Promise<void> {
    if (this.selectedUsers.size === 0) return;

    const result = await Swal.fire({
      title: 'Hapus Multiple Users?',
      text: `Apakah Anda yakin ingin menghapus ${this.selectedUsers.size} user(s)?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#6c757d',
      confirmButtonText: 'Ya, Hapus!',
      cancelButtonText: 'Batal'
    });

    if (result.isConfirmed) {
      try {
        await this.adminService.batchDeleteUsers(Array.from(this.selectedUsers));
        this.selectedUsers.clear();
        Swal.fire('Terhapus!', 'Users berhasil dihapus.', 'success');
      } catch (error) {
        Swal.fire('Error!', 'Gagal menghapus users.', 'error');
      }
    }
  }

  getRoleBadgeClass(role: Role): string {
    const badges: Record<Role, string> = {
      ADMIN: 'badge bg-danger',
      DOSEN: 'badge bg-primary',
      REVIEWER: 'badge bg-info',
      WAREK1: 'badge bg-success',
      WAREK2: 'badge bg-warning text-dark'
    };
    return badges[role] || 'badge bg-secondary';
  }

  getStatusBadgeClass(isActive: boolean | undefined): string {
    return isActive !== false ? 'badge bg-success' : 'badge bg-secondary';
  }

  resetFilters(): void {
    this.filterForm.reset({
      search: '',
      role: '',
      isActive: ''
    });
    this.pageSubject.next(1);
  }
}
