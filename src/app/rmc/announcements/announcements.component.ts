import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Observable, switchMap } from 'rxjs';
import { Announcement } from '../core/types';
import { AuthStateService } from '../core/auth-state.service';
import { MockDbService } from '../core/mock-db.service';

@Component({
  selector: 'app-announcements',
  templateUrl: './announcements.component.html',
  styleUrls: ['./announcements.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AnnouncementsComponent {
  private readonly authState = inject(AuthStateService);
  private readonly mockDb = inject(MockDbService);

  readonly role$ = this.authState.currentRole$;
  readonly announcements$: Observable<Announcement[]> = this.authState.currentRole$.pipe(
    switchMap((role) => this.mockDb.getAnnouncementsByRole(role))
  );
}
