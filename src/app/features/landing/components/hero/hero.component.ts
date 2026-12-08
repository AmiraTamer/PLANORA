import { Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { SvgIconComponent } from '../../../../shared/components/svg-icon/svg-icon.component';
import { HERO_PILLARS } from '../../data/landing.content';

@Component({
  selector: 'app-hero',
  imports: [NgOptimizedImage, RouterLink, TranslatePipe, SvgIconComponent],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css',
  host: { class: 'block' },
})
export class HeroComponent {
  pillarsList = HERO_PILLARS;
}
