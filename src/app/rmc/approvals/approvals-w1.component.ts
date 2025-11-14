import { ChangeDetectionStrategy, Component, OnDestroy, inject } from '@angular/core';
import { Subject, Observable, switchMap } from 'rxjs';
import { map, takeUntil } from 'rxjs/operators';
import Swal from 'sweetalert2';
import { AuthStateService } from '../core/auth-state.service';
import { MockDbService } from '../core/mock-db.service';
import { Proposal, User } from '../core/types';

@Component({
  selector: 'app-approvals-w1',
  templateUrl: './approvals-w1.component.html',
  styleUrls: ['./approvals-w1.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ApprovalsW1Component implements OnDestroy {
  private readonly mockDb = inject(MockDbService);
  private readonly authState = inject(AuthStateService);
  private readonly destroy$ = new Subject<void>();
  private ownerMap: Record<string, string> = {};

  readonly proposals$: Observable<Proposal[]> = this.authState.currentUser$.pipe(
    switchMap((user) => this.mockDb.getProposalsByRole('WAREK1', user.id)),
    map((proposals) => proposals.filter((proposal) => !proposal.approvalViceRector1))
  );

  constructor() {
    this.mockDb.users$
      .pipe(takeUntil(this.destroy$))
      .subscribe((users) => (this.ownerMap = users.reduce<Record<string, string>>((acc, user) => ({ ...acc, [user.id]: user.name }), {})));
  }

  async approve(proposal: Proposal): Promise<void> {
    const result = await Swal.fire({
      title: 'Setujui Warek I?',
      text: `Teruskan proposal milik ${this.ownerMap[proposal.userId] ?? 'peneliti'} ke Warek II`,
      icon: 'question',
      showCancelButton: true,
      cancelButtonText: 'Batal',
      confirmButtonText: 'Setujui'
    });
    if (!result.isConfirmed) {
      return;
    }
    this.mockDb.updateApproval(proposal.id, {
      approvalField: 'approvalViceRector1',
      approved: true,
      statusCode: 'S06'
    });
  }

  async reject(proposal: Proposal): Promise<void> {
    const result = await Swal.fire({
      title: 'Tunda proposal?',
      text: `Kirim kembali proposal ${this.ownerMap[proposal.userId] ?? 'peneliti'} untuk revisi`,
      icon: 'warning',
      showCancelButton: true,
      cancelButtonText: 'Batal',
      confirmButtonText: 'Ya, tunda'
    });
    if (!result.isConfirmed) {
      return;
    }
    this.mockDb.updateApproval(proposal.id, {
      approvalField: 'approvalViceRector1',
      approved: false,
      statusCode: 'S03'
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
