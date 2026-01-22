import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Observable, switchMap } from 'rxjs';
import Swal from 'sweetalert2';
import { AuthStateService } from '../core/auth-state.service';
import { FirestoreService } from '../core/firestore.service';
import { Proposal } from '../core/types';

@Component({
  selector: 'app-monev-upload',
  templateUrl: './monev-upload.component.html',
  styleUrls: ['./monev-upload.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MonevUploadComponent {
  private readonly fb = inject(FormBuilder);
  private readonly firestoreService = inject(FirestoreService);
  private readonly authState = inject(AuthStateService);

  readonly proposals$: Observable<Proposal[]> = this.authState.currentUser$.pipe(
    switchMap((user) => this.firestoreService.getProposalsByRole('DOSEN', user.id))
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
      await this.firestoreService.uploadMonev(value.proposalId, {
        fileName: value.fileName
      });
      await Swal.fire('Berhasil', 'Monev berhasil diupload', 'success');
      this.form.patchValue({ fileName: '' });
    } catch (error) {
      await Swal.fire('Error', 'Gagal upload monev', 'error');
    }
  }
}
