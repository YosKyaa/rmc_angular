import { ChangeDetectionStrategy, Component, OnDestroy, inject } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, Subject, combineLatest, switchMap, takeUntil } from 'rxjs';
import Swal from 'sweetalert2';
import { MockDbService } from '../core/mock-db.service';
import { Proposal, User } from '../core/types';

@Component({
  selector: 'app-review-detail',
  templateUrl: './review-detail.component.html',
  styleUrls: ['./review-detail.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ReviewDetailComponent implements OnDestroy {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly mockDb = inject(MockDbService);
  private readonly destroy$ = new Subject<void>();
  private currentProposal?: Proposal;
  private ownerName = '';

  readonly form = this.fb.nonNullable.group({
    reviewNotes: [''],
    markAsRevised1: [false],
    markAsRevised2: [false]
  });

  readonly proposal$: Observable<Proposal | undefined> = this.route.paramMap.pipe(
    switchMap((params) => this.mockDb.getProposalById(params.get('id') ?? ''))
  );

  constructor() {
    combineLatest([this.proposal$, this.mockDb.users$])
      .pipe(takeUntil(this.destroy$))
      .subscribe(([proposal, users]) => {
        this.currentProposal = proposal;
        if (proposal) {
          const owner = users.find((user) => user.id === proposal.userId);
          this.ownerName = owner?.name ?? 'Peneliti';
        }
      });
  }

  async requestRevision(): Promise<void> {
    if (!this.currentProposal) {
      return;
    }
    const result = await Swal.fire({
      title: 'Minta revisi?',
      text: `Kirim catatan revisi kepada ${this.ownerName}?`,
      icon: 'question',
      showCancelButton: true,
      cancelButtonText: 'Batal',
      confirmButtonText: 'Ya, minta revisi'
    });
    if (!result.isConfirmed) {
      return;
    }
    const value = this.form.getRawValue();
    this.mockDb.updateReview(this.currentProposal.id, {
      action: 'revision',
      notes: value.reviewNotes,
      markAsRevised1: value.markAsRevised1,
      markAsRevised2: value.markAsRevised2
    });
    this.router.navigate(['/rmc/review']);
  }

  async approveProposal(): Promise<void> {
    if (!this.currentProposal) {
      return;
    }
    const result = await Swal.fire({
      title: 'Setujui proposal?',
      text: `Konfirmasi bahwa proposal milik ${this.ownerName} siap ke tahap berikutnya`,
      icon: 'question',
      showCancelButton: true,
      cancelButtonText: 'Tinjau lagi',
      confirmButtonText: 'Ya, setujui'
    });
    if (!result.isConfirmed) {
      return;
    }
    const value = this.form.getRawValue();
    this.mockDb.updateReview(this.currentProposal.id, {
      action: 'approve',
      notes: value.reviewNotes,
      markAsRevised1: false,
      markAsRevised2: false
    });
    this.router.navigate(['/rmc/review']);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
