import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { CategoryAggregate } from '../core/types';
import { MockDbService } from '../core/mock-db.service';

@Component({
  selector: 'app-category-cards',
  templateUrl: './category-cards.component.html',
  styleUrls: ['./category-cards.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CategoryCardsComponent {
  private readonly mockDb = inject(MockDbService);
  private readonly router = inject(Router);

  readonly aggregates$: Observable<CategoryAggregate[]> = this.mockDb.getCategoryAggregate();

  navigateToCategory(category: string): void {
    this.router.navigate(['/rmc/proposals'], { queryParams: { category } });
  }
}
