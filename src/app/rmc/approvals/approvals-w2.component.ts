import { ChangeDetectionStrategy, Component, OnDestroy, inject } from '@angular/core';
import { Observable, Subject, switchMap } from 'rxjs';
import { map, takeUntil } from 'rxjs/operators';
import Swal from 'sweetalert2';
import { AuthStateService } from '../core/auth-state.service';
import { MockDbService } from '../core/mock-db.service';
import { Proposal } from '../core/types';

@Component({
  selector: 'app-approvals-w2',
  templateUrl: './approvals-w2.component.html',
  styleUrls: ['./approvals-w2.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ApprovalsW2Component implements OnDestroy {
  private readonly mockDb = inject(MockDbService);
  private readonly authState = inject(AuthStateService);
  private readonly destroy$ = new Subject<void>();
  private ownerMap: Record<string, string> = {};

  readonly proposals$: Observable<Proposal[]> = this.authState.currentUser$.pipe(
    switchMap((user) => this.mockDb.getProposalsByRole('WAREK2', user.id)),
    map((proposals) => proposals.filter((proposal) => proposal.approvalViceRector1 && !proposal.approvalViceRector2))
  );

  constructor() {
    this.mockDb.users$
      .pipe(takeUntil(this.destroy$))
      .subscribe(
        (users) =>
          (this.ownerMap = users.reduce<Record<string, string>>((acc, user) => ({ ...acc, [user.id]: user.name }), {}))
      );
  }

  async approve(proposal: Proposal): Promise<void> {
    const result = await Swal.fire({
      title: 'Setujui pencairan?',
      text: `Konfirmasi pencairan dana untuk ${this.ownerMap[proposal.userId] ?? 'peneliti'}`,
      icon: 'question',
      showCancelButton: true,
      cancelButtonText: 'Batal',
      confirmButtonText: 'Setujui'
    });
    if (!result.isConfirmed) {
      return;
    }
    this.mockDb.updateApproval(proposal.id, {
      approvalField: 'approvalViceRector2',
      approved: true,
      statusCode: 'S07'
    });
  }

  async reject(proposal: Proposal): Promise<void> {
    const result = await Swal.fire({
      title: 'Tolak pencairan?',
      text: `Kembalikan proposal ${this.ownerMap[proposal.userId] ?? 'peneliti'} untuk revisi.`,
      icon: 'warning',
      showCancelButton: true,
      cancelButtonText: 'Batal',
      confirmButtonText: 'Ya, tolak'
    });
    if (!result.isConfirmed) {
      return;
    }
    this.mockDb.updateApproval(proposal.id, {
      approvalField: 'approvalViceRector2',
      approved: false,
      statusCode: 'S03'
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
