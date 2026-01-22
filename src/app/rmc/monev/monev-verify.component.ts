import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Observable, combineLatest, map, switchMap } from 'rxjs';
import Swal from 'sweetalert2';
import { AuthStateService } from '../core/auth-state.service';
import { FirestoreService } from '../core/firestore.service';
import { Proposal } from '../core/types';

@Component({
  selector: 'app-monev-verify',
  templateUrl: './monev-verify.component.html',
  styleUrls: ['./monev-verify.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MonevVerifyComponent {
  private readonly firestoreService = inject(FirestoreService);
  private readonly authState = inject(AuthStateService);

  readonly commentMap: Record<string, string> = {};
  readonly proposals$: Observable<Proposal[]> = combineLatest([
    this.authState.currentRole$,
    this.authState.currentUser$
  ]).pipe(
    switchMap(([role, user]) => this.firestoreService.getProposalsByRole(role, user.id)),
    map((proposals) => proposals.filter((proposal) => proposal.documents.Monev))
  );

  async verify(proposalId: string): Promise<void> {
    try {
      await this.firestoreService.verifyMonev(proposalId, this.commentMap[proposalId] ?? '');
      await Swal.fire('Berhasil', 'Monev berhasil diverifikasi', 'success');
      this.commentMap[proposalId] = '';
    } catch (error) {
      await Swal.fire('Error', 'Gagal verifikasi monev', 'error');
    }
  }
}
