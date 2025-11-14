import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-file-badge',
  templateUrl: './file-badge.component.html',
  styleUrls: ['./file-badge.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FileBadgeComponent {
  @Input() fileName?: string | null;
}
