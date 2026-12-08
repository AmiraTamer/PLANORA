import { ChangeDetectionStrategy, Component, afterNextRender, inject } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { FlowbiteService } from '../../../../core/services/flowbite.service';

/**
 * TEMPORARY setup-verification page.
 * Replace with the real landing page from Figma in Phase 2.
 */
@Component({
  selector: 'app-landing-page',
  imports: [FontAwesomeModule],
  templateUrl: './landing-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LandingPage {
  private readonly flowbite = inject(FlowbiteService);

  constructor() {
    afterNextRender(() => {
      void this.flowbite.init();
    });
  }
}
