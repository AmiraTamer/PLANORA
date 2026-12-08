import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { SectionHeading } from '../../../../shared/components/section-heading/section-heading';
import { SvgIcon } from '../../../../shared/components/svg-icon/svg-icon';
import { CAPABILITIES } from '../../data/landing.content';

@Component({
  selector: 'app-capabilities',
  imports: [TranslatePipe, SectionHeading, SvgIcon],
  templateUrl: './capabilities.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class Capabilities {
  protected readonly items = CAPABILITIES;
  protected readonly title = {
    before: 'capabilities.titleBefore',
    highlight: 'capabilities.titleHighlight',
    after: 'capabilities.titleAfter',
  };
}
