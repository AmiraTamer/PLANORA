import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { FooterColumn, FUTURE_ROUTES } from '../../core/models/nav-link.interface';
import { LanguageService } from '../../core/services/language.service';
import { ThemeService } from '../../core/services/theme.service';
import { SvgIconComponent } from '../../shared/components/svg-icon/svg-icon.component';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, FontAwesomeModule, TranslatePipe, SvgIconComponent],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
  host: { class: 'block' },
})
export class FooterComponent {
  readonly languageService = inject(LanguageService);
  readonly themeService = inject(ThemeService);

  footerColumns: FooterColumn[] = [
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
