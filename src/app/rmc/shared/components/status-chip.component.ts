import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { ProposalStatusCode } from '../../core/types';
import { STATUS_MAP } from '../../core/status.constants';

@Component({
  selector: 'app-status-chip',
  templateUrl: './status-chip.component.html',
  styleUrls: ['./status-chip.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class StatusChipComponent {
  @Input({ required: true }) statusCode!: ProposalStatusCode;

  get chipClass(): string {
    const order = STATUS_MAP[this.statusCode]?.order ?? 0;
    if (order <= 1) {
      return 'bg-secondary-subtle text-secondary';
    }
    if (order === 2) {
      return 'bg-info-subtle text-info';
    }
    if (order === 3) {
      return 'bg-warning-subtle text-warning';
    }
    if (order === 4) {
      return 'bg-danger-subtle text-danger';
    }
    if (order >= 7 && order <= 8) {
      return 'bg-success-subtle text-success';
    }
    return 'bg-primary-subtle text-primary';
  }
}
