import { Component } from '@angular/core';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { HeadingKeys } from '../../../../core/models/heading.interface';
import { SectionHeadingComponent } from '../../../../shared/components/section-heading/section-heading.component';
import { SvgIconComponent } from '../../../../shared/components/svg-icon/svg-icon.component';
import { CAPABILITIES } from '../../data/landing.content';

@Component({
  selector: 'app-capabilities',
  imports: [TranslatePipe, SectionHeadingComponent, SvgIconComponent],
  templateUrl: './capabilities.component.html',
  styleUrl: './capabilities.component.css',
  host: { class: 'block' },
})
export class CapabilitiesComponent {
  capabilitiesList = CAPABILITIES;
  title: HeadingKeys = {
    before: 'capabilities.titleBefore',
    highlight: 'capabilities.titleHighlight',
    after: 'capabilities.titleAfter',
  };
}
