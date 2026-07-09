import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { GlassCardComponent } from '../../components/glass-card/glass-card.component';
import { PageHeaderComponent } from '../../components/page-header/page-header.component';
import { LocationService } from '../../services/location.service';
import { MicrophoneService } from '../../services/microphone.service';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    GlassCardComponent,
    PageHeaderComponent,
  ],
  templateUrl: './landing.page.html',
  styleUrl: './landing.page.scss',
})
export class LandingPage {
  private readonly router = inject(Router);
  private readonly locationService = inject(LocationService);
  private readonly microphoneService = inject(MicrophoneService);
  private readonly snackBar = inject(MatSnackBar);

  readonly isLoading = signal(false);
  readonly currentYear = new Date().getFullYear();

  async startAssessment(): Promise<void> {
    this.isLoading.set(true);

    const [location, microphone] = await Promise.all([
      this.locationService.requestLocation(),
      this.microphoneService.requestMicrophone(),
    ]);

    this.isLoading.set(false);

    if (!location.permissionGranted || !microphone.permissionGranted) {
      const denied: string[] = [];
      if (!location.permissionGranted) denied.push('location');
      if (!microphone.permissionGranted) denied.push('microphone');

      this.snackBar.open(
        `Assessment cannot start without ${denied.join(' and ')} permission. Please allow access and try again.`,
        'Close',
        { duration: 6000, panelClass: 'snack-error' }
      );
      return;
    }

    this.router.navigate(['/assessment']);
  }
}
