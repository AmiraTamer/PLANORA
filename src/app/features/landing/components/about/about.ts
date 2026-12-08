import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { SectionHeading } from '../../../../shared/components/section-heading/section-heading';

@Component({
  selector: 'app-about',
  imports: [NgOptimizedImage, TranslatePipe, SectionHeading],
  templateUrl: './about.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class About {
  protected readonly title = { before: 'about.titleBefore', highlight: 'about.titleHighlight', after: 'about.titleAfter' };
}
