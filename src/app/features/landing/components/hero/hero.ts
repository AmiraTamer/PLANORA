import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { SvgIcon } from '../../../../shared/components/svg-icon/svg-icon';
import { HERO_PILLARS } from '../../data/landing.content';

@Component({
  selector: 'app-hero',
  imports: [NgOptimizedImage, RouterLink, TranslatePipe, SvgIcon],
  templateUrl: './hero.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class Hero {
  protected readonly pillars = HERO_PILLARS;
}
