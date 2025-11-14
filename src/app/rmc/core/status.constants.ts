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
