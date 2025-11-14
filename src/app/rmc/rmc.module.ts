import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { RmcRoutingModule } from './rmc-routing.module';
import { RmcShellComponent } from './layout/rmc-shell.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ProgramStudyCardsComponent } from './dashboard/program-study-cards.component';
import { CategoryCardsComponent } from './dashboard/category-cards.component';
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
import { StatusBadgePipe } from './shared/pipes/status-badge.pipe';
import { StatusChipComponent } from './shared/components/status-chip.component';
import { FileBadgeComponent } from './shared/components/file-badge.component';

@NgModule({
  declarations: [
    RmcShellComponent,
    DashboardComponent,
    ProgramStudyCardsComponent,
    CategoryCardsComponent,
    AnnouncementsComponent,
    AnnouncementFormComponent,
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
