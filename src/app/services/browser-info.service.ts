import { Injectable } from '@angular/core';
import { BrowserInfo } from '../interfaces/browser-info.interface';

@Injectable({ providedIn: 'root' })
export class BrowserInfoService {
  collect(): BrowserInfo {
    return {
      userAgent: navigator.userAgent,
      platform: navigator.platform,
      language: navigator.language,
      screenResolution: `${window.screen.width} x ${window.screen.height}`,
    };
  }
}
