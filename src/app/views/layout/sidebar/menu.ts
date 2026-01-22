import { MenuItem } from './menu.model';

export const MENU: MenuItem[] = [
  {
    label: 'RMC',
    isTitle: true
  },
  {
    label: 'Dashboard',
    icon: 'home',
    link: '/rmc/dashboard'
  },
  {
    label: 'Pengumuman',
    icon: 'bell',
    subItems: [
      { label: 'Daftar Pengumuman', link: '/rmc/pengumuman' },
      { label: 'Tambah Pengumuman', link: '/rmc/pengumuman/new' }
    ]
  },
  {
    label: 'Pengajuan Proposal',
    icon: 'file-text',
    subItems: [
      { label: 'Daftar Proposal', link: '/rmc/proposals' },
      { label: 'Ajukan Proposal', link: '/rmc/proposals/new' }
    ]
  },
  {
    label: 'Review',
    icon: 'check-square',
    link: '/rmc/review'
  },
  {
    label: 'Persetujuan',
    icon: 'layers',
    subItems: [
      { label: 'Warek I', link: '/rmc/approvals/w1' },
      { label: 'Warek II', link: '/rmc/approvals/w2' }
    ]
  },
  {
    label: 'Pencairan Dana',
    icon: 'credit-card',
    link: '/rmc/disbursement'
  },
  {
    label: 'Monitoring & Laporan',
    icon: 'bar-chart-2',
    subItems: [
      { label: 'Monev - Upload', link: '/rmc/monev/upload' },
      { label: 'Monev - Verifikasi', link: '/rmc/monev/verify' },
      { label: 'Laporan Akhir', link: '/rmc/reports/final' }
    ]
  },
  {
    label: 'Admin',
    isTitle: true,
    roles: ['ADMIN']
  },
  {
    label: 'User Management',
    icon: 'users',
    roles: ['ADMIN'],
    subItems: [
      { label: 'Daftar User', link: '/rmc/admin/users' },
      { label: 'Tambah User', link: '/rmc/admin/users/new' }
    ]
  },
  {
    label: 'Keluar',
    icon: 'log-out',
    link: '/auth/login'
  }
];
