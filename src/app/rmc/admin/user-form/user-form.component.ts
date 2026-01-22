import { ChangeDetectionStrategy, Component, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import Swal from 'sweetalert2';

import { AdminService } from '../../core/admin.service';
import { AuthStateService } from '../../core/auth-state.service';
import { User, Role, ROLE_OPTIONS, ROLE_PERMISSIONS, Permission } from '../../core/types';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule],
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UserFormComponent implements OnDestroy {
  private readonly fb = inject(FormBuilder);
  private readonly adminService = inject(AdminService);
  private readonly authState = inject(AuthStateService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  private readonly destroy$ = new Subject<void>();

  readonly roles = ROLE_OPTIONS;
  readonly allPermissions: Permission[] = [
    'view_proposals',
    'create_proposals',
    'edit_proposals',
    'delete_proposals',
    'review_proposals',
    'approve_proposals',
    'manage_users',
    'manage_roles',
    'view_reports',
    'manage_announcements',
    'manage_disbursement'
  ];

  isEditMode = false;
  userId?: string;
  isLoading = false;
  isSaving = false;

  userForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    nidn: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
    phone: ['', [Validators.pattern(/^(\+62|62|0)[0-9]{9,12}$/)]],
    prodi: ['', [Validators.required]],
    role: ['DOSEN' as Role, [Validators.required]],
    isActive: [true],
    permissions: this.fb.group({})
  });

  get permissionsGroup() {
    return this.userForm.get('permissions') as any;
  }

  constructor() {
    this.initializePermissions();
    this.loadUser();

    // Watch role changes to update permissions
    this.userForm
      .get('role')
      ?.valueChanges.pipe(takeUntil(this.destroy$))
      .subscribe((role) => {
        this.updatePermissionsForRole(role);
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private initializePermissions(): void {
    const permissionsGroup = this.userForm.get('permissions') as any;
    this.allPermissions.forEach((perm) => {
      permissionsGroup.addControl(perm, this.fb.control(false));
    });
  }

  private updatePermissionsForRole(role: Role): void {
    const defaultPerms = ROLE_PERMISSIONS[role] || [];
    const permissionsGroup = this.userForm.get('permissions') as any;

    this.allPermissions.forEach((perm) => {
      permissionsGroup.get(perm)?.setValue(defaultPerms.includes(perm));
    });
  }

  private async loadUser(): Promise<void> {
    this.userId = this.route.snapshot.paramMap.get('id') || undefined;

    if (this.userId) {
      this.isEditMode = true;
      this.isLoading = true;

      this.adminService
        .getUser(this.userId)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: (user) => {
            if (user) {
              this.userForm.patchValue({
                name: user.name,
                email: user.email,
                nidn: user.nidn,
                phone: user.phone,
                prodi: user.prodi,
                role: user.role,
                isActive: user.isActive !== false
              });

              // Set permissions
              if (user.permissions) {
                const permissionsGroup = this.userForm.get('permissions') as any;
                this.allPermissions.forEach((perm) => {
                  permissionsGroup.get(perm)?.setValue(user.permissions?.[perm] === true);
                });
              }
            }
            this.isLoading = false;
          },
          error: (error) => {
            console.error('Error loading user:', error);
            Swal.fire('Error', 'Gagal memuat data user', 'error');
            this.router.navigate(['/rmc/admin/users']);
            this.isLoading = false;
          }
        });
    }
  }

  async onSubmit(): Promise<void> {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      Swal.fire('Validasi Gagal', 'Mohon lengkapi semua field yang wajib diisi', 'warning');
      return;
    }

    const formValue = this.userForm.getRawValue();

    // Build permissions object
    const permissions: Record<string, boolean> = {};
    this.allPermissions.forEach((perm) => {
      const permValue = (formValue.permissions as any)[perm];
      permissions[perm] = permValue === true;
    });

    const userData: any = {
      name: formValue.name,
      email: formValue.email,
      nidn: formValue.nidn,
      phone: formValue.phone,
      prodi: formValue.prodi,
      role: formValue.role,
      isActive: formValue.isActive,
      permissions
    };

    // Check for duplicate email/NIDN
    const exists = await this.adminService.checkUserExists(
      formValue.email,
      formValue.nidn,
      this.isEditMode ? this.userId : undefined
    );

    if (exists) {
      Swal.fire('Error', 'Email atau NIDN sudah digunakan oleh user lain', 'error');
      return;
    }

    this.isSaving = true;

    try {
      const currentUser = await this.authState.currentUser$.toPromise();

      if (this.isEditMode && this.userId) {
        await this.adminService.updateUser(this.userId, userData);
        Swal.fire('Berhasil!', 'User berhasil diupdate', 'success');
      } else {
        await this.adminService.createUser(userData, currentUser?.id || 'system');
        Swal.fire('Berhasil!', 'User berhasil dibuat', 'success');
      }

      this.router.navigate(['/rmc/admin/users']);
    } catch (error) {
      console.error('Error saving user:', error);
      Swal.fire('Error', 'Gagal menyimpan user', 'error');
    } finally {
      this.isSaving = false;
    }
  }

  cancel(): void {
    this.router.navigate(['/rmc/admin/users']);
  }

  getPermissionLabel(permission: Permission): string {
    const labels: Record<Permission, string> = {
      view_proposals: 'Lihat Proposal',
      create_proposals: 'Buat Proposal',
      edit_proposals: 'Edit Proposal',
      delete_proposals: 'Hapus Proposal',
      review_proposals: 'Review Proposal',
      approve_proposals: 'Approve Proposal',
      manage_users: 'Kelola Users',
      manage_roles: 'Kelola Roles',
      view_reports: 'Lihat Laporan',
      manage_announcements: 'Kelola Pengumuman',
      manage_disbursement: 'Kelola Pencairan Dana'
    };
    return labels[permission] || permission;
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.userForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  getErrorMessage(fieldName: string): string {
    const field = this.userForm.get(fieldName);
    if (!field || !field.errors) return '';

    if (field.errors['required']) return 'Field ini wajib diisi';
    if (field.errors['email']) return 'Format email tidak valid';
    if (field.errors['minlength']) return `Minimal ${field.errors['minlength'].requiredLength} karakter`;
    if (field.errors['pattern']) {
      if (fieldName === 'nidn') return 'NIDN harus 10 digit angka';
      if (fieldName === 'phone') return 'Format nomor telepon tidak valid (contoh: 081234567890)';
    }

    return 'Input tidak valid';
  }
}
