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
