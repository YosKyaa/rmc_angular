src/app/app.routes.ts
`$lang
import { Routes } from '@angular/router';
import { BaseComponent } from './views/layout/base/base.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: 'auth', loadChildren: () => import('./views/pages/auth/auth.routes')},
  {
    path: '',
    component: BaseComponent,
    canActivateChild: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadChildren: () => import('./views/pages/dashboard/dashboard.routes')
      },
      {
        path: 'apps',
        loadChildren: () => import('./views/pages/apps/apps.routes')
      },
      {
        path: 'ui-components',
        loadChildren: () => import('./views/pages/ui-components/ui-components.routes')
      },
      {
        path: 'advanced-ui',
        loadChildren: () => import('./views/pages/advanced-ui/advanced-ui.routes')
      },
      {
        path: 'forms',
        loadChildren: () => import('./views/pages/forms/forms.routes')
      },
      {
        path: 'charts',
        loadChildren: () => import('./views/pages/charts/charts.routes')
      },
      {
        path: 'tables',
        loadChildren: () => import('./views/pages/tables/tables.routes')
      },
      {
        path: 'icons',
        loadChildren: () => import('./views/pages/icons/icons.routes')
      },
      {
        path: 'general',
        loadChildren: () => import('./views/pages/general/general.routes')
      },
      {
        path: 'rmc',
        loadChildren: () => import('./rmc/rmc.module').then((m) => m.RmcModule)
      }
    ]
  },
  {
    path: 'error',
    loadComponent: () => import('./views/pages/error/error.component').then(c => c.ErrorComponent),
  },
  {
    path: 'error/:type',
    loadComponent: () => import('./views/pages/error/error.component').then(c => c.ErrorComponent)
  },
  { path: '**', redirectTo: 'error/404', pathMatch: 'full' }
];

`\n\nsrc/app/rmc/rmc-routing.module.ts
`$lang
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RmcShellComponent } from './layout/rmc-shell.component';
import { RoleGuard } from './core/role.guard';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AnnouncementsComponent } from './announcements/announcements.component';
import { ProposalsListComponent } from './proposals/proposals-list.component';
import { ProposalFormComponent } from './proposals/proposal-form.component';
import { ProposalDetailComponent } from './proposals/proposal-detail.component';
import { ReviewQueueComponent } from './review/review-queue.component';
import { ReviewDetailComponent } from './review/review-detail.component';
import { ApprovalsW1Component } from './approvals/approvals-w1.component';
import { ApprovalsW2Component } from './approvals/approvals-w2.component';
import { DisbursementListComponent } from './disbursement/disbursement-list.component';
import { MonevUploadComponent } from './monev/monev-upload.component';
import { MonevVerifyComponent } from './monev/monev-verify.component';
import { FinalReportComponent } from './reports/final-report.component';

const routes: Routes = [
  {
    path: '',
    component: RmcShellComponent,
    canActivateChild: [RoleGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        component: DashboardComponent,
        data: { roles: ['ADMIN', 'DOSEN', 'REVIEWER', 'WAREK1', 'WAREK2'] }
      },
      {
        path: 'pengumuman',
        component: AnnouncementsComponent,
        data: { roles: ['ADMIN', 'DOSEN', 'REVIEWER', 'WAREK1', 'WAREK2'] }
      },
      {
        path: 'proposals',
        component: ProposalsListComponent,
        data: { roles: ['ADMIN', 'DOSEN', 'REVIEWER', 'WAREK1', 'WAREK2'] }
      },
      {
        path: 'proposals/new',
        component: ProposalFormComponent,
        data: { roles: ['DOSEN'] }
      },
      {
        path: 'proposals/:id/edit',
        component: ProposalFormComponent,
        data: { roles: ['DOSEN'] }
      },
      {
        path: 'proposals/:id',
        component: ProposalDetailComponent,
        data: { roles: ['ADMIN', 'DOSEN', 'REVIEWER', 'WAREK1', 'WAREK2'] }
      },
      {
        path: 'review',
        component: ReviewQueueComponent,
        data: { roles: ['REVIEWER'] }
      },
      {
        path: 'review/:id',
        component: ReviewDetailComponent,
        data: { roles: ['REVIEWER'] }
      },
      {
        path: 'approvals/w1',
        component: ApprovalsW1Component,
        data: { roles: ['WAREK1'] }
      },
      {
        path: 'approvals/w2',
        component: ApprovalsW2Component,
        data: { roles: ['WAREK2'] }
      },
      {
        path: 'disbursement',
        component: DisbursementListComponent,
        data: { roles: ['ADMIN', 'WAREK1', 'WAREK2'] }
      },
      {
        path: 'monev/upload',
        component: MonevUploadComponent,
        data: { roles: ['DOSEN'] }
      },
      {
        path: 'monev/verify',
        component: MonevVerifyComponent,
        data: { roles: ['ADMIN'] }
      },
      {
        path: 'reports/final',
        component: FinalReportComponent,
        data: { roles: ['DOSEN', 'ADMIN'] }
      },
      { path: '**', redirectTo: 'dashboard' }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RmcRoutingModule {}

`\n\nsrc/app/rmc/rmc.module.ts
`$lang
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { RmcRoutingModule } from './rmc-routing.module';
import { RoleSwitcherComponent } from './layout/role-switcher.component';
import { RmcShellComponent } from './layout/rmc-shell.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ProgramStudyCardsComponent } from './dashboard/program-study-cards.component';
import { CategoryCardsComponent } from './dashboard/category-cards.component';
import { AnnouncementsComponent } from './announcements/announcements.component';
import { ProposalsListComponent } from './proposals/proposals-list.component';
import { ProposalFormComponent } from './proposals/proposal-form.component';
import { ProposalDetailComponent } from './proposals/proposal-detail.component';
import { ReviewQueueComponent } from './review/review-queue.component';
import { ReviewDetailComponent } from './review/review-detail.component';
import { ApprovalsW1Component } from './approvals/approvals-w1.component';
import { ApprovalsW2Component } from './approvals/approvals-w2.component';
import { DisbursementListComponent } from './disbursement/disbursement-list.component';
import { MonevUploadComponent } from './monev/monev-upload.component';
import { MonevVerifyComponent } from './monev/monev-verify.component';
import { FinalReportComponent } from './reports/final-report.component';
import { StatusBadgePipe } from './shared/pipes/status-badge.pipe';
import { StatusChipComponent } from './shared/components/status-chip.component';
import { FileBadgeComponent } from './shared/components/file-badge.component';

@NgModule({
  declarations: [
    RoleSwitcherComponent,
    RmcShellComponent,
    DashboardComponent,
    ProgramStudyCardsComponent,
    CategoryCardsComponent,
    AnnouncementsComponent,
    ProposalsListComponent,
    ProposalFormComponent,
    ProposalDetailComponent,
    ReviewQueueComponent,
    ReviewDetailComponent,
    ApprovalsW1Component,
    ApprovalsW2Component,
    DisbursementListComponent,
    MonevUploadComponent,
    MonevVerifyComponent,
    FinalReportComponent,
    StatusBadgePipe,
    StatusChipComponent,
    FileBadgeComponent
  ],
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule, RmcRoutingModule]
})
export class RmcModule {}

`\n\nsrc/app/rmc/core/types.ts
`$lang
import { Observable } from 'rxjs';

export type Role = 'ADMIN' | 'DOSEN' | 'REVIEWER' | 'WAREK1' | 'WAREK2';

export type ProposalStatusCode =
  | 'S01'
  | 'S02'
  | 'S03'
  | 'S04'
  | 'S05'
  | 'S06'
  | 'S07'
  | 'S08'
  | 'S09'
  | 'S10'
  | 'S11'
  | 'S12'
  | 'S13';

export type ResearchCategory =
  | 'Pangan'
  | 'Energi'
  | 'Kesehatan'
  | 'Transportasi'
  | 'Teknologi Informasi dan Komunikasi'
  | 'Pertahanan dan Keamanan'
  | 'Material Maju'
  | 'Kemaritiman'
  | 'Kebencanaan'
  | 'Sosial humaniora, seni budaya, pendidikan';

export type TktLevel = 'TKT1' | 'TKT2' | 'TKT3';

export type BankName = 'BCA' | 'Mandiri' | 'BNI' | 'BRI' | 'BSI' | 'BTN';

export enum DocumentType {
  Proposal = 'Proposal',
  LOA = 'LOA',
  BankReceipt = 'BankReceipt',
  Monev = 'Monev',
  FinalReport = 'FinalReport'
}

export interface DocumentAsset {
  type: DocumentType;
  fileName: string;
  uploadedAt: string;
  description?: string;
}

export interface BankInfo {
  bankName: BankName;
  accountName: string;
  accountNumber: string;
}

export interface User {
  id: string;
  name: string;
  role: Role;
  nidn: string;
  prodi: string;
  email?: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  publishDate: string;
  targetRoles: (Role | 'ALL')[];
  attachments?: string[];
}

export interface StatusMeta {
  code: ProposalStatusCode;
  label: string;
  order: number;
  description?: string;
}

export interface Proposal {
  id: string;
  title: string;
  userId: string;
  prodi: string;
  researchType: string;
  topic: string;
  category: ResearchCategory;
  tkt: TktLevel;
  mainTarget: string;
  statusCode: ProposalStatusCode;
  reviewerId?: string;
  reviewNotes?: string;
  funds: {
    requested: number;
    approved?: number;
    bank?: BankInfo;
    disbursedAt?: string;
  };
  approvalReviewer: boolean;
  approvalViceRector1: boolean;
  approvalViceRector2: boolean;
  markAsRevised1: boolean;
  markAsRevised2: boolean;
  documents: Partial<Record<DocumentType, DocumentAsset>>;
  monev?: {
    fileName?: string;
    comment?: string;
    verified?: boolean;
  };
  finalReport?: {
    fileName?: string;
    approved?: boolean;
  };
  notes?: string;
  flags?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ProposalFilter {
  search?: string;
  category?: ResearchCategory;
  status?: ProposalStatusCode;
  ownerId?: string;
}

export interface ProgramStudyAggregate {
  prodi: string;
  draftCount: number;
  submittedCount: number;
}

export interface CategoryAggregate {
  category: ResearchCategory;
  draftCount: number;
  submittedCount: number;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  message: string;
  createdAt: number;
}

export interface ReviewUpdatePayload {
  reviewNotes?: string;
  markAsRevised1?: boolean;
  markAsRevised2?: boolean;
  approvalReviewer?: boolean;
  statusCode?: ProposalStatusCode;
}

export interface ApprovalUpdatePayload {
  approvalField: 'approvalViceRector1' | 'approvalViceRector2';
  approved: boolean;
  statusCode?: ProposalStatusCode;
}

export interface DisbursementUpdatePayload {
  proposalId: string;
  bank: BankInfo;
  statusCode: ProposalStatusCode;
}

export interface UploadPayload {
  proposalId: string;
  fileName: string;
}

export interface ProposalDataSource {
  proposals$: Observable<Proposal[]>;
}

export const ROLE_OPTIONS: Role[] = ['ADMIN', 'DOSEN', 'REVIEWER', 'WAREK1', 'WAREK2'];

`\n\nsrc/app/rmc/core/status.constants.ts
`$lang
import { ProposalStatusCode, StatusMeta } from './types';

export const STATUS_LIST: StatusMeta[] = [
  { code: 'S01', label: 'Pengajuan', order: 1, description: 'Draft proposal sudah diajukan oleh dosen.' },
  { code: 'S02', label: 'Menunggu review', order: 2, description: 'Proposal sedang diantri untuk direview.' },
  { code: 'S03', label: 'Revisi', order: 3, description: 'Reviewer meminta revisi lanjutan.' },
  { code: 'S04', label: 'Pengajuan ditolak', order: 4, description: 'Proposal ditolak pada tahap review.' },
  { code: 'S05', label: 'Menunggu jadwal presentasi', order: 5, description: 'Menunggu sesi presentasi dengan reviewer.' },
  { code: 'S06', label: 'Presentasi', order: 6, description: 'Proposal sedang dalam tahap presentasi.' },
  { code: 'S07', label: 'Proses pencairan dana', order: 7, description: 'Sedang diproses oleh bagian keuangan.' },
  { code: 'S08', label: 'Dana sudah diterima', order: 8, description: 'Dana hibah sudah diterima peneliti.' },
  { code: 'S09', label: 'Monev (unggah kemajuan)', order: 9, description: 'Menunggu unggah laporan kemajuan.' },
  { code: 'S10', label: 'Verifikasi Monev', order: 10, description: 'Laporan kemajuan diverifikasi admin.' },
  { code: 'S11', label: 'Finalisasi Dana', order: 11, description: 'Administrasi dana tahap akhir.' },
  { code: 'S12', label: 'Laporan Akhir', order: 12, description: 'Menunggu unggah laporan akhir.' },
  { code: 'S13', label: 'Selesai', order: 13, description: 'Seluruh proses telah selesai.' }
];

export const STATUS_MAP: Record<ProposalStatusCode, StatusMeta> = STATUS_LIST.reduce(
  (acc, status) => ({ ...acc, [status.code]: status }),
  {} as Record<ProposalStatusCode, StatusMeta>
);

export type WorkflowAction =
  | 'submitDraft'
  | 'sendToReview'
  | 'requestRevision'
  | 'reject'
  | 'reviewApprove'
  | 'schedulePresentation'
  | 'startDisbursement'
  | 'confirmFundReceived'
  | 'uploadMonev'
  | 'verifyMonev'
  | 'finalizeFunds'
  | 'uploadFinalReport'
  | 'complete';

export function getStatusLabel(code: ProposalStatusCode): string {
  return STATUS_MAP[code]?.label ?? code;
}

export function nextStatusFor(action: WorkflowAction, current: ProposalStatusCode): ProposalStatusCode {
  switch (action) {
    case 'submitDraft':
      return 'S01';
    case 'sendToReview':
      return 'S02';
    case 'requestRevision':
      return 'S03';
    case 'reject':
      return 'S04';
    case 'reviewApprove':
      return current === 'S02' ? 'S05' : current;
    case 'schedulePresentation':
      return 'S06';
    case 'startDisbursement':
      return 'S07';
    case 'confirmFundReceived':
      return 'S08';
    case 'uploadMonev':
      return 'S09';
    case 'verifyMonev':
      return 'S10';
    case 'finalizeFunds':
      return 'S11';
    case 'uploadFinalReport':
      return 'S12';
    case 'complete':
      return 'S13';
    default:
      return current;
  }
}

`\n\nsrc/app/rmc/core/auth-state.service.ts
`$lang
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { ROLE_OPTIONS, Role, User } from './types';

const ROLE_DEMO_USERS: Record<Role, User> = {
  ADMIN: {
    id: 'USR-ADM-01',
    name: 'Admin RMC',
    role: 'ADMIN',
    nidn: '000000',
    prodi: 'Manajemen RMC'
  },
  DOSEN: {
    id: 'USR-DSN-01',
    name: 'Dr. Nadiya Wibowo',
    role: 'DOSEN',
    nidn: '0219078301',
    prodi: 'Teknik Informatika'
  },
  REVIEWER: {
    id: 'USR-RVW-01',
    name: 'Prof. Raka Pratama',
    role: 'REVIEWER',
    nidn: '0111223344',
    prodi: 'Teknik Elektro'
  },
  WAREK1: {
    id: 'USR-WR1-01',
    name: 'Warek I Akademik',
    role: 'WAREK1',
    nidn: '0999888777',
    prodi: 'Pimpinan'
  },
  WAREK2: {
    id: 'USR-WR2-01',
    name: 'Warek II Keuangan',
    role: 'WAREK2',
    nidn: '0888777666',
    prodi: 'Pimpinan'
  }
};

@Injectable({ providedIn: 'root' })
export class AuthStateService {
  private readonly currentRoleSubject = new BehaviorSubject<Role>('ADMIN');
  private readonly currentUserSubject = new BehaviorSubject<User>(ROLE_DEMO_USERS.ADMIN);

  readonly currentRole$ = this.currentRoleSubject.asObservable();
  readonly currentUser$ = this.currentUserSubject.asObservable();
  readonly availableRoles = ROLE_OPTIONS;

  impersonate(role: Role): void {
    const demoUser = ROLE_DEMO_USERS[role];
    this.currentRoleSubject.next(role);
    this.currentUserSubject.next(demoUser);
  }

  get currentRole(): Role {
    return this.currentRoleSubject.value;
  }

  get currentUser(): User {
    return this.currentUserSubject.value;
  }

  getRoleDisplay(role: Role): string {
    switch (role) {
      case 'ADMIN':
        return 'Administrator';
      case 'DOSEN':
        return 'Dosen';
      case 'REVIEWER':
        return 'Reviewer';
      case 'WAREK1':
        return 'Warek I';
      case 'WAREK2':
        return 'Warek II';
      default:
        return role;
    }
  }
}

`\n\nsrc/app/rmc/core/role.guard.ts
`$lang
import { Injectable } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivate,
  CanActivateChild,
  Router,
  RouterStateSnapshot
} from '@angular/router';
import { AuthStateService } from './auth-state.service';
import { Role } from './types';

@Injectable({ providedIn: 'root' })
export class RoleGuard implements CanActivate, CanActivateChild {
  constructor(private readonly authState: AuthStateService, private readonly router: Router) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    return this.verifyAccess(route) || this.redirect(state);
  }

  canActivateChild(childRoute: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    return this.verifyAccess(childRoute) || this.redirect(state);
  }

  private verifyAccess(route: ActivatedRouteSnapshot): boolean {
    const allowedRoles = route.data?.['roles'] as Role[] | undefined;
    if (!allowedRoles || allowedRoles.includes(this.authState.currentRole)) {
      return true;
    }
    return false;
  }

  private redirect(state: RouterStateSnapshot): false {
    this.router.navigate(['/error', '403'], { queryParams: { redirect: state.url } });
    return false;
  }
}

`\n\nsrc/app/rmc/core/mock-db.service.ts
`$lang
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, Subject, combineLatest, map } from 'rxjs';
import {
  Announcement,
  ApprovalUpdatePayload,
  CategoryAggregate,
  DisbursementUpdatePayload,
  DocumentType,
  ProgramStudyAggregate,
  Proposal,
  ProposalStatusCode,
  Role,
  ToastMessage,
  UploadPayload,
  User
} from './types';
import { STATUS_LIST, nextStatusFor } from './status.constants';

/**
 * Seed summary:
 * - Statuses S01â€“S13 mewakili tahapan pengajuan hibah internal dari pengajuan sampai selesai.
 * - Categories mengikuti 10 bidang prioritas nasional (Pangan s.d. SosHumâ€“Seniâ€“Pendidikan).
 * - Dummy proposals mencakup â‰¥6 entri dengan berbagai status, flags approval dan bank info sejak status â‰¥ S07.
 * - Dokumen mock mencakup proposal, LOA, bukti bank, monev, dan laporan akhir sesuai kebutuhan tahapan.
 */

const RESEARCH_CATEGORIES = [
  'Pangan',
  'Energi',
  'Kesehatan',
  'Transportasi',
  'Teknologi Informasi dan Komunikasi',
  'Pertahanan dan Keamanan',
  'Material Maju',
  'Kemaritiman',
  'Kebencanaan',
  'Sosial humaniora, seni budaya, pendidikan'
] as const;

const TKT_LEVELS = ['TKT1', 'TKT2', 'TKT3'] as const;

const BANK_LIST = ['BCA', 'Mandiri', 'BNI', 'BRI', 'BSI', 'BTN'] as const;

const USERS_SEED: User[] = [
  { id: 'USR-ADM-01', name: 'Admin RMC', role: 'ADMIN', nidn: '000000', prodi: 'Manajemen RMC' },
  { id: 'USR-DSN-01', name: 'Dr. Nadiya Wibowo', role: 'DOSEN', nidn: '0219078301', prodi: 'Teknik Informatika' },
  { id: 'USR-DSN-02', name: 'Ir. Dimas Raharjo', role: 'DOSEN', nidn: '0312345678', prodi: 'Teknik Elektro' },
  { id: 'USR-DSN-03', name: 'Dr. Sari Puspita', role: 'DOSEN', nidn: '0411223344', prodi: 'Teknik Sipil' },
  { id: 'USR-RVW-01', name: 'Prof. Raka Pratama', role: 'REVIEWER', nidn: '0111223344', prodi: 'Teknik Elektro' },
  { id: 'USR-RVW-02', name: 'Dr. Hana Santoso', role: 'REVIEWER', nidn: '0556677889', prodi: 'Teknik Industri' },
  { id: 'USR-WR1-01', name: 'Warek I Akademik', role: 'WAREK1', nidn: '0999888777', prodi: 'Pimpinan' },
  { id: 'USR-WR2-01', name: 'Warek II Keuangan', role: 'WAREK2', nidn: '0888777666', prodi: 'Pimpinan' }
];

const ANNOUNCEMENTS_SEED: Announcement[] = [
  {
    id: 'ANC-001',
    title: 'Pembukaan Hibah Riset Mandiri 2025',
    content:
      'Periode pengajuan proposal dibuka sampai 30 November 2025. Pastikan melengkapi seluruh dokumen sesuai pedoman.',
    publishDate: new Date().toISOString(),
    targetRoles: ['ALL']
  },
  {
    id: 'ANC-002',
    title: 'Workshop Penulisan Proposal',
    content: 'LPPM akan mengadakan workshop pada 15 November bagi dosen yang ingin memperkuat proposal.',
    publishDate: new Date().toISOString(),
    targetRoles: ['DOSEN', 'ADMIN']
  },
  {
    id: 'ANC-003',
    title: 'Pengingat Upload Monev',
    content: 'Tim monitoring mengingatkan agar unggah laporan kemajuan sebelum 20 Desember.',
    publishDate: new Date().toISOString(),
    targetRoles: ['DOSEN']
  }
];

const PROPOSALS_SEED: Proposal[] = [
  {
    id: 'PRP-001',
    title: 'Sistem Monitoring Udara Kampus Berbasis IoT',
    userId: 'USR-DSN-01',
    prodi: 'Teknik Informatika',
    researchType: 'Penelitian Terapan',
    topic: 'Pemanfaatan IoT untuk kualitas udara',
    category: 'Teknologi Informasi dan Komunikasi',
    tkt: 'TKT2',
    mainTarget: 'Prototype sensor dan dashboard',
    statusCode: 'S07',
    reviewerId: 'USR-RVW-01',
    reviewNotes: 'Validasi kalibrasi sensor sebelum demo.',
    funds: {
      requested: 120_000_000,
      approved: 100_000_000,
      bank: { bankName: 'BCA', accountName: 'Dr. Nadiya Wibowo', accountNumber: '1234567890' }
    },
    approvalReviewer: true,
    approvalViceRector1: true,
    approvalViceRector2: false,
    markAsRevised1: false,
    markAsRevised2: false,
    documents: {
      [DocumentType.Proposal]: {
        type: DocumentType.Proposal,
        fileName: 'proposal_iot_udara.pdf',
        uploadedAt: new Date().toISOString()
      },
      [DocumentType.LOA]: {
        type: DocumentType.LOA,
        fileName: 'loa_iot_udara.pdf',
        uploadedAt: new Date().toISOString()
      }
    },
    monev: { fileName: '', comment: '', verified: false },
    finalReport: { fileName: '', approved: false },
    notes: 'Menunggu konfirmasi Warek II.',
    flags: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'PRP-002',
    title: 'Optimasi Turbin Angin Skala Mikro',
    userId: 'USR-DSN-02',
    prodi: 'Teknik Elektro',
    researchType: 'Penelitian Dasar',
    topic: 'Energi terbarukan kampus',
    category: 'Energi',
    tkt: 'TKT1',
    mainTarget: 'Model konseptual turbin',
    statusCode: 'S02',
    reviewerId: 'USR-RVW-02',
    reviewNotes: '',
    funds: { requested: 95_000_000 },
    approvalReviewer: false,
    approvalViceRector1: false,
    approvalViceRector2: false,
    markAsRevised1: false,
    markAsRevised2: false,
    documents: {
      [DocumentType.Proposal]: {
        type: DocumentType.Proposal,
        fileName: 'proposal_turbin_angin.pdf',
        uploadedAt: new Date().toISOString()
      }
    },
    monev: {},
    finalReport: {},
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'PRP-003',
    title: 'Beton Ringan untuk Infrastruktur Hijau',
    userId: 'USR-DSN-03',
    prodi: 'Teknik Sipil',
    researchType: 'Penelitian Terapan',
    topic: 'Material konstruksi ramah lingkungan',
    category: 'Material Maju',
    tkt: 'TKT3',
    mainTarget: 'Uji beban laboratorium',
    statusCode: 'S03',
    reviewerId: 'USR-RVW-01',
    reviewNotes: 'Lengkapi data uji tekan sampel B.',
    funds: { requested: 150_000_000 },
    approvalReviewer: false,
    approvalViceRector1: false,
    approvalViceRector2: false,
    markAsRevised1: true,
    markAsRevised2: false,
    documents: {
      [DocumentType.Proposal]: {
        type: DocumentType.Proposal,
        fileName: 'proposal_beton_ringan.pdf',
        uploadedAt: new Date().toISOString()
      }
    },
    monev: {},
    finalReport: {},
    notes: 'Revisi tahap 1 sedang disiapkan.',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'PRP-004',
    title: 'Klaster Smart Farming Hidroponik',
    userId: 'USR-DSN-01',
    prodi: 'Teknik Informatika',
    researchType: 'Penelitian Terapan',
    topic: 'IoT untuk pertanian',
    category: 'Pangan',
    tkt: 'TKT3',
    mainTarget: 'Implementasi pilot greenhouse',
    statusCode: 'S08',
    reviewerId: 'USR-RVW-02',
    reviewNotes: 'Deliverable cocok untuk showcase Warek.',
    funds: {
      requested: 130_000_000,
      approved: 130_000_000,
      bank: { bankName: 'Mandiri', accountName: 'Dr. Nadiya Wibowo', accountNumber: '9988776655' },
      disbursedAt: new Date().toISOString()
    },
    approvalReviewer: true,
    approvalViceRector1: true,
    approvalViceRector2: true,
    markAsRevised1: false,
    markAsRevised2: false,
    documents: {
      [DocumentType.Proposal]: {
        type: DocumentType.Proposal,
        fileName: 'proposal_smart_farming.pdf',
        uploadedAt: new Date().toISOString()
      },
      [DocumentType.BankReceipt]: {
        type: DocumentType.BankReceipt,
        fileName: 'bukti_transfer_farming.pdf',
        uploadedAt: new Date().toISOString()
      }
    },
    monev: { fileName: 'monev_smart_farming.pdf', comment: 'Sedang ditinjau', verified: false },
    finalReport: {},
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'PRP-005',
    title: 'Platform Prediksi Bencana Hidrometeorologi',
    userId: 'USR-DSN-02',
    prodi: 'Teknik Elektro',
    researchType: 'Penelitian Terapan',
    topic: 'AI untuk kebencanaan',
    category: 'Kebencanaan',
    tkt: 'TKT2',
    mainTarget: 'Model AI dengan dashboard publik',
    statusCode: 'S09',
    reviewerId: 'USR-RVW-01',
    reviewNotes: 'Siapkan dataset validasi tambahan.',
    funds: {
      requested: 160_000_000,
      approved: 140_000_000,
      bank: { bankName: 'BNI', accountName: 'Ir. Dimas Raharjo', accountNumber: '5566778899' },
      disbursedAt: new Date().toISOString()
    },
    approvalReviewer: true,
    approvalViceRector1: true,
    approvalViceRector2: true,
    markAsRevised1: false,
    markAsRevised2: false,
    documents: {
      [DocumentType.Proposal]: {
        type: DocumentType.Proposal,
        fileName: 'proposal_prediksi_bencana.pdf',
        uploadedAt: new Date().toISOString()
      },
      [DocumentType.Monev]: {
        type: DocumentType.Monev,
        fileName: 'monev_prediksi_bencana.pdf',
        uploadedAt: new Date().toISOString()
      }
    },
    monev: { fileName: 'monev_prediksi_bencana.pdf', comment: 'Perlu bukti foto lapangan', verified: false },
    finalReport: {},
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'PRP-006',
    title: 'Pengembangan Drone Logistik Kampus',
    userId: 'USR-DSN-03',
    prodi: 'Teknik Sipil',
    researchType: 'Penelitian Dasar',
    topic: 'Transportasi otonom',
    category: 'Transportasi',
    tkt: 'TKT1',
    mainTarget: 'Proof of concept drone',
    statusCode: 'S05',
    reviewerId: 'USR-RVW-02',
    reviewNotes: 'Siapkan agenda presentasi awal Desember.',
    funds: { requested: 110_000_000 },
    approvalReviewer: true,
    approvalViceRector1: false,
    approvalViceRector2: false,
    markAsRevised1: false,
    markAsRevised2: false,
    documents: {
      [DocumentType.Proposal]: {
        type: DocumentType.Proposal,
        fileName: 'proposal_drone_logistik.pdf',
        uploadedAt: new Date().toISOString()
      }
    },
    monev: {},
    finalReport: {},
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'PRP-007',
    title: 'Digitalisasi Arsip Kebudayaan Lokal',
    userId: 'USR-DSN-01',
    prodi: 'Teknik Informatika',
    researchType: 'Penelitian Dasar',
    topic: 'Pelestarian budaya',
    category: 'Sosial humaniora, seni budaya, pendidikan',
    tkt: 'TKT1',
    mainTarget: 'Repositori daring',
    statusCode: 'S12',
    reviewerId: 'USR-RVW-01',
    reviewNotes: 'Lengkapi metadata koleksi batch 3.',
    funds: {
      requested: 80_000_000,
      approved: 75_000_000,
      bank: { bankName: 'BRI', accountName: 'Dr. Nadiya Wibowo', accountNumber: '4455667788' },
      disbursedAt: new Date().toISOString()
    },
    approvalReviewer: true,
    approvalViceRector1: true,
    approvalViceRector2: true,
    markAsRevised1: false,
    markAsRevised2: false,
    documents: {
      [DocumentType.Proposal]: {
        type: DocumentType.Proposal,
        fileName: 'proposal_digitalisasi_budaya.pdf',
        uploadedAt: new Date().toISOString()
      },
      [DocumentType.FinalReport]: {
        type: DocumentType.FinalReport,
        fileName: 'laporan_akhir_budaya.pdf',
        uploadedAt: new Date().toISOString()
      }
    },
    finalReport: { fileName: 'laporan_akhir_budaya.pdf', approved: false },
    monev: { fileName: 'monev_budaya.pdf', comment: 'Sudah diverifikasi', verified: true },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'PRP-008',
    title: 'Kajian Rantai Pasok Pangan Kampus',
    userId: 'USR-DSN-02',
    prodi: 'Teknik Elektro',
    researchType: 'Penelitian Dasar',
    topic: 'Efisiensi logistik pangan',
    category: 'Pangan',
    tkt: 'TKT1',
    mainTarget: 'Whitepaper rekomendasi',
    statusCode: 'S01',
    reviewerId: undefined,
    reviewNotes: '',
    funds: { requested: 60_000_000 },
    approvalReviewer: false,
    approvalViceRector1: false,
    approvalViceRector2: false,
    markAsRevised1: false,
    markAsRevised2: false,
    documents: {},
    monev: {},
    finalReport: {},
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

@Injectable({ providedIn: 'root' })
export class MockDbService {
  readonly statuses = STATUS_LIST;
  readonly categories = [...RESEARCH_CATEGORIES];
  readonly tktLevels = [...TKT_LEVELS];
  readonly banks = [...BANK_LIST];
  private readonly statusOrderMap = new Map(STATUS_LIST.map((meta) => [meta.code, meta.order]));

  private readonly announcementsSubject = new BehaviorSubject<Announcement[]>(ANNOUNCEMENTS_SEED);
  private readonly proposalsSubject = new BehaviorSubject<Proposal[]>(PROPOSALS_SEED);
  private readonly usersSubject = new BehaviorSubject<User[]>(USERS_SEED);
  private readonly toastSubject = new Subject<ToastMessage>();

  readonly announcements$ = this.announcementsSubject.asObservable();
  readonly proposals$ = this.proposalsSubject.asObservable();
  readonly users$ = this.usersSubject.asObservable();
  readonly toast$ = this.toastSubject.asObservable();

  getStatusMeta(code: ProposalStatusCode) {
    return this.statuses.find((s) => s.code === code);
  }

  getAnnouncementsByRole(role: Role): Observable<Announcement[]> {
    return this.announcements$.pipe(
      map((items) =>
        items.filter(
          (item) => item.targetRoles.includes('ALL') || item.targetRoles.includes(role)
        )
      )
    );
  }

  getProposalById(id: string): Observable<Proposal | undefined> {
    return this.proposals$.pipe(map((items) => items.find((proposal) => proposal.id === id)));
  }

  getProgramStudyAggregate(): Observable<ProgramStudyAggregate[]> {
    return combineLatest([this.proposals$, this.users$]).pipe(
      map(([proposals, users]) => {
        const prodiSet = Array.from(new Set(users.filter((u) => u.role === 'DOSEN').map((u) => u.prodi)));
        return prodiSet.map((prodi) => {
          const owned = proposals.filter((p) => p.prodi === prodi);
          const draftCount = owned.filter((p) => p.statusCode === 'S01').length;
          const submittedCount = owned.filter((p) => p.statusCode !== 'S01').length;
          return { prodi, draftCount, submittedCount };
        });
      })
    );
  }

  getCategoryAggregate(): Observable<CategoryAggregate[]> {
    return this.proposals$.pipe(
      map((proposals) =>
        this.categories.map((category) => {
          const grouped = proposals.filter((p) => p.category === category);
          const draftCount = grouped.filter((p) => p.statusCode === 'S01').length;
          const submittedCount = grouped.filter((p) => p.statusCode !== 'S01').length;
          return { category, draftCount, submittedCount };
        })
      )
    );
  }

  getProposalsByRole(role: Role, ownerId?: string): Observable<Proposal[]> {
    return this.proposals$.pipe(
      map((proposals) => this.filterByRole(proposals, role, ownerId))
    );
  }

  saveDraft(payload: Partial<Proposal>, owner: User, submit = false): void {
    const id = payload.id ?? this.generateProposalId();
    const base: Proposal = payload.id
      ? (this.proposalsSubject.value.find((p) => p.id === payload.id) as Proposal)
      : this.createEmptyProposal(owner, id);

    const merged: Proposal = {
      ...base,
      ...payload,
      prodi: owner.prodi,
      userId: owner.id,
      documents: payload.documents ?? base.documents,
      statusCode: submit ? nextStatusFor('submitDraft', base.statusCode) : base.statusCode,
      updatedAt: new Date().toISOString()
    };

    if (!payload.id) {
      merged.createdAt = new Date().toISOString();
    }

    const current = this.proposalsSubject.value;
    const existsIndex = current.findIndex((p) => p.id === id);
    if (existsIndex > -1) {
      current[existsIndex] = merged;
    } else {
      current.push(merged);
    }
    this.proposalsSubject.next([...current]);
    this.pushToast('success', submit ? 'Proposal berhasil diajukan.' : 'Draft berhasil disimpan.');
  }

  submitProposal(id: string): void {
    this.mutateProposal(id, (proposal) => {
      proposal.statusCode = nextStatusFor('sendToReview', proposal.statusCode);
      proposal.updatedAt = new Date().toISOString();
      return proposal;
    });
    this.pushToast('success', 'Proposal dikirim ke reviewer.');
  }

  updateReview(
    proposalId: string,
    payload: { action: 'approve' | 'revision'; notes: string; markAsRevised1?: boolean; markAsRevised2?: boolean }
  ): void {
    this.mutateProposal(proposalId, (proposal) => {
      proposal.reviewNotes = payload.notes;
      const isRevision = payload.action === 'revision';
      proposal.markAsRevised1 = payload.markAsRevised1 ?? isRevision;
      proposal.markAsRevised2 = payload.markAsRevised2 ?? false;
      proposal.approvalReviewer = !isRevision;
      proposal.statusCode = isRevision
        ? nextStatusFor('requestRevision', proposal.statusCode)
        : nextStatusFor('reviewApprove', proposal.statusCode);
      proposal.updatedAt = new Date().toISOString();
      return proposal;
    });
    this.pushToast(
      payload.action === 'revision' ? 'warning' : 'success',
      payload.action === 'revision' ? 'Revisi diminta ke peneliti.' : 'Proposal lolos review.'
    );
  }

  updateApproval(proposalId: string, payload: ApprovalUpdatePayload): void {
    this.mutateProposal(proposalId, (proposal) => {
      proposal[payload.approvalField] = payload.approved;
      if (payload.statusCode) {
        proposal.statusCode = payload.statusCode;
      }
      proposal.updatedAt = new Date().toISOString();
      return proposal;
    });
    this.pushToast('info', 'Keputusan persetujuan telah tercatat.');
  }

  updateDisbursement(payload: DisbursementUpdatePayload): void {
    this.mutateProposal(payload.proposalId, (proposal) => {
      proposal.funds = {
        ...proposal.funds,
        approved: proposal.funds.approved ?? proposal.funds.requested,
        bank: payload.bank,
        disbursedAt: payload.statusCode === 'S08' ? new Date().toISOString() : proposal.funds.disbursedAt
      };
      proposal.statusCode = payload.statusCode;
      proposal.updatedAt = new Date().toISOString();
      if (payload.statusCode === 'S08') {
        proposal.monev = proposal.monev ?? {};
      }
      return proposal;
    });
    const message =
      payload.statusCode === 'S08' ? 'Dana ditandai sudah diterima.' : 'Proses pencairan diperbarui.';
    this.pushToast('success', message);
  }

  uploadMonev(payload: UploadPayload): void {
    this.mutateProposal(payload.proposalId, (proposal) => {
      proposal.documents[DocumentType.Monev] = {
        type: DocumentType.Monev,
        fileName: payload.fileName,
        uploadedAt: new Date().toISOString()
      };
      proposal.monev = {
        ...(proposal.monev ?? {}),
        fileName: payload.fileName,
        verified: false
      };
      proposal.statusCode = nextStatusFor('uploadMonev', proposal.statusCode);
      proposal.updatedAt = new Date().toISOString();
      return proposal;
    });
    this.pushToast('success', 'Dokumen monev berhasil diunggah.');
  }

  verifyMonev(proposalId: string, comment: string): void {
    this.mutateProposal(proposalId, (proposal) => {
      proposal.monev = {
        ...(proposal.monev ?? {}),
        comment,
        verified: true
      };
      proposal.statusCode = nextStatusFor('verifyMonev', proposal.statusCode);
      proposal.updatedAt = new Date().toISOString();
      return proposal;
    });
    this.pushToast('success', 'Monev diverifikasi oleh admin.');
  }

  uploadFinalReport(payload: UploadPayload): void {
    this.mutateProposal(payload.proposalId, (proposal) => {
      proposal.documents[DocumentType.FinalReport] = {
        type: DocumentType.FinalReport,
        fileName: payload.fileName,
        uploadedAt: new Date().toISOString()
      };
      proposal.finalReport = {
        fileName: payload.fileName,
        approved: false
      };
      proposal.statusCode = nextStatusFor('uploadFinalReport', proposal.statusCode);
      proposal.updatedAt = new Date().toISOString();
      return proposal;
    });
    this.pushToast('success', 'Laporan akhir tersimpan.');
  }

  completeProposal(proposalId: string): void {
    this.mutateProposal(proposalId, (proposal) => {
      proposal.statusCode = nextStatusFor('complete', proposal.statusCode);
      proposal.finalReport = { ...(proposal.finalReport ?? {}), approved: true };
      proposal.updatedAt = new Date().toISOString();
      return proposal;
    });
    this.pushToast('success', 'Proposal ditandai selesai.');
  }

  private filterByRole(proposals: Proposal[], role: Role, ownerId?: string): Proposal[] {
    switch (role) {
      case 'ADMIN':
        return proposals;
      case 'DOSEN':
        return proposals.filter((p) => p.userId === ownerId);
      case 'REVIEWER':
        return proposals.filter((p) => p.reviewerId === ownerId);
      case 'WAREK1':
        return proposals.filter((p) => this.getStatusOrder(p.statusCode) >= this.getStatusOrder('S05'));
      case 'WAREK2':
        return proposals.filter((p) => this.getStatusOrder(p.statusCode) >= this.getStatusOrder('S07'));
      default:
        return proposals;
    }
  }

  private getStatusOrder(code: ProposalStatusCode): number {
    return this.statusOrderMap.get(code) ?? 0;
  }

  private mutateProposal(id: string, mutator: (proposal: Proposal) => Proposal): void {
    const next = this.proposalsSubject.value.map((proposal) => {
      if (proposal.id !== id) {
        return proposal;
      }
      const cloned: Proposal = JSON.parse(JSON.stringify(proposal));
      return mutator(cloned);
    });
    this.proposalsSubject.next(next);
  }

  private createEmptyProposal(owner: User, id: string): Proposal {
    const timestamp = new Date().toISOString();
    return {
      id,
      title: '',
      userId: owner.id,
      prodi: owner.prodi,
      researchType: '',
      topic: '',
      category: 'Pangan',
      tkt: 'TKT1',
      mainTarget: '',
      statusCode: 'S01',
      reviewerId: undefined,
      reviewNotes: '',
      funds: { requested: 0 },
      approvalReviewer: false,
      approvalViceRector1: false,
      approvalViceRector2: false,
      markAsRevised1: false,
      markAsRevised2: false,
      documents: {},
      monev: {},
      finalReport: {},
      notes: '',
      flags: [],
      createdAt: timestamp,
      updatedAt: timestamp
    };
  }

  private generateProposalId(): string {
    const counter = this.proposalsSubject.value.length + 1;
    return `PRP-${counter.toString().padStart(3, '0')}`;
  }

  private pushToast(type: ToastMessage['type'], message: string): void {
    this.toastSubject.next({
      id: crypto.randomUUID?.() ?? Math.random().toString(36).substring(2, 9),
      type,
      message,
      createdAt: Date.now()
    });
  }
}

`\n\nsrc/app/rmc/layout/role-switcher.component.ts
`$lang
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AuthStateService } from '../core/auth-state.service';
import { Role } from '../core/types';

@Component({
  selector: 'app-role-switcher',
  template: `
    <div class="d-flex align-items-center gap-2">
      <label class="text-muted small mb-0" for="roleSwitcher">Peran Demo</label>
      <select
        id="roleSwitcher"
        class="form-select form-select-sm w-auto"
        [ngModel]="currentRole$ | async"
        (ngModelChange)="onRoleChange($event)"
      >
        <option *ngFor="let role of roles" [ngValue]="role">{{ role }}</option>
      </select>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RoleSwitcherComponent {
  readonly roles = this.authState.availableRoles;
  readonly currentRole$ = this.authState.currentRole$;

  constructor(private readonly authState: AuthStateService) {}

  onRoleChange(role: Role): void {
    this.authState.impersonate(role);
  }
}

