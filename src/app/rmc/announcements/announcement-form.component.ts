import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import Swal from 'sweetalert2';
import { MockDbService } from '../core/mock-db.service';
import { AuthStateService } from '../core/auth-state.service';
import { Role } from '../core/types';

@Component({
  selector: 'app-announcement-form',
  templateUrl: './announcement-form.component.html',
  styleUrls: ['./announcement-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AnnouncementFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly mockDb = inject(MockDbService);
  private readonly authState = inject(AuthStateService);

  readonly role$ = this.authState.currentRole$;
  readonly roles: (Role | 'ALL')[] = ['ALL', ...this.authState.availableRoles];

  readonly form = this.fb.nonNullable.group({
    title: ['', Validators.required],
    targetRole: ['ALL' as Role | 'ALL'],
    content: ['', Validators.required]
  });

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const value = this.form.getRawValue();
    this.mockDb.createAnnouncement({
      title: value.title,
      content: value.content,
      targetRoles: value.targetRole === 'ALL' ? ['ALL'] : [value.targetRole]
    });
    this.form.reset({ title: '', targetRole: 'ALL', content: '' });
    Swal.fire('Berhasil', 'Pengumuman baru dipublikasikan.', 'success');
  }
}
