import { Injectable, inject } from '@angular/core';
import { FaIconLibrary } from '@fortawesome/angular-fontawesome';
import {
  faBars,
  faChevronDown,
  faCircleCheck,
  faCircleExclamation,
  faSpinner,
  faSun,
  faXmark,
} from '@fortawesome/free-solid-svg-icons';

/**
 * Font Awesome icons used where Figma has no source icon
 * (mobile menu, light-theme sun, select chevron, form states).
 * Design icons from Figma live in public/assets/icons and render through <app-svg-icon>.
 */
@Injectable({ providedIn: 'root' })
export class IconsService {
  private readonly library = inject(FaIconLibrary);

  register(): void {
    this.library.addIcons(faBars, faXmark, faSun, faChevronDown, faCircleCheck, faCircleExclamation, faSpinner);
  }
}
