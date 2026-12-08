import { Component } from '@angular/core';
import { AboutComponent } from './components/about/about.component';
import { CapabilitiesComponent } from './components/capabilities/capabilities.component';
import { CarbonCalculatorComponent } from './components/carbon-calculator/carbon-calculator.component';
import { ContactSectionComponent } from './components/contact-section/contact-section.component';
import { FinalCtaComponent } from './components/final-cta/final-cta.component';
import { HeroComponent } from './components/hero/hero.component';
import { HowItWorksComponent } from './components/how-it-works/how-it-works.component';

/** Landing page (Figma frame 224-1056) — composes the sections only. */
@Component({
  selector: 'app-landing',
  imports: [
    HeroComponent,
    AboutComponent,
    CapabilitiesComponent,
    HowItWorksComponent,
    CarbonCalculatorComponent,
    ContactSectionComponent,
    FinalCtaComponent,
  ],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.css',
})
export class LandingComponent {}
