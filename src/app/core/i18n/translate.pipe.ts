import { Pipe, PipeTransform, inject } from '@angular/core';
import { LanguageService } from '../services/language.service';

/**
 * `{{ 'hero.title' | t }}` — looks the key up in the active dictionary.
 * Impure on purpose: it reads the `lang` signal, so the view re-renders when the language changes.
 * Lookup is a few property reads, so this stays cheap.
 */
@Pipe({ name: 't', pure: false })
export class TranslatePipe implements PipeTransform {
  private readonly language = inject(LanguageService);

  transform(key: string): string {
    return this.language.translate(key);
  }
}
