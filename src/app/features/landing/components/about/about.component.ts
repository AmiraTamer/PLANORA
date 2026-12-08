import { Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { HeadingKeys } from '../../../../core/models/heading.interface';
import { SectionHeadingComponent } from '../../../../shared/components/section-heading/section-heading.component';

@Component({
  selector: 'app-about',
  imports: [NgOptimizedImage, TranslatePipe, SectionHeadingComponent],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css',
  host: { class: 'block' },
})
export class AboutComponent {
  title: HeadingKeys = {
    before: 'about.titleBefore',
    highlight: 'about.titleHighlight',
    after: 'about.titleAfter',
  };
}
