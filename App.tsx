/**
 * Street Mall App
 * React Native Developer Assignment
 *
 * @format
 */

import React, { useEffect } from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { AppNavigator } from './src/navigation/AppNavigator';
import { colors } from './src/theme';
import { locationService } from './src/utils/LocationService';
import { useAppStore } from './src/store/appStore';

function App() {
  console.log('App component rendering...');
  
  const { setUserLocation } = useAppStore();

  useEffect(() => {
    const initializeApp = async () => {
      console.log('Initializing StreetMall App...');
      
      console.log('Getting user location...');
      const getUserLocation = async () => {
        try {
          const location = await locationService.getCurrentLocation();
          if (location) {
            setUserLocation(location);
          }
        } catch (error) {
          console.log('Could not get location, continuing without it');
        }
      };

      await getUserLocation();
      console.log('App initialization complete');
    };

    initializeApp().catch((error) => {
      console.error('App initialization failed:', error);
    });
  }, [setUserLocation]);

  return (
    <View style={styles.container}>
      <StatusBar 
        barStyle="light-content" 
        backgroundColor={colors.primary}
      />
      <AppNavigator />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
});

export default App;
