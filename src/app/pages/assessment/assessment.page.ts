import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { GlassCardComponent } from '../../components/glass-card/glass-card.component';
import { PageHeaderComponent } from '../../components/page-header/page-header.component';
import { QuestionCardComponent } from '../../components/question-card/question-card.component';
import { ASSESSMENT_QUESTIONS } from '../../models/assessment-questions.data';
import { BrowserInfoService } from '../../services/browser-info.service';
import { EmailService } from '../../services/email.service';
import { LocationService } from '../../services/location.service';
import { MicrophoneService } from '../../services/microphone.service';

@Component({
  selector: 'app-assessment',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    GlassCardComponent,
    PageHeaderComponent,
    QuestionCardComponent,
  ],
  templateUrl: './assessment.page.html',
  styleUrl: './assessment.page.scss',
})
export class AssessmentPage {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly emailService = inject(EmailService);
  private readonly locationService = inject(LocationService);
  private readonly microphoneService = inject(MicrophoneService);
  private readonly browserInfoService = inject(BrowserInfoService);
  private readonly snackBar = inject(MatSnackBar);

  readonly questions = ASSESSMENT_QUESTIONS;
  readonly isSubmitting = signal(false);
  readonly answers = signal<Record<number, string>>({});

  readonly candidateForm = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    mobile: ['', [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)]],
    city: ['', Validators.required],
    yearsOfExperience: ['', [Validators.required, Validators.min(0), Validators.max(50)]],
    currentCompany: ['', Validators.required],
    currentCtc: ['', Validators.required],
    expectedCtc: ['', Validators.required],
    noticePeriod: ['', Validators.required],
    skills: ['', [Validators.required, Validators.minLength(3)]],
  });

  updateAnswer(questionId: number, value: string): void {
    this.answers.update((current) => ({ ...current, [questionId]: value }));
  }

  async submitAssessment(): Promise<void> {
    if (this.candidateForm.invalid) {
      this.candidateForm.markAllAsTouched();
      this.snackBar.open('Please fill in all required candidate details.', 'Close', {
        duration: 4000,
        panelClass: 'snack-error',
      });
      return;
    }

    const unanswered = this.questions.filter((q) => !this.answers()[q.id]?.trim());
    if (unanswered.length > 0) {
      this.snackBar.open('Please answer all assessment questions before submitting.', 'Close', {
        duration: 4000,
        panelClass: 'snack-error',
      });
      return;
    }

    this.isSubmitting.set(true);

    try {
      const formValue = this.candidateForm.getRawValue();
      await this.emailService.sendAssessment({
        candidate: {
          fullName: formValue.fullName!,
          email: formValue.email!,
          mobile: formValue.mobile!,
          city: formValue.city!,
          yearsOfExperience: Number(formValue.yearsOfExperience),
          currentCompany: formValue.currentCompany!,
          currentCtc: formValue.currentCtc!,
          expectedCtc: formValue.expectedCtc!,
          noticePeriod: formValue.noticePeriod!,
          skills: formValue.skills!,
        },
        location: this.locationService.getLocation(),
        microphone: this.microphoneService.getMicrophone(),
        browserInfo: this.browserInfoService.collect(),
        answers: this.answers(),
      });

      this.router.navigate(['/success']);
    } catch {
      this.snackBar.open(
        'Failed to submit assessment. Please check EmailJS configuration and try again.',
        'Close',
        { duration: 5000, panelClass: 'snack-error' }
      );
    } finally {
      this.isSubmitting.set(false);
    }
  }
}
