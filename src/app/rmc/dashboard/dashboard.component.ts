import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { AuthStateService } from '../core/auth-state.service';
import { MockDbService } from '../core/mock-db.service';

interface DashboardSummary {
  total: number;
  pendingReview: number;
  needRevision: number;
  readyToDisburse: number;
}

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DashboardComponent {
  private readonly authState = inject(AuthStateService);
  private readonly mockDb = inject(MockDbService);

  readonly userName$ = this.authState.currentUser$.pipe(map((user) => user.name));
  readonly summary$: Observable<DashboardSummary> = this.mockDb.proposals$.pipe(
    map((proposals) => ({
      total: proposals.length,
      pendingReview: proposals.filter((p) => p.statusCode === 'S02').length,
      needRevision: proposals.filter((p) => p.statusCode === 'S03').length,
      readyToDisburse: proposals.filter((p) => ['S07', 'S08'].includes(p.statusCode)).length
    }))
  );

  summaryCards(summary: DashboardSummary) {
    return [
      { label: 'Total Pengajuan', value: summary.total, caption: 'Semua status' },
      { label: 'Menunggu Review', value: summary.pendingReview, caption: 'Status S02' },
      { label: 'Butuh Revisi', value: summary.needRevision, caption: 'Status S03' },
      { label: 'Proses Dana', value: summary.readyToDisburse, caption: 'Status S07-S08' }
    ];
  }
}