`\n\nsrc/app/rmc/layout/rmc-shell.component.ts
`$lang
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Observable, map } from 'rxjs';
import { AuthStateService } from '../core/auth-state.service';
import { MockDbService } from '../core/mock-db.service';
import { Role, ToastMessage } from '../core/types';

interface NavLink {
  label: string;
  description: string;
  path: string;
  roles: Role[];
}

@Component({
  selector: 'app-rmc-shell',
  template: `
    <section class="rmc-shell bg-body p-4 rounded-3 shadow-sm">
      <div class="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-4">
        <div>
          <p class="text-muted mb-1">Selamat datang kembali ðŸ‘‹</p>
          <h4 class="mb-2">
            {{ (user$ | async)?.name }}
            <span class="badge bg-primary-subtle text-primary ms-2 text-uppercase small">
              {{ (role$ | async) }}
            </span>
          </h4>
          <p class="mb-0 text-secondary small">
            Modul RMC ini hanya mock UI â€“ seluruh data berada di memori layanan.
          </p>
        </div>
        <app-role-switcher></app-role-switcher>
      </div>

      <nav class="nav nav-pills flex-wrap gap-2 mb-4">
        <a
          *ngFor="let link of (navLinks$ | async)"
          class="nav-link border rounded-pill px-3"
          routerLinkActive="active bg-primary text-white"
          [routerLinkActiveOptions]="{ exact: true }"
          [routerLink]="link.path"
        >
          <span class="fw-semibold">{{ link.label }}</span>
          <small class="d-block text-muted">{{ link.description }}</small>
        </a>
      </nav>

      <div class="position-relative">
        <router-outlet></router-outlet>
      </div>

      <div class="toast-container position-fixed end-0 top-0 p-3" style="z-index: 1080">
        <div
          *ngFor="let toast of (toasts$ | async)"
          class="toast align-items-center text-white border-0 show mb-2"
          [ngClass]="toastClass(toast.type)"
          role="alert"
        >
          <div class="d-flex">
            <div class="toast-body fw-medium">{{ toast.message }}</div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" aria-label="Close"></button>
          </div>
        </div>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RmcShellComponent {
  readonly role$ = this.authState.currentRole$;
  readonly user$ = this.authState.currentUser$;
  readonly navLinks$: Observable<NavLink[]>;
  readonly toasts$ = this.mockDb.toast$;

  private readonly links: NavLink[] = [
    {
      label: 'Dashboard',
      description: 'Ringkasan & rekap',
      path: '/rmc/dashboard',
      roles: ['ADMIN', 'DOSEN', 'REVIEWER', 'WAREK1', 'WAREK2']
    },
    {
      label: 'Pengumuman',
      description: 'Info terbaru LPPM',
      path: '/rmc/pengumuman',
      roles: ['ADMIN', 'DOSEN', 'REVIEWER', 'WAREK1', 'WAREK2']
    },
    {
      label: 'Pengajuan',
      description: 'Daftar & kelola proposal',
      path: '/rmc/proposals',
      roles: ['ADMIN', 'DOSEN', 'REVIEWER', 'WAREK1', 'WAREK2']
    },
    { label: 'Ajukan Proposal', description: 'Form dosen', path: '/rmc/proposals/new', roles: ['DOSEN'] },
    { label: 'Review Queue', description: 'Antrian reviewer', path: '/rmc/review', roles: ['REVIEWER'] },
    { label: 'Persetujuan Warek I', description: 'Akademik', path: '/rmc/approvals/w1', roles: ['WAREK1'] },
    { label: 'Persetujuan Warek II', description: 'Keuangan', path: '/rmc/approvals/w2', roles: ['WAREK2'] },
    { label: 'Pencairan Dana', description: 'Monitoring dana', path: '/rmc/disbursement', roles: ['ADMIN', 'WAREK1', 'WAREK2'] },
    { label: 'Monev - Upload', description: 'Unggah kemajuan', path: '/rmc/monev/upload', roles: ['DOSEN'] },
    { label: 'Monev - Verifikasi', description: 'Validasi laporan', path: '/rmc/monev/verify', roles: ['ADMIN'] },
    { label: 'Laporan Akhir', description: 'Unggah final', path: '/rmc/reports/final', roles: ['DOSEN', 'ADMIN'] }
  ];

  constructor(private readonly authState: AuthStateService, private readonly mockDb: MockDbService) {
    this.navLinks$ = this.role$.pipe(
      map((role) => this.links.filter((link) => link.roles.includes(role)))
    );
  }

  toastClass(type: ToastMessage['type']): string {
    switch (type) {
      case 'success':
        return 'bg-success';
      case 'warning':
        return 'bg-warning text-dark';
      case 'error':
        return 'bg-danger';
      default:
        return 'bg-info';
    }
  }
}

`\n\nsrc/app/rmc/dashboard/dashboard.component.ts
`$lang
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Observable, map } from 'rxjs';
import { AuthStateService } from '../core/auth-state.service';
import { MockDbService } from '../core/mock-db.service';

interface DashboardSummary {
  total: number;
  pendingReview: number;
  needRevision: number;
  readyToDisburse: number;
}

@Component({
  selector: 'app-dashboard',
  template: `
    <div class="mb-4">
      <h5 class="text-muted mb-1">Dashboard RMC</h5>
      <h3 class="fw-semibold">
        Halo, {{ (userName$ | async) }}
        <span class="text-primary">ðŸ‘‹</span>
      </h3>
      <p class="text-secondary mb-0">
        Berikut rekap cepat pengajuan riset mandiri berdasarkan data mock di layanan.
      </p>
    </div>

    <div class="row g-3 mb-4" *ngIf="summary$ | async as summary">
      <div class="col-6 col-lg-3" *ngFor="let card of summaryCards(summary)">
        <div class="card border-0 shadow-sm h-100">
          <div class="card-body">
            <p class="text-muted text-uppercase small mb-1">{{ card.label }}</p>
            <h3 class="fw-bold mb-0">{{ card.value }}</h3>
            <span class="badge bg-light text-muted mt-2">{{ card.caption }}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="row g-4">
      <div class="col-xl-6">
        <app-program-study-cards></app-program-study-cards>
      </div>
      <div class="col-xl-6">
        <app-category-cards></app-category-cards>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DashboardComponent {
  readonly userName$ = this.authState.currentUser$.pipe(map((user) => user.name));
  readonly summary$: Observable<DashboardSummary> = this.mockDb.proposals$.pipe(
    map((proposals) => ({
      total: proposals.length,
      pendingReview: proposals.filter((p) => p.statusCode === 'S02').length,
      needRevision: proposals.filter((p) => p.statusCode === 'S03').length,
      readyToDisburse: proposals.filter((p) => ['S07', 'S08'].includes(p.statusCode)).length
    }))
  );

  constructor(private readonly authState: AuthStateService, private readonly mockDb: MockDbService) {}

  summaryCards(summary: DashboardSummary) {
    return [
      { label: 'Total Pengajuan', value: summary.total, caption: 'Semua status' },
      { label: 'Menunggu Review', value: summary.pendingReview, caption: 'Status S02' },
      { label: 'Butuh Revisi', value: summary.needRevision, caption: 'Status S03' },
      { label: 'Proses Dana', value: summary.readyToDisburse, caption: 'Status S07-S08' }
    ];
  }
}

`\n\nsrc/app/rmc/dashboard/program-study-cards.component.ts
`$lang
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { MockDbService } from '../core/mock-db.service';
import { ProgramStudyAggregate } from '../core/types';

@Component({
  selector: 'app-program-study-cards',
  template: `
    <div class="card border-0 shadow-sm h-100">
      <div class="card-body">
        <div class="d-flex justify-content-between align-items-center mb-3">
          <div>
            <h5 class="card-title mb-1">Rekap berdasarkan Program Studi</h5>
            <p class="text-muted small mb-0">Klik kartu untuk melihat daftar proposal terfilter.</p>
          </div>
        </div>
        <div class="row g-3">
          <div class="col-sm-6" *ngFor="let prodi of (aggregates$ | async)">
            <button type="button" class="btn btn-outline-light border d-block w-100 text-start h-100" (click)="navigateToProdi(prodi.prodi)">
              <span class="fw-semibold d-block">{{ prodi.prodi }}</span>
              <small class="text-muted d-block">Draft / Submit</small>
              <div class="fs-4 fw-bolder text-primary">{{ prodi.draftCount }} / {{ prodi.submittedCount }}</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProgramStudyCardsComponent {
  readonly aggregates$: Observable<ProgramStudyAggregate[]> = this.mockDb.getProgramStudyAggregate();

  constructor(private readonly mockDb: MockDbService, private readonly router: Router) {}

  navigateToProdi(prodi: string): void {
    this.router.navigate(['/rmc/proposals'], { queryParams: { prodi } });
  }
}

`\n\nsrc/app/rmc/dashboard/category-cards.component.ts
`$lang
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { CategoryAggregate } from '../core/types';
import { MockDbService } from '../core/mock-db.service';

@Component({
  selector: 'app-category-cards',
  template: `
    <div class="card border-0 shadow-sm h-100">
      <div class="card-body">
        <div class="d-flex justify-content-between align-items-center mb-3">
          <div>
            <h5 class="card-title mb-1">Rekap berdasarkan Kategori Riset</h5>
            <p class="text-muted small mb-0">10 bidang prioritas hibah internal.</p>
          </div>
        </div>
        <div class="row g-3">
          <div class="col-md-6" *ngFor="let category of (aggregates$ | async)">
            <button
              type="button"
              class="btn btn-outline-light border w-100 text-start h-100"
              (click)="navigateToCategory(category.category)"
            >
              <span class="fw-semibold d-block">{{ category.category }}</span>
              <small class="text-muted d-block">Draft / Submit</small>
              <div class="fs-5 fw-bold text-success">{{ category.draftCount }} / {{ category.submittedCount }}</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CategoryCardsComponent {
  readonly aggregates$: Observable<CategoryAggregate[]> = this.mockDb.getCategoryAggregate();

  constructor(private readonly mockDb: MockDbService, private readonly router: Router) {}

  navigateToCategory(category: string): void {
    this.router.navigate(['/rmc/proposals'], { queryParams: { category } });
  }
}

`\n\nsrc/app/rmc/announcements/announcements.component.ts
`$lang
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Observable, switchMap } from 'rxjs';
import { Announcement } from '../core/types';
import { AuthStateService } from '../core/auth-state.service';
import { MockDbService } from '../core/mock-db.service';

@Component({
  selector: 'app-announcements',
  template: `
    <div class="card border-0 shadow-sm">
      <div class="card-body">
        <div class="d-flex justify-content-between flex-wrap gap-3 mb-3">
          <div>
            <h5 class="card-title mb-0">Pengumuman RMC</h5>
            <p class="text-muted small mb-0">Informasi khusus untuk role aktif.</p>
          </div>
        </div>
        <div class="list-group list-group-flush">
          <div class="list-group-item" *ngFor="let item of (announcements$ | async)">
            <div class="d-flex justify-content-between align-items-start gap-3">
              <div>
                <h6 class="mb-1">{{ item.title }}</h6>
                <p class="mb-2 text-secondary">{{ item.content }}</p>
                <span class="badge bg-light text-muted">{{ item.publishDate | date: 'dd MMMM yyyy' }}</span>
              </div>
              <span class="badge bg-primary-subtle text-primary">{{ item.targetRoles.includes('ALL') ? 'Semua' : item.targetRoles.join(', ') }}</span>
            </div>
          </div>
          <div class="list-group-item text-center text-muted" *ngIf="(announcements$ | async)?.length === 0">
            Tidak ada pengumuman untuk role ini.
          </div>
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AnnouncementsComponent {
  readonly announcements$: Observable<Announcement[]> = this.authState.currentRole$.pipe(
    switchMap((role) => this.mockDb.getAnnouncementsByRole(role))
  );

  constructor(private readonly authState: AuthStateService, private readonly mockDb: MockDbService) {}
}

`\n\nsrc/app/rmc/proposals/proposals-list.component.ts
`$lang
import { ChangeDetectionStrategy, Component, OnDestroy } from '@angular/core';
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
import { Proposal, User } from '../core/types';

interface PagedProposals {
  items: Proposal[];
  total: number;
}

@Component({
  selector: 'app-proposals-list',
  template: `
    <div class="card border-0 shadow-sm">
      <div class="card-body">
        <div class="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-4">
          <div>
            <h5 class="card-title mb-1">Daftar Pengajuan Proposal</h5>
            <p class="text-muted mb-0">Data menyesuaikan peran aktif dan tersimpan hanya di memori.</p>
          </div>
          <a
            *ngIf="(role$ | async) === 'DOSEN'"
            class="btn btn-danger text-uppercase fw-semibold"
            routerLink="/rmc/proposals/new"
          >
            + Ajukan Proposal
          </a>
        </div>

        <form [formGroup]="filterForm" class="row g-3 align-items-end mb-3">
          <div class="col-md-3">
            <label class="form-label small text-uppercase">Pencarian</label>
            <input type="search" class="form-control" placeholder="Judul / topik" formControlName="search" />
          </div>
          <div class="col-md-3">
            <label class="form-label small text-uppercase">Kategori</label>
            <select class="form-select" formControlName="category">
              <option value="">Semua</option>
              <option *ngFor="let category of categories" [value]="category">{{ category }}</option>
            </select>
          </div>
          <div class="col-md-3">
            <label class="form-label small text-uppercase">Status</label>
            <select class="form-select" formControlName="status">
              <option value="">Semua</option>
              <option *ngFor="let status of statuses" [value]="status.code">
                {{ status.label }}
              </option>
            </select>
          </div>
          <div class="col-md-3" *ngIf="(role$ | async) === 'ADMIN'">
            <label class="form-label small text-uppercase">Peneliti</label>
            <select class="form-select" formControlName="owner">
              <option value="">Semua</option>
              <option *ngFor="let owner of (owners$ | async)" [value]="owner.id">
                {{ owner.name }} - {{ owner.prodi }}
              </option>
            </select>
          </div>
        </form>

        <div class="alert alert-info d-flex justify-content-between align-items-center" *ngIf="(activeProdi$ | async) as prodi">
          <span>Filter aktif berdasarkan prodi: <strong>{{ prodi }}</strong></span>
          <button class="btn btn-link btn-sm text-decoration-none" (click)="clearProdiFilter()">Hapus</button>
        </div>

        <ng-container *ngIf="paged$ | async as paged">
          <div class="table-responsive">
            <table class="table align-middle">
              <thead class="table-light">
                <tr>
                  <th>Judul</th>
                  <th>Peneliti</th>
                  <th>Kategori</th>
                  <th>TKT</th>
                  <th>Status</th>
                  <th>Reviewer</th>
                  <th class="text-end">Aksi</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let proposal of paged.items">
                  <td>
                    <div class="fw-semibold">{{ proposal.title || '-' }}</div>
                    <small class="text-muted">{{ proposal.topic }}</small>
                  </td>
                  <td>
                    <div>{{ ownerName(proposal.userId) }}</div>
                    <small class="text-muted">{{ proposal.prodi }}</small>
                  </td>
                  <td>{{ proposal.category }}</td>
                  <td>{{ proposal.tkt }}</td>
                  <td><app-status-chip [statusCode]="proposal.statusCode"></app-status-chip></td>
                  <td>{{ reviewerName(proposal.reviewerId) }}</td>
                  <td class="text-end">
                    <div class="btn-group">
                      <a class="btn btn-sm btn-outline-primary" [routerLink]="['/rmc/proposals', proposal.id]">
                        Detail
                      </a>
                      <a
                        *ngIf="(role$ | async) === 'DOSEN'"
                        class="btn btn-sm btn-outline-secondary"
                        [routerLink]="['/rmc/proposals', proposal.id, 'edit']"
                      >
                        Edit
                      </a>
                    </div>
                  </td>
                </tr>
                <tr *ngIf="paged.items.length === 0">
                  <td colspan="7" class="text-center text-muted py-5">Belum ada data sesuai filter.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="d-flex flex-wrap justify-content-between align-items-center gap-3">
            <small class="text-muted">
              Menampilkan
              <strong>{{ paged.items.length }}</strong>
              dari
              <strong>{{ paged.total }}</strong>
              proposal
            </small>
            <ul class="pagination pagination-sm mb-0">
              <li class="page-item" [class.disabled]="(page$ | async) === 1">
                <button class="page-link" (click)="setPage((page$ | async)! - 1, paged.total)" [disabled]="(page$ | async) === 1">
                  â€¹
                </button>
              </li>
              <li class="page-item" *ngFor="let page of pagination(paged.total)" [class.active]="page === (page$ | async)">
                <button class="page-link" (click)="setPage(page, paged.total)">{{ page }}</button>
              </li>
              <li class="page-item" [class.disabled]="(page$ | async) === pagination(paged.total).length">
                <button
                  class="page-link"
                  (click)="setPage((page$ | async)! + 1, paged.total)"
                  [disabled]="(page$ | async) === pagination(paged.total).length"
                >
                  â€º
                </button>
              </li>
            </ul>
          </div>
        </ng-container>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProposalsListComponent implements OnDestroy {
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

  private readonly scopedProposals$ = combineLatest([
    this.authState.currentRole$,
    this.authState.currentUser$
  ]).pipe(
    switchMap(([role, user]) => this.mockDb.getProposalsByRole(role, user.id))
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
        items: proposals.slice(start, start + this.pageSize)
      };
    })
  );

  constructor(
    private readonly fb: FormBuilder,
    private readonly mockDb: MockDbService,
    private readonly authState: AuthStateService,
    private readonly route: ActivatedRoute,
    private readonly router: Router
  ) {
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

`\n\nsrc/app/rmc/proposals/proposal-form.component.ts
`$lang
import { ChangeDetectionStrategy, Component, OnDestroy } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { AuthStateService } from '../core/auth-state.service';
import { MockDbService } from '../core/mock-db.service';
import { Proposal, User } from '../core/types';

@Component({
  selector: 'app-proposal-form',
  template: `
    <div class="card border-0 shadow-sm">
      <div class="card-body">
        <div class="d-flex justify-content-between flex-wrap gap-3 mb-4">
          <div>
            <p class="text-muted small mb-1">Form Pengajuan Riset</p>
            <h5 class="card-title mb-0">{{ pageTitle }}</h5>
          </div>
          <a routerLink="/rmc/proposals" class="btn btn-link text-decoration-none">â† Kembali ke daftar</a>
        </div>

        <form [formGroup]="form" class="row g-3">
          <div class="col-md-6">
            <label class="form-label">Judul Penelitian*</label>
            <input type="text" class="form-control" formControlName="title" />
          </div>
          <div class="col-md-6">
            <label class="form-label">Jenis Penelitian*</label>
            <input type="text" class="form-control" formControlName="researchType" placeholder="Penelitian Dasar / Terapan" />
          </div>
          <div class="col-md-6">
            <label class="form-label">Topik Penelitian*</label>
            <input type="text" class="form-control" formControlName="topic" />
          </div>
          <div class="col-md-3">
            <label class="form-label">Kategori Penelitian*</label>
            <select class="form-select" formControlName="category">
              <option *ngFor="let category of categories" [value]="category">{{ category }}</option>
            </select>
          </div>
          <div class="col-md-3">
            <label class="form-label">TKT*</label>
            <select class="form-select" formControlName="tkt">
              <option *ngFor="let tkt of tktLevels" [value]="tkt">{{ tkt }}</option>
            </select>
          </div>
          <div class="col-md-6">
            <label class="form-label">Target Utama*</label>
            <input type="text" class="form-control" formControlName="mainTarget" />
          </div>
          <div class="col-md-3">
            <label class="form-label">Dana Diajukan (Rp)*</label>
            <input type="number" min="0" class="form-control" formControlName="requestedBudget" />
          </div>
          <div class="col-md-3">
            <label class="form-label">Reviewer (opsional)</label>
            <select class="form-select" formControlName="reviewerId">
              <option value="">Belum ditentukan</option>
              <option *ngFor="let reviewer of reviewers" [value]="reviewer.id">{{ reviewer.name }}</option>
            </select>
          </div>
          <div class="col-12">
            <label class="form-label">Catatan khusus</label>
            <textarea rows="3" class="form-control" formControlName="notes"></textarea>
          </div>
        </form>

        <div class="d-flex flex-wrap gap-3 justify-content-end mt-4">
          <button class="btn btn-outline-secondary" type="button" (click)="saveDraft()" [disabled]="form.invalid">
            Simpan Draft
          </button>
          <button class="btn btn-danger" type="button" (click)="submitProposal()" [disabled]="form.invalid">
            Ajukan Proposal
          </button>
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProposalFormComponent implements OnDestroy {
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

  constructor(
    private readonly fb: FormBuilder,
    private readonly mockDb: MockDbService,
    private readonly authState: AuthStateService,
    private readonly router: Router,
    private readonly route: ActivatedRoute
  ) {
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

`\n\nsrc/app/rmc/proposals/proposal-detail.component.ts
`$lang
import { ChangeDetectionStrategy, Component } from '@angular/core';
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
}

@Component({
  selector: 'app-proposal-detail',
  template: `
    <ng-container *ngIf="vm$ | async as vm; else emptyState">
      <div class="card border-0 shadow-sm">
        <div class="card-body">
          <div class="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-4">
            <div>
              <p class="text-muted small mb-1">{{ vm.owner?.prodi }} â€¢ {{ vm.owner?.name }}</p>
              <h4 class="mb-2">{{ vm.proposal.title }}</h4>
              <p class="text-secondary mb-0">{{ vm.proposal.topic }}</p>
            </div>
            <app-status-chip [statusCode]="vm.proposal.statusCode"></app-status-chip>
          </div>

          <div class="row g-4">
            <div class="col-md-6">
              <h6 class="text-uppercase small text-muted">Detail Penelitian</h6>
              <ul class="list-unstyled mb-0">
                <li><strong>Kategori:</strong> {{ vm.proposal.category }}</li>
                <li><strong>Jenis:</strong> {{ vm.proposal.researchType }}</li>
                <li><strong>TKT:</strong> {{ vm.proposal.tkt }}</li>
                <li><strong>Target:</strong> {{ vm.proposal.mainTarget }}</li>
              </ul>
            </div>
            <div class="col-md-6">
              <h6 class="text-uppercase small text-muted">Keuangan</h6>
              <ul class="list-unstyled mb-0">
                <li><strong>Pengajuan:</strong> Rp {{ vm.proposal.funds.requested | number: '1.0-0' }}</li>
                <li><strong>Disetujui:</strong> Rp {{ vm.proposal.funds.approved ?? 0 | number: '1.0-0' }}</li>
                <li *ngIf="vm.proposal.funds.bank">
                  <strong>Bank:</strong>
                  {{ vm.proposal.funds.bank.bankName }} - {{ vm.proposal.funds.bank.accountName }}
                </li>
              </ul>
            </div>
          </div>

          <div class="mt-4">
            <h6 class="text-uppercase small text-muted mb-2">Dokumen</h6>
            <div class="d-flex flex-wrap gap-3">
              <div *ngFor="let docType of documentTypes" class="d-flex flex-column gap-1">
                <span class="small text-muted">{{ docType }}</span>
                <app-file-badge [fileName]="vm.proposal.documents[docType]?.fileName"></app-file-badge>
              </div>
            </div>
          </div>

          <div class="mt-4">
            <h6 class="text-uppercase small text-muted mb-1">Reviewer</h6>
            <p class="mb-0">{{ vm.reviewer?.name ?? 'Belum ditentukan' }}</p>
            <small class="text-secondary">{{ vm.proposal.reviewNotes || 'Belum ada catatan' }}</small>
          </div>

          <div class="mt-4 d-flex flex-wrap gap-2">
            <button
              class="btn btn-outline-primary"
              type="button"
              *ngIf="canSendToReview(vm)"
              (click)="sendToReview(vm.proposal.id)"
            >
              Kirim ke Review
            </button>
            <a
              *ngIf="vm.role === 'DOSEN'"
              class="btn btn-outline-secondary"
              [routerLink]="['/rmc/proposals', vm.proposal.id, 'edit']"
            >
              Edit Proposal
            </a>
          </div>
        </div>
      </div>
    </ng-container>

    <ng-template #emptyState>
      <div class="alert alert-warning">Proposal tidak ditemukan.</div>
    </ng-template>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProposalDetailComponent {
  readonly documentTypes = Object.values(DocumentType);
  readonly vm$: Observable<ProposalViewModel | null> = combineLatest([
    this.route.paramMap.pipe(
      switchMap((params) => this.mockDb.getProposalById(params.get('id') ?? '')),
      map((proposal) => proposal ?? null)
    ),
    this.authState.currentRole$,
    this.mockDb.users$
  ]).pipe(
    map(([proposal, role, users]) => {
      if (!proposal) {
        return null;
      }
      return {
        proposal,
        role,
        owner: users.find((user) => user.id === proposal.userId),
        reviewer: users.find((user) => user.id === proposal.reviewerId)
      };
    })
  );

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly mockDb: MockDbService,
    private readonly authState: AuthStateService
  ) {}

  canSendToReview(vm: ProposalViewModel): boolean {
    return vm.role === 'ADMIN' && vm.proposal.statusCode === 'S01';
  }

  sendToReview(proposalId: string): void {
    this.mockDb.submitProposal(proposalId);
    this.router.navigate(['/rmc/review']);
  }
}

`\n\nsrc/app/rmc/review/review-queue.component.ts
`$lang
import { ChangeDetectionStrategy, Component } from '@angular/core';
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
  template: `
    <div class="card border-0 shadow-sm">
      <div class="card-body">
        <div class="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h5 class="card-title mb-0">Antrian Review</h5>
            <p class="text-muted mb-0">Proposal yang ditugaskan kepada Anda.</p>
          </div>
        </div>

        <div class="list-group list-group-flush">
          <div class="list-group-item" *ngFor="let item of (queue$ | async)">
            <div class="d-flex flex-wrap justify-content-between gap-3 align-items-center">
              <div>
                <h6 class="mb-1">{{ item.proposal.title }}</h6>
                <p class="text-secondary mb-1">{{ item.owner?.name }} â€¢ {{ item.owner?.prodi }}</p>
                <app-status-chip [statusCode]="item.proposal.statusCode"></app-status-chip>
              </div>
              <button class="btn btn-outline-primary" type="button" (click)="openDetail(item.proposal.id)">
                Buka Detail
              </button>
            </div>
          </div>
          <div class="list-group-item text-center text-muted" *ngIf="(queue$ | async)?.length === 0">
            Tidak ada proposal untuk direview.
          </div>
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ReviewQueueComponent {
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

  constructor(
    private readonly authState: AuthStateService,
    private readonly mockDb: MockDbService,
    private readonly router: Router
  ) {}

  openDetail(proposalId: string): void {
    this.router.navigate(['/rmc/review', proposalId]);
  }
}

`\n\nsrc/app/rmc/review/review-detail.component.ts
`$lang
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, switchMap } from 'rxjs';
import { AuthStateService } from '../core/auth-state.service';
import { MockDbService } from '../core/mock-db.service';
import { Proposal } from '../core/types';

@Component({
  selector: 'app-review-detail',
  template: `
    <ng-container *ngIf="proposal$ | async as proposal">
      <div class="card border-0 shadow-sm">
        <div class="card-body">
          <div class="d-flex justify-content-between flex-wrap gap-3 mb-3">
            <div>
              <p class="text-muted small mb-1">Review Proposal</p>
              <h5 class="card-title mb-0">{{ proposal.title }}</h5>
            </div>
            <app-status-chip [statusCode]="proposal.statusCode"></app-status-chip>
          </div>

          <p class="text-secondary">{{ proposal.topic }}</p>

          <form [formGroup]="form" class="row g-3">
            <div class="col-12">
              <label class="form-label">Catatan Review</label>
              <textarea rows="4" class="form-control" formControlName="reviewNotes"></textarea>
            </div>
            <div class="col-md-6">
              <div class="form-check">
                <input type="checkbox" class="form-check-input" id="rev1" formControlName="markAsRevised1" />
                <label for="rev1" class="form-check-label">Butuh revisi konten</label>
              </div>
            </div>
            <div class="col-md-6">
              <div class="form-check">
                <input type="checkbox" class="form-check-input" id="rev2" formControlName="markAsRevised2" />
                <label for="rev2" class="form-check-label">Butuh revisi anggaran</label>
              </div>
            </div>
          </form>

          <div class="d-flex flex-wrap gap-3 justify-content-end mt-4">
            <button class="btn btn-outline-warning" type="button" (click)="requestRevision(proposal.id)">
              Minta Revisi
            </button>
            <button class="btn btn-success" type="button" (click)="approveProposal(proposal.id)">
              Setujui
            </button>
          </div>
        </div>
      </div>
    </ng-container>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ReviewDetailComponent {
  readonly form = this.fb.nonNullable.group({
    reviewNotes: [''],
    markAsRevised1: [false],
    markAsRevised2: [false]
  });

  readonly proposal$: Observable<Proposal | undefined> = this.route.paramMap.pipe(
    switchMap((params) => this.mockDb.getProposalById(params.get('id') ?? ''))
  );

  constructor(
    private readonly fb: FormBuilder,
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly mockDb: MockDbService,
    private readonly authState: AuthStateService
  ) {}

  requestRevision(proposalId: string): void {
    const value = this.form.getRawValue();
    this.mockDb.updateReview(proposalId, {
      action: 'revision',
      notes: value.reviewNotes,
      markAsRevised1: value.markAsRevised1,
      markAsRevised2: value.markAsRevised2
    });
    this.router.navigate(['/rmc/review']);
  }

  approveProposal(proposalId: string): void {
    const value = this.form.getRawValue();
    this.mockDb.updateReview(proposalId, {
      action: 'approve',
      notes: value.reviewNotes,
      markAsRevised1: false,
      markAsRevised2: false
    });
    this.router.navigate(['/rmc/review']);
  }
}

`\n\nsrc/app/rmc/approvals/approvals-w1.component.ts
`$lang
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Observable, switchMap } from 'rxjs';
import { map } from 'rxjs/operators';
import { AuthStateService } from '../core/auth-state.service';
import { MockDbService } from '../core/mock-db.service';
import { Proposal } from '../core/types';

@Component({
  selector: 'app-approvals-w1',
  template: `
    <div class="card border-0 shadow-sm">
      <div class="card-body">
        <h5 class="card-title mb-3">Persetujuan Warek I</h5>
        <p class="text-muted small">Verifikasi akademik sebelum pencairan dana.</p>

        <div class="list-group list-group-flush">
          <div class="list-group-item" *ngFor="let proposal of (proposals$ | async)">
            <div class="d-flex flex-wrap justify-content-between align-items-start gap-3">
              <div>
                <h6 class="mb-1">{{ proposal.title }}</h6>
                <p class="mb-0 text-secondary">{{ proposal.prodi }} â€¢ {{ proposal.category }}</p>
              </div>
              <div class="btn-group">
                <button class="btn btn-outline-success btn-sm" (click)="approve(proposal.id)">
                  Setujui
                </button>
                <button class="btn btn-outline-danger btn-sm" (click)="reject(proposal.id)">
                  Tunda
                </button>
              </div>
            </div>
          </div>
          <div class="list-group-item text-center text-muted" *ngIf="(proposals$ | async)?.length === 0">
            Tidak ada pengajuan.
          </div>
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ApprovalsW1Component {
  readonly proposals$: Observable<Proposal[]> = this.authState.currentUser$.pipe(
    switchMap((user) => this.mockDb.getProposalsByRole('WAREK1', user.id)),
    map((proposals) => proposals.filter((proposal) => !proposal.approvalViceRector1))
  );

  constructor(private readonly mockDb: MockDbService, private readonly authState: AuthStateService) {}

  approve(proposalId: string): void {
    this.mockDb.updateApproval(proposalId, {
      approvalField: 'approvalViceRector1',
      approved: true,
      statusCode: 'S06'
    });
  }

  reject(proposalId: string): void {
    this.mockDb.updateApproval(proposalId, {
      approvalField: 'approvalViceRector1',
      approved: false,
      statusCode: 'S03'
    });
  }
}

`\n\nsrc/app/rmc/approvals/approvals-w2.component.ts
`$lang
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Observable, switchMap } from 'rxjs';
import { map } from 'rxjs/operators';
import { AuthStateService } from '../core/auth-state.service';
import { MockDbService } from '../core/mock-db.service';
import { Proposal } from '../core/types';

@Component({
  selector: 'app-approvals-w2',
  template: `
    <div class="card border-0 shadow-sm">
      <div class="card-body">
        <h5 class="card-title mb-3">Persetujuan Warek II</h5>
        <p class="text-muted small">Approve pencairan dana hibah.</p>

        <div class="list-group list-group-flush">
          <div class="list-group-item" *ngFor="let proposal of (proposals$ | async)">
            <div class="d-flex flex-wrap justify-content-between gap-3">
              <div>
                <h6 class="mb-1">{{ proposal.title }}</h6>
                <p class="mb-0 text-secondary">
                  Dana diajukan Rp {{ proposal.funds.requested | number: '1.0-0' }}
                </p>
              </div>
              <div class="btn-group">
                <button class="btn btn-outline-success btn-sm" (click)="approve(proposal.id)">
                  Setujui Dana
                </button>
                <button class="btn btn-outline-danger btn-sm" (click)="reject(proposal.id)">
                  Tolak
                </button>
              </div>
            </div>
          </div>
          <div class="list-group-item text-center text-muted" *ngIf="(proposals$ | async)?.length === 0">
            Tidak ada pengajuan untuk disetujui.
          </div>
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ApprovalsW2Component {
  readonly proposals$: Observable<Proposal[]> = this.authState.currentUser$.pipe(
    switchMap((user) => this.mockDb.getProposalsByRole('WAREK2', user.id)),
    map((proposals) => proposals.filter((proposal) => proposal.approvalViceRector1 && !proposal.approvalViceRector2))
  );

  constructor(private readonly mockDb: MockDbService, private readonly authState: AuthStateService) {}

  approve(proposalId: string): void {
    this.mockDb.updateApproval(proposalId, {
      approvalField: 'approvalViceRector2',
      approved: true,
      statusCode: 'S07'
    });
  }

  reject(proposalId: string): void {
    this.mockDb.updateApproval(proposalId, {
      approvalField: 'approvalViceRector2',
      approved: false,
      statusCode: 'S03'
    });
  }
}

`\n\nsrc/app/rmc/disbursement/disbursement-list.component.ts
`$lang
import { ChangeDetectionStrategy, Component, OnDestroy } from '@angular/core';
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
  template: `
    <div class="card border-0 shadow-sm">
      <div class="card-body">
        <h5 class="card-title mb-3">Pencairan Dana</h5>
        <p class="text-muted small">
          Kelola rekening peneliti dan tandai dana telah diterima. Data hanya contoh dan tidak terhubung ke bank.
        </p>
        <div class="table-responsive">
          <table class="table align-middle">
            <thead class="table-light">
              <tr>
                <th>Proposal</th>
                <th>Status</th>
                <th>Bank</th>
                <th>Nama Rekening</th>
                <th>No. Rekening</th>
                <th class="text-end">Aksi</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let proposal of (proposals$ | async)">
                <ng-container *ngIf="bankForms[proposal.id] as bankForm">
                  <td>
                    <div class="fw-semibold">{{ proposal.title }}</div>
                    <small class="text-muted">
                      Dana Rp {{ proposal.funds.approved ?? proposal.funds.requested | number: '1.0-0' }}
                    </small>
                  </td>
                  <td><app-status-chip [statusCode]="proposal.statusCode"></app-status-chip></td>
                  <td>
                    <select class="form-select form-select-sm" [(ngModel)]="bankForm.bankName">
                      <option *ngFor="let bank of banks" [value]="bank">{{ bank }}</option>
                    </select>
                  </td>
                  <td>
                    <input type="text" class="form-control form-control-sm" [(ngModel)]="bankForm.accountName" />
                  </td>
                  <td>
                    <input type="text" class="form-control form-control-sm" [(ngModel)]="bankForm.accountNumber" />
                  </td>
                  <td class="text-end">
                    <button
                      class="btn btn-sm btn-outline-success"
                      type="button"
                      (click)="markDisbursed(proposal.id)"
                      [disabled]="proposal.statusCode === 'S08'"
                    >
                      Tandai Dana Diterima
                    </button>
                  </td>
                </ng-container>
              </tr>
              <tr *ngIf="(proposals$ | async)?.length === 0">
                <td colspan="6" class="text-center text-muted py-5">Belum ada proposal di tahap dana.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DisbursementListComponent implements OnDestroy {
  readonly banks = this.mockDb.banks;
  readonly proposals$: Observable<Proposal[]>;
  readonly bankForms: Record<string, BankFormState> = {};
  private readonly destroy$ = new Subject<void>();

  constructor(private readonly mockDb: MockDbService, private readonly authState: AuthStateService) {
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

`\n\nsrc/app/rmc/monev/monev-upload.component.ts
`$lang
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Observable, switchMap } from 'rxjs';
import { AuthStateService } from '../core/auth-state.service';
import { MockDbService } from '../core/mock-db.service';
import { Proposal } from '../core/types';

@Component({
  selector: 'app-monev-upload',
  template: `
    <div class="card border-0 shadow-sm">
      <div class="card-body">
        <h5 class="card-title mb-3">Unggah Laporan Monev</h5>
        <form [formGroup]="form" class="row g-3 align-items-end">
          <div class="col-md-6">
            <label class="form-label">Pilih Proposal</label>
            <select class="form-select" formControlName="proposalId">
              <option value="">Pilih salah satu</option>
              <option *ngFor="let proposal of (proposals$ | async)" [value]="proposal.id">
                {{ proposal.title }}
              </option>
            </select>
          </div>
          <div class="col-md-4">
            <label class="form-label">Nama Berkas</label>
            <input type="text" class="form-control" placeholder="monev_proposal.pdf" formControlName="fileName" />
          </div>
          <div class="col-md-2">
            <button class="btn btn-danger w-100" type="button" (click)="upload()" [disabled]="form.invalid">
              Unggah
            </button>
          </div>
        </form>

        <div class="mt-4">
          <h6 class="text-uppercase small text-muted mb-2">Riwayat Dokumen</h6>
          <div class="list-group list-group-flush">
            <div class="list-group-item" *ngFor="let proposal of (proposals$ | async)">
              <div class="d-flex justify-content-between align-items-center flex-wrap gap-2">
                <div>
                  <div class="fw-semibold">{{ proposal.title }}</div>
                  <small class="text-muted">Status {{ proposal.statusCode }}</small>
                </div>
                <app-file-badge [fileName]="proposal.monev?.fileName"></app-file-badge>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MonevUploadComponent {
  readonly proposals$: Observable<Proposal[]> = this.authState.currentUser$.pipe(
    switchMap((user) => this.mockDb.getProposalsByRole('DOSEN', user.id))
  );

  readonly form = this.fb.nonNullable.group({
    proposalId: ['', Validators.required],
    fileName: ['', Validators.required]
  });

  constructor(
    private readonly fb: FormBuilder,
    private readonly mockDb: MockDbService,
    private readonly authState: AuthStateService
  ) {}

  upload(): void {
    const value = this.form.getRawValue();
    this.mockDb.uploadMonev({
      proposalId: value.proposalId,
      fileName: value.fileName
    });
    this.form.patchValue({ fileName: '' });
  }
}

`\n\nsrc/app/rmc/monev/monev-verify.component.ts
`$lang
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Observable, combineLatest, map, switchMap } from 'rxjs';
import { AuthStateService } from '../core/auth-state.service';
import { MockDbService } from '../core/mock-db.service';
import { Proposal } from '../core/types';

@Component({
  selector: 'app-monev-verify',
  template: `
    <div class="card border-0 shadow-sm">
      <div class="card-body">
        <h5 class="card-title mb-3">Verifikasi Laporan Monev</h5>
        <p class="text-muted small">Periksa berkas monev dari para peneliti dan tambahkan catatan.</p>
        <div class="list-group list-group-flush">
          <div class="list-group-item" *ngFor="let proposal of (proposals$ | async)">
            <div class="d-flex flex-column gap-3">
              <div class="d-flex flex-wrap justify-content-between gap-3">
                <div>
                  <div class="fw-semibold">{{ proposal.title }}</div>
                  <small class="text-muted">Peneliti: {{ proposal.prodi }}</small>
                </div>
                <app-file-badge [fileName]="proposal.monev?.fileName"></app-file-badge>
              </div>
              <textarea
                class="form-control"
                rows="2"
                placeholder="Catatan verifikasi"
                [(ngModel)]="commentMap[proposal.id]"
              ></textarea>
              <div class="d-flex justify-content-end gap-2">
                <button class="btn btn-outline-primary btn-sm" type="button" (click)="verify(proposal.id)">
                  Tandai Diverifikasi
                </button>
              </div>
            </div>
          </div>
          <div class="list-group-item text-center text-muted" *ngIf="(proposals$ | async)?.length === 0">
            Tidak ada dokumen untuk diverifikasi.
          </div>
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MonevVerifyComponent {
  readonly commentMap: Record<string, string> = {};
  readonly proposals$: Observable<Proposal[]> = combineLatest([
    this.authState.currentRole$,
    this.authState.currentUser$
  ]).pipe(
    switchMap(([role, user]) => this.mockDb.getProposalsByRole(role, user.id)),
    map((proposals) => proposals.filter((proposal) => proposal.documents.Monev))
  );

  constructor(private readonly mockDb: MockDbService, private readonly authState: AuthStateService) {}

  verify(proposalId: string): void {
    this.mockDb.verifyMonev(proposalId, this.commentMap[proposalId] ?? '');
    this.commentMap[proposalId] = '';
  }
}

`\n\nsrc/app/rmc/reports/final-report.component.ts
`$lang
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Observable, combineLatest, map, switchMap } from 'rxjs';
import { AuthStateService } from '../core/auth-state.service';
import { MockDbService } from '../core/mock-db.service';
import { Proposal } from '../core/types';

@Component({
  selector: 'app-final-report',
  template: `
    <div class="card border-0 shadow-sm">
      <div class="card-body">
        <div class="d-flex justify-content-between align-items-center mb-3">
          <div>
            <h5 class="card-title mb-0">Laporan Akhir</h5>
            <p class="text-muted small mb-0">Unggah dokumen akhir dan tandai selesai.</p>
          </div>
        </div>

        <form [formGroup]="form" class="row g-3 align-items-end" *ngIf="(role$ | async) === 'DOSEN'">
          <div class="col-md-6">
            <label class="form-label">Proposal</label>
            <select class="form-select" formControlName="proposalId">
              <option value="">Pilih pengajuan</option>
              <option *ngFor="let proposal of (proposals$ | async)" [value]="proposal.id">
                {{ proposal.title }}
              </option>
            </select>
          </div>
          <div class="col-md-4">
            <label class="form-label">Nama Berkas</label>
            <input type="text" class="form-control" placeholder="laporan_akhir.pdf" formControlName="fileName" />
          </div>
          <div class="col-md-2">
            <button class="btn btn-danger w-100" type="button" (click)="upload()" [disabled]="form.invalid">
              Unggah
            </button>
          </div>
        </form>

        <div class="mt-4">
          <div class="list-group list-group-flush">
            <div class="list-group-item" *ngFor="let proposal of (proposals$ | async)">
              <div class="d-flex flex-wrap justify-content-between gap-3 align-items-center">
                <div>
                  <div class="fw-semibold">{{ proposal.title }}</div>
                  <small class="text-muted">Status {{ proposal.statusCode }}</small>
                </div>
                <app-file-badge [fileName]="proposal.finalReport?.fileName"></app-file-badge>
                <button
                  *ngIf="(role$ | async) === 'ADMIN'"
                  class="btn btn-outline-success btn-sm"
                  type="button"
                  (click)="complete(proposal.id)"
                  [disabled]="proposal.statusCode === 'S13'"
                >
                  Tandai Selesai
                </button>
              </div>
            </div>
            <div class="list-group-item text-center text-muted" *ngIf="(proposals$ | async)?.length === 0">
              Belum ada proposal di tahap laporan akhir.
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FinalReportComponent {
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

  constructor(private readonly fb: FormBuilder, private readonly mockDb: MockDbService, private readonly authState: AuthStateService) {}

  upload(): void {
    const value = this.form.getRawValue();
    this.mockDb.uploadFinalReport({ proposalId: value.proposalId, fileName: value.fileName });
    this.form.patchValue({ fileName: '' });
  }

  complete(proposalId: string): void {
    this.mockDb.completeProposal(proposalId);
  }
}

`\n\nsrc/app/rmc/shared/pipes/status-badge.pipe.ts
`$lang
import { Pipe, PipeTransform } from '@angular/core';
import { ProposalStatusCode } from '../../core/types';
import { STATUS_MAP } from '../../core/status.constants';

@Pipe({
  name: 'statusBadge'
})
export class StatusBadgePipe implements PipeTransform {
  transform(code: ProposalStatusCode | null | undefined): string {
    if (!code) {
      return '-';
    }
    return STATUS_MAP[code]?.label ?? code;
  }
}

`\n\nsrc/app/rmc/shared/components/status-chip.component.ts
`$lang
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { ProposalStatusCode } from '../../core/types';
import { STATUS_MAP } from '../../core/status.constants';

@Component({
  selector: 'app-status-chip',
  template: `
    <span class="badge px-3 py-2 fw-medium" [ngClass]="chipClass">
      {{ statusCode | statusBadge }}
    </span>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class StatusChipComponent {
  @Input({ required: true }) statusCode!: ProposalStatusCode;

  get chipClass(): string {
    const order = STATUS_MAP[this.statusCode]?.order ?? 0;
    if (order <= 1) {
      return 'bg-secondary-subtle text-secondary';
    }
    if (order === 2) {
      return 'bg-info-subtle text-info';
    }
    if (order === 3) {
      return 'bg-warning-subtle text-warning';
    }
    if (order === 4) {
      return 'bg-danger-subtle text-danger';
    }
    if (order >= 7 && order <= 8) {
      return 'bg-success-subtle text-success';
    }
    return 'bg-primary-subtle text-primary';
  }
}

`\n\nsrc/app/rmc/shared/components/file-badge.component.ts
`$lang
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-file-badge',
  template: `
    <ng-container *ngIf="fileName; else emptyState">
      <div class="d-inline-flex align-items-center gap-2 border rounded-pill px-3 py-1 small">
        <span class="text-primary-emphasis">ðŸ“„</span>
        <span class="text-truncate" style="max-width: 180px">{{ fileName }}</span>
      </div>
    </ng-container>
    <ng-template #emptyState>
      <span class="badge bg-light text-muted">Belum ada dokumen</span>
    </ng-template>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FileBadgeComponent {
  @Input() fileName?: string | null;
}

`\n\n
