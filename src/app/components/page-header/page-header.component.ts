import { Component, input } from '@angular/core';
import { BRAND } from '../../constants/brand.constants';

@Component({
  selector: 'app-page-header',
  standalone: true,
  template: `
    <header class="page-header">
      <div class="page-header__brand">
        <a
          class="page-header__logo"
          [href]="brand.websiteUrl"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img [src]="brand.logo" [alt]="brand.name" />
        </a>
        <div class="page-header__text">
          <h1 class="page-header__company">{{ brand.name }}</h1>
          <a
            class="page-header__website"
            [href]="brand.websiteUrl"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ brand.website }}
          </a>
        </div>
      </div>
      @if (subtitle()) {
        <p class="page-header__subtitle">{{ subtitle() }}</p>
      }
    </header>
  `,
  styleUrl: './page-header.component.scss',
})
export class PageHeaderComponent {
  readonly brand = BRAND;
  readonly subtitle = input<string>('');
}
