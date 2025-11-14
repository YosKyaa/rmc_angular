import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Observable, combineLatest, map, switchMap } from 'rxjs';
import { AuthStateService } from '../core/auth-state.service';
import { MockDbService } from '../core/mock-db.service';
import { Proposal } from '../core/types';

@Component({
  selector: 'app-final-report',
  templateUrl: './final-report.component.html',
  styleUrls: ['./final-report.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FinalReportComponent {
  private readonly fb = inject(FormBuilder);
  private readonly mockDb = inject(MockDbService);
  private readonly authState = inject(AuthStateService);

  readonly role$ = this.authState.currentRole$;
  readonly proposals$: Observable<Proposal[]> = combineLatest([
    this.role$,
    this.authState.currentUser$
  ]).pipe(
    switchMap(([role, user]) => this.mockDb.getProposalsByRole(role, user.id)),
    map((proposals) => proposals.filter((proposal) => ['S09', 'S10', 'S11', 'S12', 'S13'].includes(proposal.statusCode)))
  );

  readonly form = this.fb.nonNullable.group({
    proposalId: ['', Validators.required],
    fileName: ['', Validators.required]
  });

  upload(): void {
    const value = this.form.getRawValue();
    this.mockDb.uploadFinalReport({ proposalId: value.proposalId, fileName: value.fileName });
    this.form.patchValue({ fileName: '' });
  }

  complete(proposalId: string): void {
    this.mockDb.completeProposal(proposalId);
  }
}
