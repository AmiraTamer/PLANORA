import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

/**
 * Initializes Flowbite's vanilla-JS components (dropdowns, modals, ...) in the browser only.
 * Flowbite touches `window`/`document`, so it is imported lazily and never runs during SSR.
 * Call `init()` from `afterNextRender()` in any component whose template uses data-* Flowbite attributes.
 */
@Injectable({ providedIn: 'root' })
export class FlowbiteService {
  private readonly platformId = inject(PLATFORM_ID);

  async init(): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    const { initFlowbite } = await import('flowbite');
    initFlowbite();
  }
}
