import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, combineLatest, map, switchMap } from 'rxjs';
import { AuthStateService } from '../core/auth-state.service';
import { MockDbService } from '../core/mock-db.service';
import { FirestoreService } from '../core/firestore.service';
import { DocumentType, Proposal, Role, User } from '../core/types';
import Swal from 'sweetalert2';

interface ProposalViewModel {
  proposal: Proposal;
  role: Role;
  owner?: User;
  reviewer?: User;
  reviewers: User[];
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
  private readonly firestoreService = inject(FirestoreService);
  private readonly authState = inject(AuthStateService);

  selectedReviewerId: string = '';

  readonly vm$: Observable<ProposalViewModel | null> = combineLatest([
    this.route.paramMap.pipe(
      switchMap((params) => this.firestoreService.getProposal(params.get('id') ?? '')),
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
      const reviewers = users.filter((user) => user.role === 'REVIEWER');
      
      // Set selected reviewer if already assigned
      if (proposal.reviewerId && !this.selectedReviewerId) {
        this.selectedReviewerId = proposal.reviewerId;
      }
      
      return {
        proposal,
        role,
        owner: users.find((user) => user.id === proposal.userId),
        reviewer: users.find((user) => user.id === proposal.reviewerId),
        reviewers,
        canEdit
      };
    })
  );

  canSendToReview(vm: ProposalViewModel): boolean {
    return vm.role === 'ADMIN' && vm.proposal.statusCode === 'S01';
  }

  canAssignReviewer(vm: ProposalViewModel): boolean {
    return vm.role === 'ADMIN' && vm.proposal.statusCode === 'S02';
  }

  async sendToReview(proposalId: string): Promise<void> {
    const result = await Swal.fire({
      title: 'Kirim ke Review?',
      text: 'Proposal akan berubah status menjadi Submitted (S02)',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Ya, Kirim',
      cancelButtonText: 'Batal'
    });

    if (result.isConfirmed) {
      await this.firestoreService.updateProposal(proposalId, { statusCode: 'S02' });
      await Swal.fire({
        title: 'Berhasil!',
        text: 'Proposal telah dikirim ke tahap review',
        icon: 'success',
        timer: 2000,
        showConfirmButton: false
      });
    }
  }

  async assignReviewer(proposalId: string): Promise<void> {
    if (!this.selectedReviewerId) {
      await Swal.fire({
        title: 'Pilih Reviewer',
        text: 'Silakan pilih reviewer terlebih dahulu',
        icon: 'warning'
      });
      return;
    }

    const result = await Swal.fire({
      title: 'Assign Reviewer?',
      text: 'Proposal akan di-assign ke reviewer yang dipilih',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Ya, Assign',
      cancelButtonText: 'Batal'
    });

    if (result.isConfirmed) {
      await this.firestoreService.assignReviewer(proposalId, this.selectedReviewerId);
      await Swal.fire({
        title: 'Berhasil!',
        text: 'Reviewer berhasil di-assign ke proposal ini',
        icon: 'success',
        timer: 2000,
        showConfirmButton: false
      });
    }
  }
}
