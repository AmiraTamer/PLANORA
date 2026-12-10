import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { LanguageService } from '../../core/services/language.service';
import { ThemeService } from '../../core/services/theme.service';
import { SvgIconComponent } from '../../shared/components/svg-icon/svg-icon.component';

/**
 * Auth pages (Figma frames 268-4 / 268-67 / 268-145):
 * brand panel on the start side + form panel (language / theme buttons + <router-outlet>).
 */
@Component({
  selector: 'app-auth-layout',
  imports: [RouterOutlet, RouterLink, FontAwesomeModule, TranslatePipe, SvgIconComponent],
  templateUrl: './auth-layout.component.html',
  styleUrl: './auth-layout.component.css',
})
export class AuthLayoutComponent {
  readonly languageService = inject(LanguageService);
  readonly themeService = inject(ThemeService);
}
