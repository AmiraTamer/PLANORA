import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { SectionHeading } from '../../../../shared/components/section-heading/section-heading';
import { SvgIcon } from '../../../../shared/components/svg-icon/svg-icon';
import { FUTURE_ROUTES } from '../../../../shared/models/nav-link.model';

@Component({
  selector: 'app-final-cta',
  imports: [RouterLink, TranslatePipe, SectionHeading, SvgIcon],
  template: `
    <section class="bg-band px-4 py-16 md:py-20" aria-labelledby="cta-title">
      <div class="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
        <app-section-heading eyebrow="" [title]="title" subtitle="cta.subtitle" [inverted]="true" headingId="cta-title" />
        <div class="pt-4">
          <a [routerLink]="register" class="btn btn-primary btn-lg">
            <span data-i18n>{{ 'cta.button' | t }}</span>
            <app-svg-icon name="arrow-right" class="rtl:-scale-x-100" />
          </a>
        </div>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class FinalCta {
  protected readonly register = FUTURE_ROUTES.register;
  protected readonly title = { before: 'cta.titleBefore', highlight: 'cta.titleHighlight', after: 'cta.titleAfter' };
}
