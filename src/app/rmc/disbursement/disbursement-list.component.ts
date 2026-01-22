import { ChangeDetectionStrategy, Component, OnDestroy, inject } from '@angular/core';
import { Observable, Subject, combineLatest, map, switchMap, takeUntil } from 'rxjs';
import Swal from 'sweetalert2';
import { AuthStateService } from '../core/auth-state.service';
import { FirestoreService } from '../core/firestore.service';
import { BankInfo, Proposal } from '../core/types';

interface BankFormState {
  bankName: BankInfo['bankName'];
  accountName: string;
  accountNumber: string;
}

@Component({
  selector: 'app-disbursement-list',
  templateUrl: './disbursement-list.component.html',
  styleUrls: ['./disbursement-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DisbursementListComponent implements OnDestroy {
  private readonly firestoreService = inject(FirestoreService);
  private readonly authState = inject(AuthStateService);

  readonly banks: BankInfo['bankName'][] = ['BCA', 'Mandiri', 'BNI', 'BRI', 'BSI', 'BTN'];
  readonly proposals$: Observable<Proposal[]>;
  readonly bankForms: Record<string, BankFormState> = {};
  private readonly destroy$ = new Subject<void>();

  constructor() {
    this.proposals$ = combineLatest([this.authState.currentRole$, this.authState.currentUser$]).pipe(
      switchMap(([role, user]) => this.firestoreService.getProposalsByRole(role, user.id)),
      map((proposals) => proposals.filter((proposal) => ['S07', 'S08'].includes(proposal.statusCode)))
    );

    this.proposals$.pipe(takeUntil(this.destroy$)).subscribe((proposals) => {
      proposals.forEach((proposal) => {
        if (!this.bankForms[proposal.id]) {
          this.bankForms[proposal.id] = {
            bankName: proposal.funds.bank?.bankName ?? this.banks[0],
            accountName: proposal.funds.bank?.accountName ?? '',
            accountNumber: proposal.funds.bank?.accountNumber ?? ''
          };
        }
      });
    });
  }

  async markDisbursed(proposalId: string): Promise<void> {
    const form = this.bankForms[proposalId];
    if (!form) {
      return;
    }
    
    try {
      await this.firestoreService.updateDisbursement(proposalId, {
        bank: {
          bankName: form.bankName,
          accountName: form.accountName,
          accountNumber: form.accountNumber
        },
        statusCode: 'S08'
      });
      await Swal.fire('Berhasil', 'Dana berhasil dicairkan', 'success');
    } catch (error) {
      await Swal.fire('Error', 'Gagal mencairkan dana', 'error');
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
