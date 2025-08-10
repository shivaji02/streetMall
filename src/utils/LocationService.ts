import { Alert, Platform, PermissionsAndroid } from 'react-native';
import Geolocation from '@react-native-community/geolocation';
import { Location } from '../types';

class LocationService {
  async requestLocationPermission(): Promise<boolean> {
    if (Platform.OS === 'ios') {
      return true; // iOS permissions are handled in Info.plist
    }

    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: 'Location Permission',
          message: 'This app needs access to your location to find nearby merchants.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        }
      );

      return granted === PermissionsAndroid.RESULTS.GRANTED;
    } catch (err) {
      console.error('Error requesting location permission:', err);
      return false;
    }
  }

  async getCurrentLocation(): Promise<Location | null> {
    const hasPermission = await this.requestLocationPermission();
    
    if (!hasPermission) {
      Alert.alert(
        'Location Permission Required',
        'Please enable location access to find nearby merchants.'
      );
      return null;
    }

    return new Promise((resolve) => {
      Geolocation.getCurrentPosition(
        (position: any) => {
          const { latitude, longitude } = position.coords;
          resolve({ latitude, longitude });
        },
        (error: any) => {
          console.error('Error getting current location:', error);
          Alert.alert(
            'Location Error',
            'Unable to get your current location. Please try again.'
          );
          resolve(null);
        },
        {
          enableHighAccuracy: true,
          timeout: 15000,
          maximumAge: 10000,
        }
      );
    });
  }

  watchLocation(
    callback: (location: Location) => void,
    errorCallback?: (error: any) => void
  ): number {
    return Geolocation.watchPosition(
      (position: any) => {
        const { latitude, longitude } = position.coords;
        callback({ latitude, longitude });
      },
      (error: any) => {
        console.error('Error watching location:', error);
        if (errorCallback) {
          errorCallback(error);
        }
      },
      {
        enableHighAccuracy: true,
        distanceFilter: 100, // Update every 100 meters
        interval: 30000, // Update every 30 seconds
      }
    );
  }

  clearWatch(watchId: number) {
    Geolocation.clearWatch(watchId);
  }
}

export const locationService = new LocationService();
