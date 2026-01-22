import { ChangeDetectionStrategy, Component, OnDestroy, inject } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import {
  BehaviorSubject,
  Observable,
  Subject,
  combineLatest,
  map,
  startWith,
  switchMap,
  takeUntil
} from 'rxjs';
import { AuthStateService } from '../core/auth-state.service';
import { MockDbService } from '../core/mock-db.service';
import { FirestoreService } from '../core/firestore.service';
import { Proposal, User } from '../core/types';

import Swal from 'sweetalert2';

interface PagedProposals {
  items: Proposal[];
  total: number;
  page: number;
}

@Component({
  selector: 'app-proposals-list',
  templateUrl: './proposals-list.component.html',
  styleUrls: ['./proposals-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProposalsListComponent implements OnDestroy {
  private readonly fb = inject(FormBuilder);
  private readonly mockDb = inject(MockDbService);
  private readonly firestoreService = inject(FirestoreService);
  private readonly authState = inject(AuthStateService);

  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly categories = this.mockDb.categories;
  readonly statuses = this.mockDb.statuses;
  readonly role$ = this.authState.currentRole$;
  readonly owners$: Observable<User[]> = this.mockDb.users$.pipe(
    map((users) => users.filter((user) => user.role === 'DOSEN'))
  );

  readonly filterForm = this.fb.nonNullable.group({
    search: [''],
    category: [''],
    status: [''],
    owner: ['']
  });

  private readonly destroy$ = new Subject<void>();
  private readonly prodiFilterSubject = new BehaviorSubject<string | null>(null);
  readonly activeProdi$ = this.prodiFilterSubject.asObservable();
  private readonly pageSubject = new BehaviorSubject(1);
  readonly page$ = this.pageSubject.asObservable();
  readonly pageSize = 6;
  private usersMap: Record<string, User> = {};

  private readonly scopedProposals$ = combineLatest([this.authState.currentRole$, this.authState.currentUser$]).pipe(
    switchMap(([role, user]) => this.firestoreService.getProposalsByRole(role, user.id))
  );

  private readonly filters$ = this.filterForm.valueChanges.pipe(startWith(this.filterForm.value));

  private readonly filtered$ = combineLatest([
    this.scopedProposals$,
    this.filters$,
    this.prodiFilterSubject.asObservable()
  ]).pipe(
    map(([proposals, filters, prodi]) =>
      proposals.filter((proposal) => this.matchesFilters(proposal, filters as any, prodi))
    )
  );

  readonly paged$: Observable<PagedProposals> = combineLatest([this.filtered$, this.page$]).pipe(
    map(([proposals, page]) => {
      const start = (page - 1) * this.pageSize;
      return {
        total: proposals.length,
        items: proposals.slice(start, start + this.pageSize),
        page
      };
    })
  );

  private currentUser?: User;

  constructor() {
    this.route.queryParamMap.pipe(takeUntil(this.destroy$)).subscribe((params) => {
      const category = params.get('category');
      const prodi = params.get('prodi');
      if (category !== null) {
        this.filterForm.patchValue({ category }, { emitEvent: false });
      }
      this.prodiFilterSubject.next(prodi);
      this.resetPage();
    });

    this.filterForm.valueChanges.pipe(takeUntil(this.destroy$)).subscribe(() => this.resetPage());

    this.mockDb.users$.pipe(takeUntil(this.destroy$)).subscribe((users) => {
      this.usersMap = users.reduce<Record<string, User>>((acc, user) => {
        acc[user.id] = user;
        return acc;
      }, {});
    });

    this.authState.currentUser$.pipe(takeUntil(this.destroy$)).subscribe((user) => {
      this.currentUser = user;
    });
  }

  reviewerName(reviewerId?: string): string {
    if (!reviewerId) {
      return '-';
    }
    const reviewer = this.usersMap[reviewerId];
    return reviewer?.name ?? '-';
  }

  ownerName(userId: string): string {
    return this.usersMap[userId]?.name ?? '-';
  }

  canEdit(proposal: Proposal): boolean {
    return (
      this.authState.currentRole === 'DOSEN' &&
      this.currentUser?.id === proposal.userId &&
      proposal.statusCode === 'S01'
    );
  }

  async deleteDraft(proposal: Proposal): Promise<void> {
    if (!this.canEdit(proposal)) {
      return;
    }
    const result = await Swal.fire({
      title: 'Hapus draft?',
      text: 'Draft yang dihapus tidak dapat dikembalikan.',
      icon: 'warning',
      showCancelButton: true,
      cancelButtonText: 'Batal',
      confirmButtonText: 'Ya, hapus'
    });
    if (result.isConfirmed && this.currentUser) {
      this.firestoreService.deleteProposal(proposal.id);
    }
  }

  async confirmSubmit(proposal: Proposal): Promise<void> {
    if (!this.canEdit(proposal)) {
      return;
    }
    const result = await Swal.fire({
      title: 'Kirim proposal?',
      text: 'Pastikan isian sudah final. Proposal yang dikirim tidak dapat diedit kembali.',
      icon: 'question',
      showCancelButton: true,
      cancelButtonText: 'Periksa lagi',
      confirmButtonText: 'Ya, kirim'
    });
    if (result.isConfirmed) {
      await this.firestoreService.updateProposal(proposal.id, { statusCode: 'S02' });
      // this.mockDb.submitProposal(proposal.id); // Replaced
    }
  }

  matchesFilters(proposal: Proposal, filters: any, prodiFilter: string | null): boolean {
    const searchText = filters.search?.toLowerCase() ?? '';
    const matchesSearch =
      !searchText ||
      proposal.title.toLowerCase().includes(searchText) ||
      proposal.topic.toLowerCase().includes(searchText);

    const matchesCategory = !filters.category || proposal.category === filters.category;
    const matchesStatus = !filters.status || proposal.statusCode === filters.status;
    const matchesOwner = !filters.owner || proposal.userId === filters.owner;
    const matchesProdi = !prodiFilter || proposal.prodi === prodiFilter;

    return matchesSearch && matchesCategory && matchesStatus && matchesOwner && matchesProdi;
  }

  pagination(total: number): number[] {
    const totalPages = Math.max(1, Math.ceil(total / this.pageSize));
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  totalPages(total: number): number {
    return Math.max(1, Math.ceil(total / this.pageSize));
  }

  setPage(page: number, total: number): void {
    const totalPages = Math.max(1, Math.ceil(total / this.pageSize));
    const clipped = Math.min(Math.max(page, 1), totalPages);
    this.pageSubject.next(clipped);
  }

  clearProdiFilter(): void {
    this.prodiFilterSubject.next(null);
    this.router.navigate([], { relativeTo: this.route, queryParams: { prodi: null }, queryParamsHandling: 'merge' });
  }

  private resetPage(): void {
    this.pageSubject.next(1);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
