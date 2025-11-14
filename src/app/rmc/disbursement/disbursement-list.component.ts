import { ChangeDetectionStrategy, Component, OnDestroy, inject } from '@angular/core';
import { Observable, Subject, combineLatest, map, switchMap, takeUntil } from 'rxjs';
import { AuthStateService } from '../core/auth-state.service';
import { MockDbService } from '../core/mock-db.service';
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
  private readonly mockDb = inject(MockDbService);
  private readonly authState = inject(AuthStateService);

  readonly banks = this.mockDb.banks;
  readonly proposals$: Observable<Proposal[]>;
  readonly bankForms: Record<string, BankFormState> = {};
  private readonly destroy$ = new Subject<void>();

  constructor() {
    this.proposals$ = combineLatest([this.authState.currentRole$, this.authState.currentUser$]).pipe(
      switchMap(([role, user]) => this.mockDb.getProposalsByRole(role, user.id)),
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

  markDisbursed(proposalId: string): void {
    const form = this.bankForms[proposalId];
    if (!form) {
      return;
    }
    this.mockDb.updateDisbursement({
      proposalId,
      bank: {
        bankName: form.bankName,
        accountName: form.accountName,
        accountNumber: form.accountNumber
      },
      statusCode: 'S08'
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
