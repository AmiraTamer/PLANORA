import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/** Icon names exported from Figma into public/assets/icons/*.svg */
export type IconName =
  | 'language'
  | 'theme-moon'
  | 'hero-scope'
  | 'hero-analytics'
  | 'hero-audit'
  | 'hero-cta-arrow'
  | 'cap-data'
  | 'cap-scope'
  | 'cap-document'
  | 'cap-analytics'
  | 'cap-reduction'
  | 'cap-reporting'
  | 'contact-email'
  | 'contact-phone'
  | 'contact-office'
  | 'send'
  | 'arrow-right';

/**
 * Renders a single-color Figma icon as a CSS mask, so it takes `currentColor`
 * (colour it with Tailwind `text-*`). Same DOM on server and browser -> hydration-safe.
 */
@Component({
  selector: 'app-svg-icon',
  template: '',
  host: {
    'aria-hidden': 'true',
    class: 'inline-block shrink-0 bg-current',
    '[style.width.px]': 'size()',
    '[style.height.px]': 'size()',
    '[style.mask]': 'mask()',
    '[style.-webkit-mask]': 'mask()',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SvgIcon {
  readonly name = input.required<IconName>();
  readonly size = input(16);

  protected readonly mask = computed(() => `url(/assets/icons/${this.name()}.svg) center / contain no-repeat`);
}
