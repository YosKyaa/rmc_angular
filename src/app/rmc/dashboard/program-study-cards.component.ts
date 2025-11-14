import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { MockDbService } from '../core/mock-db.service';
import { ProgramStudyAggregate } from '../core/types';

@Component({
  selector: 'app-program-study-cards',
  templateUrl: './program-study-cards.component.html',
  styleUrls: ['./program-study-cards.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProgramStudyCardsComponent {
  private readonly mockDb = inject(MockDbService);
  private readonly router = inject(Router);

  readonly aggregates$: Observable<ProgramStudyAggregate[]> = this.mockDb.getProgramStudyAggregate();

  navigateToProdi(prodi: string): void {
    this.router.navigate(['/rmc/proposals'], { queryParams: { prodi } });
  }
}
