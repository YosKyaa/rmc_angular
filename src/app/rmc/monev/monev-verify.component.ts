import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Observable, combineLatest, map, switchMap } from 'rxjs';
import { AuthStateService } from '../core/auth-state.service';
import { MockDbService } from '../core/mock-db.service';
import { Proposal } from '../core/types';

@Component({
  selector: 'app-monev-verify',
  templateUrl: './monev-verify.component.html',
  styleUrls: ['./monev-verify.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MonevVerifyComponent {
  private readonly mockDb = inject(MockDbService);
  private readonly authState = inject(AuthStateService);

  readonly commentMap: Record<string, string> = {};
  readonly proposals$: Observable<Proposal[]> = combineLatest([
    this.authState.currentRole$,
    this.authState.currentUser$
  ]).pipe(
    switchMap(([role, user]) => this.mockDb.getProposalsByRole(role, user.id)),
    map((proposals) => proposals.filter((proposal) => proposal.documents.Monev))
  );

  verify(proposalId: string): void {
    this.mockDb.verifyMonev(proposalId, this.commentMap[proposalId] ?? '');
    this.commentMap[proposalId] = '';
  }
}
