import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { SectionHeading } from '../../../../shared/components/section-heading/section-heading';
import { PROCESS_STEPS } from '../../data/landing.content';

@Component({
  selector: 'app-how-it-works',
  imports: [TranslatePipe, SectionHeading],
  templateUrl: './how-it-works.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class HowItWorks {
  protected readonly steps = PROCESS_STEPS;
  protected readonly title = { before: 'process.titleBefore', highlight: 'process.titleHighlight', after: 'process.titleAfter' };
}
