import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { GlassCardComponent } from '../../components/glass-card/glass-card.component';
import { PageHeaderComponent } from '../../components/page-header/page-header.component';
import { LocationService } from '../../services/location.service';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    GlassCardComponent,
    PageHeaderComponent,
  ],
  templateUrl: './landing.page.html',
  styleUrl: './landing.page.scss',
})
export class LandingPage {
  private readonly router = inject(Router);
  private readonly locationService = inject(LocationService);

  readonly isLoading = signal(false);
  readonly currentYear = new Date().getFullYear();

  async startAssessment(): Promise<void> {
    this.isLoading.set(true);
    await this.locationService.requestLocation();
    this.isLoading.set(false);
    this.router.navigate(['/assessment']);
  }
}
