import { ChangeDetectionStrategy, Component, OnDestroy, inject } from '@angular/core';
import { Observable, Subject, switchMap } from 'rxjs';
import { map, takeUntil } from 'rxjs/operators';
import Swal from 'sweetalert2';
import { AuthStateService } from '../core/auth-state.service';
import { FirestoreService } from '../core/firestore.service';
import { AdminService } from '../core/admin.service';
import { Proposal } from '../core/types';

@Component({
  selector: 'app-approvals-w2',
  templateUrl: './approvals-w2.component.html',
  styleUrls: ['./approvals-w2.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ApprovalsW2Component implements OnDestroy {
  private readonly firestoreService = inject(FirestoreService);
  private readonly adminService = inject(AdminService);
  private readonly authState = inject(AuthStateService);
  private readonly destroy$ = new Subject<void>();
  private ownerMap: Record<string, string> = {};

  readonly proposals$: Observable<Proposal[]> = this.authState.currentUser$.pipe(
    switchMap((user) => this.firestoreService.getProposalsByRole('WAREK2', user.id)),
    map((proposals) => proposals.filter((proposal) => proposal.approvalViceRector1 && !proposal.approvalViceRector2))
  );

  constructor() {
    this.adminService.getUsers()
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
    
    try {
      await this.firestoreService.updateApproval(proposal.id, {
        approvalField: 'approvalViceRector2',
        approved: true,
        statusCode: 'S07'
      });
      await Swal.fire('Berhasil', 'Pencairan disetujui', 'success');
    } catch (error) {
      await Swal.fire('Error', 'Gagal menyetujui pencairan', 'error');
    }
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
    
    try {
      await this.firestoreService.updateApproval(proposal.id, {
        approvalField: 'approvalViceRector2',
        approved: false,
        statusCode: 'S03'
      });
      await Swal.fire('Berhasil', 'Pencairan ditolak', 'success');
    } catch (error) {
      await Swal.fire('Error', 'Gagal menolak pencairan', 'error');
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
