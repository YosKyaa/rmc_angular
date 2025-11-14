import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, combineLatest, map, switchMap } from 'rxjs';
import { AuthStateService } from '../core/auth-state.service';
import { MockDbService } from '../core/mock-db.service';
import { DocumentType, Proposal, Role, User } from '../core/types';

interface ProposalViewModel {
  proposal: Proposal;
  role: Role;
  owner?: User;
  reviewer?: User;
  canEdit: boolean;
}

@Component({
  selector: 'app-proposal-detail',
  templateUrl: './proposal-detail.component.html',
  styleUrls: ['./proposal-detail.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProposalDetailComponent {
  readonly documentTypes = Object.values(DocumentType);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly mockDb = inject(MockDbService);
  private readonly authState = inject(AuthStateService);

  readonly vm$: Observable<ProposalViewModel | null> = combineLatest([
    this.route.paramMap.pipe(
      switchMap((params) => this.mockDb.getProposalById(params.get('id') ?? '')),
      map((proposal) => proposal ?? null)
    ),
    this.authState.currentRole$,
    this.authState.currentUser$,
    this.mockDb.users$
  ]).pipe(
    map(([proposal, role, currentUser, users]) => {
      if (!proposal) {
        return null;
      }
      const canEdit = role === 'DOSEN' && currentUser.id === proposal.userId && proposal.statusCode === 'S01';
      return {
        proposal,
        role,
        owner: users.find((user) => user.id === proposal.userId),
        reviewer: users.find((user) => user.id === proposal.reviewerId),
        canEdit
      };
    })
  );

  canSendToReview(vm: ProposalViewModel): boolean {
    return vm.role === 'ADMIN' && vm.proposal.statusCode === 'S01';
  }

  sendToReview(proposalId: string): void {
    this.mockDb.submitProposal(proposalId);
    this.router.navigate(['/rmc/review']);
  }
}
