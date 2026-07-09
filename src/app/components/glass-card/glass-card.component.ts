import { Component, input } from '@angular/core';

@Component({
  selector: 'app-glass-card',
  standalone: true,
  template: `
    <div class="glass-card" [class.glass-card--hover]="hoverable()">
      <ng-content />
    </div>
  `,
  styleUrl: './glass-card.component.scss',
})
export class GlassCardComponent {
  readonly hoverable = input(false);
}
