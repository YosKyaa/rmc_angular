import { ChangeDetectionStrategy, Component, OnDestroy, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { AuthStateService } from '../core/auth-state.service';
import { MockDbService } from '../core/mock-db.service';
import { Proposal, User } from '../core/types';

@Component({
  selector: 'app-proposal-form',
  templateUrl: './proposal-form.component.html',
  styleUrls: ['./proposal-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProposalFormComponent implements OnDestroy {
  private readonly fb = inject(FormBuilder);
  private readonly mockDb = inject(MockDbService);
  private readonly authState = inject(AuthStateService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly categories = this.mockDb.categories;
  readonly tktLevels = this.mockDb.tktLevels;
  readonly reviewers: User[] = [];
  readonly form = this.fb.nonNullable.group({
    title: ['', Validators.required],
    researchType: ['', Validators.required],
    topic: ['', Validators.required],
    category: [this.mockDb.categories[0], Validators.required],
    tkt: [this.mockDb.tktLevels[0], Validators.required],
    mainTarget: ['', Validators.required],
    requestedBudget: [0, [Validators.required, Validators.min(0)]],
    reviewerId: [''],
    notes: ['']
  });

  private readonly destroy$ = new Subject<void>();
  private currentProposal?: Proposal;

  constructor() {
    this.mockDb.users$
      .pipe(takeUntil(this.destroy$))
      .subscribe((users) => {
        this.reviewers.length = 0;
        this.reviewers.push(...users.filter((user) => user.role === 'REVIEWER'));
      });

    this.route.paramMap.pipe(takeUntil(this.destroy$)).subscribe((params) => {
      const proposalId = params.get('id');
      if (proposalId) {
        this.mockDb
          .getProposalById(proposalId)
          .pipe(takeUntil(this.destroy$))
          .subscribe((proposal) => {
            if (proposal) {
              this.currentProposal = proposal;
              this.form.patchValue({
                title: proposal.title,
                researchType: proposal.researchType,
                topic: proposal.topic,
                category: proposal.category,
                tkt: proposal.tkt,
                mainTarget: proposal.mainTarget,
                requestedBudget: proposal.funds.requested,
                reviewerId: proposal.reviewerId ?? '',
                notes: proposal.notes ?? ''
              });
            }
          });
      }
    });
  }

  get pageTitle(): string {
    return this.currentProposal ? 'Edit Proposal' : 'Buat Proposal Baru';
  }

  saveDraft(): void {
    this.persist(false);
  }

  submitProposal(): void {
    this.persist(true);
  }

  private persist(submit: boolean): void {
    const owner = this.authState.currentUser;
    const value = this.form.getRawValue();
    const payload: Partial<Proposal> = {
      id: this.currentProposal?.id,
      title: value.title,
      researchType: value.researchType,
      topic: value.topic,
      category: value.category,
      tkt: value.tkt,
      mainTarget: value.mainTarget,
      reviewerId: value.reviewerId || undefined,
      notes: value.notes,
      funds: { ...this.currentProposal?.funds, requested: value.requestedBudget }
    } as Partial<Proposal>;

    this.mockDb.saveDraft(payload, owner, submit);
    this.router.navigate(['/rmc/proposals']);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
