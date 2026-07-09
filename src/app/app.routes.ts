import { Routes } from '@angular/router';
import { permissionsGuard } from './guards/permissions.guard';
import { LandingPage } from './pages/landing/landing.page';
import { AssessmentPage } from './pages/assessment/assessment.page';
import { SuccessPage } from './pages/success/success.page';

export const routes: Routes = [
  { path: '', component: LandingPage },
  { path: 'assessment', component: AssessmentPage, canActivate: [permissionsGuard] },
  { path: 'success', component: SuccessPage },
  { path: '**', redirectTo: '' },
];
