import { ChangeDetectionStrategy, Component, OnDestroy, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { AuthStateService } from '../core/auth-state.service';
import { MockDbService } from '../core/mock-db.service';
import { Proposal, User, ProposalStatusCode } from '../core/types';
import { FirestoreService } from '../core/firestore.service';


@Component({
  selector: 'app-proposal-form',
  templateUrl: './proposal-form.component.html',
  styleUrls: ['./proposal-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProposalFormComponent implements OnDestroy {
  private readonly fb = inject(FormBuilder);
  private readonly mockDb = inject(MockDbService);
  private readonly firestoreService = inject(FirestoreService);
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

  get isDosenRole(): boolean {
    return this.authState.currentRole === 'DOSEN';
  }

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
        this.firestoreService
          .getProposal(proposalId)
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

  private async persist(submit: boolean): Promise<void> {
    const owner = this.authState.currentUser;
    if (!owner) return;

    const value = this.form.getRawValue();
    const statusCode: ProposalStatusCode = submit ? 'S02' : 'S01'; // S02 = Submitted, S01 = Draft

    const commonData = {
      title: value.title,
      researchType: value.researchType,
      topic: value.topic,
      category: value.category,
      tkt: value.tkt,
      mainTarget: value.mainTarget,
      reviewerId: value.reviewerId || undefined,
      notes: value.notes,
      statusCode,
      funds: { ...this.currentProposal?.funds, requested: value.requestedBudget }
    };

    if (this.currentProposal) {
      // Update
      await this.firestoreService.updateProposal(this.currentProposal.id, commonData);
    } else {
      // Create
      // Initial defaults
      const newProposal: Partial<Proposal> = {
        ...commonData,
        userId: owner.id,
        prodi: owner.prodi, // Assuming user has prodi
        approvalReviewer: false,
        approvalViceRector1: false,
        approvalViceRector2: false,
        markAsRevised1: false,
        markAsRevised2: false,
        documents: {},
        flags: []
      };
      await this.firestoreService.addProposal(newProposal as any); // Type assertion for partial
    }

    this.router.navigate(['/rmc/proposals']);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
