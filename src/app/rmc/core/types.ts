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

// Permissions for granular access control
export type Permission =
  | 'view_proposals'
  | 'create_proposals'
  | 'edit_proposals'
  | 'delete_proposals'
  | 'review_proposals'
  | 'approve_proposals'
  | 'manage_users'
  | 'manage_roles'
  | 'view_reports'
  | 'manage_announcements'
  | 'manage_disbursement';

export interface UserPermissions {
  [key: string]: boolean;
}

export interface User {
  id: string;
  name: string;
  role: Role;
  nidn: string;
  prodi: string;
  email?: string;
  phone?: string;
  permissions?: UserPermissions;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
  createdBy?: string;
  lastLogin?: string;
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

// Default permissions per role
export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  ADMIN: [
    'view_proposals',
    'create_proposals',
    'edit_proposals',
    'delete_proposals',
    'review_proposals',
    'approve_proposals',
    'manage_users',
    'manage_roles',
    'view_reports',
    'manage_announcements',
    'manage_disbursement'
  ],
  DOSEN: ['view_proposals', 'create_proposals', 'edit_proposals', 'view_reports'],
  REVIEWER: ['view_proposals', 'review_proposals', 'view_reports'],
  WAREK1: ['view_proposals', 'review_proposals', 'approve_proposals', 'view_reports'],
  WAREK2: ['view_proposals', 'approve_proposals', 'view_reports', 'manage_disbursement']
};

export interface UserFilter {
  search?: string;
  role?: Role;
  prodi?: string;
  isActive?: boolean;
}
