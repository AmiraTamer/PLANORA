import { DOCUMENT, Injectable, PLATFORM_ID, computed, effect, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { AR } from '../i18n/ar';
import { EN, Translations } from '../i18n/en';

export type Language = 'en' | 'ar';

/** localStorage key — also read by the inline script in src/index.html. Keep them in sync. */
export const LANGUAGE_STORAGE_KEY = 'planora.lang';
/** Class set by the inline script in index.html to hide translatable text until Arabic is applied. */
const PENDING_CLASS = 'i18n-pending';

const DICTIONARIES: Record<Language, Translations> = { en: EN, ar: AR };

/**
 * Runtime i18n (no reload, no URL change).
 * - Server: always renders English (the prerendered HTML).
 * - Browser: reads the saved language BEFORE the first render, so hydration renders the
 *   saved language directly (text-only differences are safe for hydration).
 * - Keeps <html lang/dir> in sync; fonts follow via `html:lang(ar)` in tokens.css.
 */
@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly lang = signal<Language>(this.readSavedLanguage());
  readonly dir = computed(() => (this.lang() === 'ar' ? 'rtl' : 'ltr'));
  readonly isArabic = computed(() => this.lang() === 'ar');
  private readonly dictionary = computed(() => DICTIONARIES[this.lang()]);

  constructor() {
    effect(() => {
      const root = this.document.documentElement;
      root.lang = this.lang();
      root.dir = this.dir();
    });
  }

  setLanguage(lang: Language): void {
    this.lang.set(lang);
    if (this.isBrowser) {
      try {
        localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
      } catch {
        /* storage unavailable (private mode) — the choice just won't persist */
      }
    }
  }

  toggle(): void {
    this.setLanguage(this.lang() === 'ar' ? 'en' : 'ar');
  }

  /** Resolve a dot-path key ('hero.title'). Falls back to English, then to the key itself. */
  translate(key: string): string {
    return lookup(this.dictionary(), key) ?? lookup(EN, key) ?? key;
  }

  /** Called once after the first browser render: reveals text hidden by the inline script. */
  markReady(): void {
    this.document.documentElement.classList.remove(PENDING_CLASS);
  }

  private readSavedLanguage(): Language {
    if (!this.isBrowser) {
      return 'en';
    }
    try {
      return localStorage.getItem(LANGUAGE_STORAGE_KEY) === 'ar' ? 'ar' : 'en';
    } catch {
      return 'en';
    }
  }
}

function lookup(source: unknown, key: string): string | undefined {
  let node: unknown = source;
  for (const part of key.split('.')) {
    if (node === null || typeof node !== 'object') {
      return undefined;
    }
    node = (node as Record<string, unknown>)[part];
  }
  return typeof node === 'string' ? node : undefined;
}
