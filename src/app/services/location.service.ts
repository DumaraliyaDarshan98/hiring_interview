import { Injectable } from '@angular/core';
import { LocationData } from '../interfaces/location-data.interface';

@Injectable({ providedIn: 'root' })
export class LocationService {
  private locationData: LocationData = {
    latitude: null,
    longitude: null,
    accuracy: null,
    timestamp: null,
    permissionGranted: false,
  };

  getLocation(): LocationData {
    return { ...this.locationData };
  }

  requestLocation(): Promise<LocationData> {
    return new Promise((resolve) => {
      if (!navigator.geolocation) {
        this.locationData = {
          latitude: null,
          longitude: null,
          accuracy: null,
          timestamp: null,
          permissionGranted: false,
        };
        resolve(this.getLocation());
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          this.locationData = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
            timestamp: new Date(position.timestamp).toISOString(),
            permissionGranted: true,
          };
          resolve(this.getLocation());
        },
        () => {
          this.locationData = {
            latitude: null,
            longitude: null,
            accuracy: null,
            timestamp: null,
            permissionGranted: false,
          };
          resolve(this.getLocation());
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
      );
    });
  }
}
