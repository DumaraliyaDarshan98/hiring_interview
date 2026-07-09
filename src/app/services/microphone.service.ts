import { Injectable } from '@angular/core';
import { MicrophoneData } from '../interfaces/microphone-data.interface';

@Injectable({ providedIn: 'root' })
export class MicrophoneService {
  private microphoneData: MicrophoneData = {
    permissionGranted: false,
    timestamp: null,
  };

  getMicrophone(): MicrophoneData {
    return { ...this.microphoneData };
  }

  async requestMicrophone(): Promise<MicrophoneData> {
    if (!navigator.mediaDevices?.getUserMedia) {
      this.microphoneData = {
        permissionGranted: false,
        timestamp: null,
      };
      return this.getMicrophone();
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((track) => track.stop());

      this.microphoneData = {
        permissionGranted: true,
        timestamp: new Date().toISOString(),
      };
    } catch {
      this.microphoneData = {
        permissionGranted: false,
        timestamp: null,
      };
    }

    return this.getMicrophone();
  }
}
