import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RmcShellComponent } from './layout/rmc-shell.component';
import { RoleGuard } from './core/role.guard';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AnnouncementsComponent } from './announcements/announcements.component';
import { AnnouncementFormComponent } from './announcements/announcement-form.component';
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
import { UserManagementComponent } from './admin/user-management/user-management.component';
import { UserFormComponent } from './admin/user-form/user-form.component';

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
        path: 'pengumuman/new',
        component: AnnouncementFormComponent,
        data: { roles: ['ADMIN'] }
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
      {
        path: 'admin/users',
        component: UserManagementComponent,
        data: { roles: ['ADMIN'] }
      },
      {
        path: 'admin/users/new',
        component: UserFormComponent,
        data: { roles: ['ADMIN'] }
      },
      {
        path: 'admin/users/:id',
        component: UserFormComponent,
        data: { roles: ['ADMIN'] }
      },
      {
        path: 'admin/users/:id/edit',
        component: UserFormComponent,
        data: { roles: ['ADMIN'] }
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
