import { Component } from '@angular/core';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { HeadingKeys } from '../../../../core/models/heading.interface';
import { SectionHeadingComponent } from '../../../../shared/components/section-heading/section-heading.component';
import { PROCESS_STEPS } from '../../data/landing.content';

@Component({
  selector: 'app-how-it-works',
  imports: [TranslatePipe, SectionHeadingComponent],
  templateUrl: './how-it-works.component.html',
  styleUrl: './how-it-works.component.css',
  host: { class: 'block' },
})
export class HowItWorksComponent {
  stepsList = PROCESS_STEPS;
  title: HeadingKeys = {
    before: 'process.titleBefore',
    highlight: 'process.titleHighlight',
    after: 'process.titleAfter',
  };
}
