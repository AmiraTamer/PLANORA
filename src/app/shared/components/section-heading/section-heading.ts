import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslatePipe } from '../../../core/i18n/translate.pipe';
import { HeadingKeys } from '../../models/heading.model';

/**
 * Eyebrow + serif H2 (with italic highlight) + optional subtitle.
 * Used by every landing section. All inputs are translation keys.
 */
@Component({
  selector: 'app-section-heading',
  imports: [TranslatePipe],
  templateUrl: './section-heading.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class SectionHeading {
  readonly eyebrow = input.required<string>();
  readonly title = input.required<HeadingKeys>();
  readonly subtitle = input<string>();
  readonly align = input<'center' | 'start'>('center');
  /** Use inside dark navy bands. */
  readonly inverted = input(false);
  readonly headingId = input<string>();
}
