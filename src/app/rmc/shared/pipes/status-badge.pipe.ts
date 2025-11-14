import { Pipe, PipeTransform } from '@angular/core';
import { ProposalStatusCode } from '../../core/types';
import { STATUS_MAP } from '../../core/status.constants';

@Pipe({
  name: 'statusBadge'
})
export class StatusBadgePipe implements PipeTransform {
  transform(code: ProposalStatusCode | null | undefined): string {
    if (!code) {
      return '-';
    }
    return STATUS_MAP[code]?.label ?? code;
  }
}
