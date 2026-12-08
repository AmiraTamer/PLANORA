import { Component, afterNextRender, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LanguageService } from './core/services/language.service';
import { ThemeService } from './core/services/theme.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: '<router-outlet />',
})
export class App {
  private readonly language = inject(LanguageService);

  constructor() {
    // Instantiate early so <html> lang/dir/theme are owned by the services from the first render.
    inject(ThemeService);
    // First browser render already uses the saved language -> reveal any hidden text.
    afterNextRender(() => this.language.markReady());
  }
}
