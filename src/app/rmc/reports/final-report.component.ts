import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Observable, combineLatest, map, switchMap } from 'rxjs';
import Swal from 'sweetalert2';
import { AuthStateService } from '../core/auth-state.service';
import { FirestoreService } from '../core/firestore.service';
import { Proposal } from '../core/types';

@Component({
  selector: 'app-final-report',
  templateUrl: './final-report.component.html',
  styleUrls: ['./final-report.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FinalReportComponent {
  private readonly fb = inject(FormBuilder);
  private readonly firestoreService = inject(FirestoreService);
  private readonly authState = inject(AuthStateService);

  readonly role$ = this.authState.currentRole$;
  readonly proposals$: Observable<Proposal[]> = combineLatest([
    this.role$,
    this.authState.currentUser$
  ]).pipe(
    switchMap(([role, user]) => this.firestoreService.getProposalsByRole(role, user.id)),
    map((proposals) => proposals.filter((proposal) => ['S09', 'S10', 'S11', 'S12', 'S13'].includes(proposal.statusCode)))
  );

  readonly form = this.fb.nonNullable.group({
    proposalId: ['', Validators.required],
    fileName: ['', Validators.required]
  });

  async upload(): Promise<void> {
    if (!this.form.valid) {
      return;
    }
    
    const value = this.form.getRawValue();
    
    try {
      await this.firestoreService.uploadFinalReport(value.proposalId, {
        fileName: value.fileName
      });
      await Swal.fire('Berhasil', 'Laporan akhir berhasil diupload', 'success');
      this.form.patchValue({ fileName: '' });
    } catch (error) {
      await Swal.fire('Error', 'Gagal upload laporan akhir', 'error');
    }
  }

  async complete(proposalId: string): Promise<void> {
    const result = await Swal.fire({
      title: 'Selesaikan proposal?',
      text: 'Tandai proposal ini sebagai selesai',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Ya, selesaikan',
      cancelButtonText: 'Batal'
    });
    
    if (!result.isConfirmed) {
      return;
    }
    
    try {
      await this.firestoreService.completeProposal(proposalId);
      await Swal.fire('Berhasil', 'Proposal selesai!', 'success');
    } catch (error) {
      await Swal.fire('Error', 'Gagal menyelesaikan proposal', 'error');
    }
  }
}
