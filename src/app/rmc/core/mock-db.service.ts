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
 * - Statuses S01–S13 mewakili tahapan pengajuan hibah internal dari pengajuan sampai selesai.
 * - Categories mengikuti 10 bidang prioritas nasional (Pangan s.d. SosHum–Seni–Pendidikan).
 * - Dummy proposals mencakup ≥6 entri dengan berbagai status, flags approval dan bank info sejak status ≥ S07.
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
  { id: 'USR-DSN-99', name: 'Prof. Yosua Immanuel', role: 'DOSEN', nidn: '0512345678', prodi: 'Teknik Informatika' },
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

  deleteDraft(proposalId: string, requesterId: string): void {
    const target = this.proposalsSubject.value.find((proposal) => proposal.id === proposalId);
    if (!target || target.userId !== requesterId || target.statusCode !== 'S01') {
      this.pushToast('warning', 'Draft hanya dapat dihapus oleh pemilik sebelum diajukan.');
      return;
    }
    this.proposalsSubject.next(this.proposalsSubject.value.filter((proposal) => proposal.id !== proposalId));
    this.pushToast('info', 'Draft proposal berhasil dihapus.');
  }

  createAnnouncement(payload: { title: string; content: string; targetRoles: (Role | 'ALL')[] }): void {
    const id = `ANC-${(this.announcementsSubject.value.length + 1).toString().padStart(3, '0')}`;
    this.announcementsSubject.next([
      {
        id,
        title: payload.title,
        content: payload.content,
        targetRoles: payload.targetRoles.length ? (payload.targetRoles as Role[]) : ['ALL'],
        publishDate: new Date().toISOString()
      },
      ...this.announcementsSubject.value
    ]);
    this.pushToast('success', 'Pengumuman baru berhasil ditambahkan.');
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
