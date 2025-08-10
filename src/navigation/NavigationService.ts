import { NavigationContainerRef } from '@react-navigation/native';
import { RootStackParamList } from '../types';

class NavigationServiceClass {
  private navigator?: NavigationContainerRef<RootStackParamList>;

  setTopLevelNavigator(navigatorRef: NavigationContainerRef<RootStackParamList>) {
    this.navigator = navigatorRef;
  }

  navigate(routeName: keyof RootStackParamList, params?: any) {
    if (this.navigator && this.navigator.isReady()) {
      this.navigator.navigate(routeName, params);
    } else {
      console.warn('Navigator not ready or not set');
    }
  }

  goBack() {
    if (this.navigator && this.navigator.isReady()) {
      this.navigator.goBack();
    }
  }

  reset(routeName: keyof RootStackParamList, params?: any) {
    if (this.navigator && this.navigator.isReady()) {
      this.navigator.reset({
        index: 0,
        routes: [{ name: routeName, params }],
      });
    }
  }

  getCurrentRoute() {
    if (this.navigator && this.navigator.isReady()) {
      return this.navigator.getCurrentRoute();
    }
    return null;
  }

  canGoBack(): boolean {
    if (this.navigator && this.navigator.isReady()) {
      return this.navigator.canGoBack();
    }
    return false;
  }
}

export const NavigationService = new NavigationServiceClass();
