import React, { useRef } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { RootStackParamList } from '../types';
import { SCREEN_NAMES } from '../constants';
import { linking } from './linking';
import { NavigationService } from './NavigationService';
import { useAppStore } from '../store/appStore';

// Import screens - only stable screens
import MerchantListScreen from '../screens/MerchantListScreen';
import MerchantDetailScreen from '../screens/MerchantDetailScreen';
import ReviewsScreen from '../screens/ReviewsScreen';
import AddReviewScreen from '../screens/AddReviewScreen';
import EditReviewScreen from '../screens/EditReviewScreen';
import CouponsScreen from '../screens/CouponsScreen';
import ErrorScreen from '../screens/ErrorScreen';
import LoginScreen from '../screens/LoginScreen';
import ThemeShowcaseScreen from '../screens/ThemeShowcaseScreen';
// Commented out problematic screens
// import { FirebaseTestScreen } from '../screens/FirebaseTestScreen';
// import { IconDemoScreen } from '../screens/IconDemoScreen';

const Stack = createStackNavigator<RootStackParamList>();

export const AppNavigator: React.FC = () => {
  console.log('AppNavigator component rendering...');
  
  const navigationRef = useRef(null);
  const { user } = useAppStore();

  const isAuthenticated = !!user;

  console.log('AppNavigator - isAuthenticated:', isAuthenticated);
  console.log('AppNavigator - user:', user?.name || 'No user');

  const getInitialRouteName = () => {
    if (isAuthenticated && user) {
      console.log('User is authenticated, showing MerchantList');
      return SCREEN_NAMES.MERCHANT_LIST;
    } else {
      console.log('User not authenticated, showing Login');
      return SCREEN_NAMES.LOGIN;
    }
  };

  const initialRoute = getInitialRouteName();
  console.log('Initial route determined:', initialRoute);

  return (
    <NavigationContainer 
      ref={navigationRef}
      linking={linking}
      onReady={() => {
        console.log('Navigation is ready');
        NavigationService.setTopLevelNavigator(navigationRef.current!);
      }}
    >
      <Stack.Navigator 
        initialRouteName={initialRoute}
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen 
          name={SCREEN_NAMES.LOGIN} 
          component={LoginScreen}
          options={{ 
            headerShown: false,
          }}
        />
        <Stack.Screen 
          name={SCREEN_NAMES.MERCHANT_LIST} 
          component={MerchantListScreen}
          options={{ 
            headerShown: false,
          }}
        />
        <Stack.Screen 
          name={SCREEN_NAMES.MERCHANT_DETAIL} 
          component={MerchantDetailScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name={SCREEN_NAMES.REVIEWS} 
          component={ReviewsScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name={SCREEN_NAMES.ADD_REVIEW} 
          component={AddReviewScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name={SCREEN_NAMES.EDIT_REVIEW} 
          component={EditReviewScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name={SCREEN_NAMES.COUPONS} 
          component={CouponsScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name={SCREEN_NAMES.ERROR_SCREEN} 
          component={ErrorScreen}
          options={{ headerShown: false }}
        />
        {/* Temporarily disabled screens with compilation errors */}
        {/* <Stack.Screen 
          name={SCREEN_NAMES.FIREBASE_TEST} 
          component={FirebaseTestScreen}
          options={{ 
            title: 'Firebase Test',
          }}
        />
        <Stack.Screen 
          name={SCREEN_NAMES.ICON_DEMO} 
          component={IconDemoScreen}
          options={{ 
            title: 'Icon Demo',
          }}
        /> */}
        <Stack.Screen 
          name={SCREEN_NAMES.THEME_SHOWCASE} 
          component={ThemeShowcaseScreen}
          options={{ 
            headerShown: false,
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
