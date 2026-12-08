import { Injectable, inject } from '@angular/core';
import { FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { faLeaf, faChevronDown, faCheck, faXmark } from '@fortawesome/free-solid-svg-icons';
import { faCircleCheck } from '@fortawesome/free-regular-svg-icons';
import { faGithub } from '@fortawesome/free-brands-svg-icons';

/** Central place to register Font Awesome icons used across the app. */
@Injectable({ providedIn: 'root' })
export class IconsService {
  private readonly library = inject(FaIconLibrary);

  register(): void {
    this.library.addIcons(faLeaf, faChevronDown, faCheck, faXmark, faCircleCheck, faGithub);
  }
}
