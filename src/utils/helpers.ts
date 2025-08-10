import { Alert, Linking, Platform } from 'react-native';

export const openPhoneCall = (phoneNumber: string) => {
  const url = `tel:${phoneNumber}`;
  Linking.canOpenURL(url)
    .then((supported) => {
      if (supported) {
        Linking.openURL(url);
      } else {
        Alert.alert('Error', 'Phone calls are not supported on this device');
      }
    })
    .catch((err) => console.error('Error opening phone call:', err));
};

export const openMaps = (latitude: number, longitude: number, label?: string) => {
  const scheme = Platform.select({ ios: 'maps:', android: 'geo:' });
  const latLng = `${latitude},${longitude}`;
  const url = Platform.select({
    ios: `${scheme}${latLng}${label ? `?q=${encodeURIComponent(label)}` : ''}`,
    android: `${scheme}${latLng}${label ? `?q=${encodeURIComponent(label)}` : ''}`,
  });

  if (url) {
    Linking.canOpenURL(url)
      .then((supported) => {
        if (supported) {
          Linking.openURL(url);
        } else {
          // Fallback to web maps
          const webUrl = `https://maps.google.com/?q=${latitude},${longitude}`;
          Linking.openURL(webUrl);
        }
      })
      .catch((err) => console.error('Error opening maps:', err));
  }
};

export const openWebsite = (url: string) => {
  // Ensure URL has protocol
  const formattedUrl = url.startsWith('http') ? url : `https://${url}`;
  
  Linking.canOpenURL(formattedUrl)
    .then((supported) => {
      if (supported) {
        Linking.openURL(formattedUrl);
      } else {
        Alert.alert('Error', 'Cannot open this website');
      }
    })
    .catch((err) => console.error('Error opening website:', err));
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const formatDateTime = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const calculateDistance = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number => {
  const R = 6371; // Earth's radius in kilometers
  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

const toRadians = (degrees: number): number => {
  return degrees * (Math.PI / 180);
};

export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};
