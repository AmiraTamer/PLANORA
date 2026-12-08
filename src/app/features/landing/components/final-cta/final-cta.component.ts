import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { HeadingKeys } from '../../../../core/models/heading.interface';
import { FUTURE_ROUTES } from '../../../../core/models/nav-link.interface';
import { SectionHeadingComponent } from '../../../../shared/components/section-heading/section-heading.component';
import { SvgIconComponent } from '../../../../shared/components/svg-icon/svg-icon.component';

@Component({
  selector: 'app-final-cta',
  imports: [RouterLink, TranslatePipe, SectionHeadingComponent, SvgIconComponent],
  templateUrl: './final-cta.component.html',
  styleUrl: './final-cta.component.css',
  host: { class: 'block' },
})
export class FinalCtaComponent {
  registerRoute = FUTURE_ROUTES.register;
  title: HeadingKeys = {
    before: 'cta.titleBefore',
    highlight: 'cta.titleHighlight',
    after: 'cta.titleAfter',
  };
}
