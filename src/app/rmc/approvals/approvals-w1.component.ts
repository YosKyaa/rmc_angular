import { ChangeDetectionStrategy, Component, OnDestroy, inject } from '@angular/core';
import { Subject, Observable, switchMap } from 'rxjs';
import { map, takeUntil } from 'rxjs/operators';
import Swal from 'sweetalert2';
import { AuthStateService } from '../core/auth-state.service';
import { FirestoreService } from '../core/firestore.service';
import { AdminService } from '../core/admin.service';
import { Proposal, User } from '../core/types';

@Component({
  selector: 'app-approvals-w1',
  templateUrl: './approvals-w1.component.html',
  styleUrls: ['./approvals-w1.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ApprovalsW1Component implements OnDestroy {
  private readonly firestoreService = inject(FirestoreService);
  private readonly adminService = inject(AdminService);
  private readonly authState = inject(AuthStateService);
  private readonly destroy$ = new Subject<void>();
  private ownerMap: Record<string, string> = {};

  readonly proposals$: Observable<Proposal[]> = this.authState.currentUser$.pipe(
    switchMap((user) => this.firestoreService.getProposalsByRole('WAREK1', user.id)),
    map((proposals) => proposals.filter((proposal) => !proposal.approvalViceRector1))
  );

  constructor() {
    this.adminService.getUsers()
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
    
    try {
      await this.firestoreService.updateApproval(proposal.id, {
        approvalField: 'approvalViceRector1',
        approved: true,
        statusCode: 'S06'
      });
      await Swal.fire('Berhasil', 'Proposal disetujui', 'success');
    } catch (error) {
      await Swal.fire('Error', 'Gagal menyetujui proposal', 'error');
    }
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
    
    try {
      await this.firestoreService.updateApproval(proposal.id, {
        approvalField: 'approvalViceRector1',
        approved: false,
        statusCode: 'S03'
      });
      await Swal.fire('Berhasil', 'Proposal dikembalikan untuk revisi', 'success');
    } catch (error) {
      await Swal.fire('Error', 'Gagal menolak proposal', 'error');
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
