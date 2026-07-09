import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { LocationService } from '../services/location.service';
import { MicrophoneService } from '../services/microphone.service';

export const permissionsGuard: CanActivateFn = () => {
  const router = inject(Router);
  const locationService = inject(LocationService);
  const microphoneService = inject(MicrophoneService);

  const locationGranted = locationService.getLocation().permissionGranted;
  const microphoneGranted = microphoneService.getMicrophone().permissionGranted;

  if (locationGranted && microphoneGranted) {
    return true;
  }

  return router.createUrlTree(['/']);
};
