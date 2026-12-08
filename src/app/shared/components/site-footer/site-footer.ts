import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { TranslatePipe } from '../../../core/i18n/translate.pipe';
import { LanguageService } from '../../../core/services/language.service';
import { ThemeService } from '../../../core/services/theme.service';
import { FUTURE_ROUTES } from '../../models/nav-link.model';
import { SvgIcon } from '../svg-icon/svg-icon';

interface FooterLink {
  labelKey: string;
  route: string;
  fragment?: string;
}

interface FooterColumn {
  headingKey: string;
  links: FooterLink[];
}

@Component({
  selector: 'app-site-footer',
  imports: [RouterLink, FontAwesomeModule, TranslatePipe, SvgIcon],
  templateUrl: './site-footer.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class SiteFooter {
  protected readonly language = inject(LanguageService);
  protected readonly theme = inject(ThemeService);

  protected readonly columns: FooterColumn[] = [
    {
      headingKey: 'footer.explore',
      links: [
        { labelKey: 'nav.home', route: '/', fragment: 'home' },
        { labelKey: 'nav.about', route: '/', fragment: 'about' },
        { labelKey: 'nav.howItWorks', route: '/', fragment: 'how-it-works' },
        { labelKey: 'nav.calculator', route: '/', fragment: 'calculator' },
      ],
    },
    {
      headingKey: 'footer.platform',
      links: [
        { labelKey: 'footer.capabilities', route: '/', fragment: 'platform' },
        // TODO: dedicated sections/pages are not designed yet -> link to the platform section.
        { labelKey: 'footer.compliance', route: '/', fragment: 'platform' },
        { labelKey: 'footer.experience', route: '/', fragment: 'platform' },
      ],
    },
    {
      headingKey: 'footer.resources',
      links: [
        { labelKey: 'nav.contact', route: '/', fragment: 'contact' },
        { labelKey: 'nav.signIn', route: FUTURE_ROUTES.signIn },
        { labelKey: 'footer.createAccount', route: FUTURE_ROUTES.register },
      ],
    },
    {
      headingKey: 'footer.legal',
      links: [
        { labelKey: 'footer.privacy', route: FUTURE_ROUTES.privacy },
        { labelKey: 'footer.terms', route: FUTURE_ROUTES.terms },
        { labelKey: 'footer.security', route: FUTURE_ROUTES.security },
      ],
    },
  ];
}
