import { Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { FUTURE_ROUTES, LANDING_NAV_LINKS } from '../../core/models/nav-link.interface';
import { LanguageService } from '../../core/services/language.service';
import { ThemeService } from '../../core/services/theme.service';
import { SvgIconComponent } from '../../shared/components/svg-icon/svg-icon.component';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, FontAwesomeModule, TranslatePipe, SvgIconComponent],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
  host: { class: 'sticky top-0 z-40 block' },
})
export class NavbarComponent {
  readonly languageService = inject(LanguageService);
  readonly themeService = inject(ThemeService);
  private readonly destroyRef = inject(DestroyRef);

  navLinks = LANDING_NAV_LINKS;
  futureRoutes = FUTURE_ROUTES;

  menuOpen = signal<boolean>(false);
  /** Section currently in view (browser only; empty during SSR). */
  activeFragment = signal<string>('');

  constructor() {
    // afterNextRender runs in the browser only (IntersectionObserver does not exist on the server).
    afterNextRender(() => this.watchActiveSection());
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  watchActiveSection(): void {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) {
          this.activeFragment.set(visible[0].target.id);
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    for (const link of this.navLinks) {
      const section = document.getElementById(link.fragment);
      if (section) {
        observer.observe(section);
      }
    }
    this.destroyRef.onDestroy(() => observer.disconnect());
  }
}
