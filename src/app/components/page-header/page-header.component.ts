import { Component, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-page-header',
  standalone: true,
  imports: [MatIconModule],
  template: `
    <header class="page-header">
      <div class="page-header__brand">
        <div class="page-header__logo">
          <mat-icon>hub</mat-icon>
        </div>
        <div class="page-header__text">
          <h1 class="page-header__company">WhyQNext</h1>
          <p class="page-header__tagline">Build the Next Generation IT Solutions</p>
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
  readonly subtitle = input<string>('');
}
