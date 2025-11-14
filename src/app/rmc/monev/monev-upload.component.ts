import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Observable, switchMap } from 'rxjs';
import { AuthStateService } from '../core/auth-state.service';
import { MockDbService } from '../core/mock-db.service';
import { Proposal } from '../core/types';

@Component({
  selector: 'app-monev-upload',
  templateUrl: './monev-upload.component.html',
  styleUrls: ['./monev-upload.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MonevUploadComponent {
  private readonly fb = inject(FormBuilder);
  private readonly mockDb = inject(MockDbService);
  private readonly authState = inject(AuthStateService);

  readonly proposals$: Observable<Proposal[]> = this.authState.currentUser$.pipe(
    switchMap((user) => this.mockDb.getProposalsByRole('DOSEN', user.id))
  );

  readonly form = this.fb.nonNullable.group({
    proposalId: ['', Validators.required],
    fileName: ['', Validators.required]
  });

  upload(): void {
    const value = this.form.getRawValue();
    this.mockDb.uploadMonev({
      proposalId: value.proposalId,
      fileName: value.fileName
    });
    this.form.patchValue({ fileName: '' });
  }
}
