import { DOCUMENT, Injectable, PLATFORM_ID, computed, effect, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type Theme = 'light' | 'dark';

/** localStorage key — also read by the inline script in src/index.html. Keep them in sync. */
export const THEME_STORAGE_KEY = 'planora.theme';

/**
 * Light/dark theme via the `.dark` class on <html> (see `@custom-variant dark` in tokens.css).
 * The inline script in index.html applies the saved theme before first paint (no flash);
 * this service keeps it in sync afterwards.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly theme = signal<Theme>(this.readSavedTheme());
  readonly isDark = computed(() => this.theme() === 'dark');

  constructor() {
    effect(() => {
      this.document.documentElement.classList.toggle('dark', this.isDark());
    });
  }

  toggle(): void {
    const next: Theme = this.isDark() ? 'light' : 'dark';
    this.theme.set(next);
    if (this.isBrowser) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        /* storage unavailable — the choice just won't persist */
      }
    }
  }

  private readSavedTheme(): Theme {
    if (!this.isBrowser) {
      return 'light';
    }
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  }
}
