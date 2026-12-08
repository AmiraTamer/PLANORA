import { ChangeDetectionStrategy, Component } from '@angular/core';
import { About } from '../../components/about/about';
import { Capabilities } from '../../components/capabilities/capabilities';
import { CarbonCalculator } from '../../components/carbon-calculator/carbon-calculator';
import { ContactSection } from '../../components/contact-section/contact-section';
import { FinalCta } from '../../components/final-cta/final-cta';
import { Hero } from '../../components/hero/hero';
import { HowItWorks } from '../../components/how-it-works/how-it-works';

/** Landing page (Figma frame 224-1056) — composes the sections only. */
@Component({
  selector: 'app-landing-page',
  imports: [Hero, About, Capabilities, HowItWorks, CarbonCalculator, ContactSection, FinalCta],
  template: `
    <app-hero />
    <app-about />
    <app-capabilities />
    <app-how-it-works />
    <app-carbon-calculator />
    <app-contact-section />
    <app-final-cta />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LandingPage {}
