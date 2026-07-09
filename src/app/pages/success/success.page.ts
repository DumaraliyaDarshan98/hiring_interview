import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { GlassCardComponent } from '../../components/glass-card/glass-card.component';
import { PageHeaderComponent } from '../../components/page-header/page-header.component';

@Component({
  selector: 'app-success',
  standalone: true,
  imports: [MatButtonModule, MatIconModule, GlassCardComponent, PageHeaderComponent],
  templateUrl: './success.page.html',
  styleUrl: './success.page.scss',
})
export class SuccessPage {
  readonly currentYear = new Date().getFullYear();
}
