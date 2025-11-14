import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, switchMap } from 'rxjs';
import { map } from 'rxjs/operators';
import { AuthStateService } from '../core/auth-state.service';
import { MockDbService } from '../core/mock-db.service';
import { Proposal, User } from '../core/types';

interface ReviewQueueItem {
  proposal: Proposal;
  owner?: User;
}

@Component({
  selector: 'app-review-queue',
  templateUrl: './review-queue.component.html',
  styleUrls: ['./review-queue.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ReviewQueueComponent {
  private readonly authState = inject(AuthStateService);
  private readonly mockDb = inject(MockDbService);
  private readonly router = inject(Router);

  readonly queue$: Observable<ReviewQueueItem[]> = this.authState.currentUser$.pipe(
    switchMap((user) => this.mockDb.getProposalsByRole('REVIEWER', user.id)),
    switchMap((proposals) =>
      this.mockDb.users$.pipe(
        map((users) =>
          proposals.map((proposal) => ({
            proposal,
            owner: users.find((user) => user.id === proposal.userId)
          }))
        )
      )
    )
  );

  openDetail(proposalId: string): void {
    this.router.navigate(['/rmc/review', proposalId]);
  }
}
