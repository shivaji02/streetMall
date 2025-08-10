import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Merchant, Location, User } from '../types';

interface AppState {
  // User state
  user: User | null;
  setUser: (user: User | null) => void;

  // Location state
  userLocation: Location | null;
  setUserLocation: (location: Location | null) => void;

  // Merchant state
  merchants: Merchant[];
  setMerchants: (merchants: Merchant[]) => void;
  selectedMerchant: Merchant | null;
  setSelectedMerchant: (merchant: Merchant | null) => void;

  // Search state
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string | null;
  setSelectedCategory: (category: string | null) => void;

  // App state
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  error: string | null;
  setError: (error: string | null) => void;

  // FCM Token
  fcmToken: string | null;
  setFcmToken: (token: string | null) => void;

  // Actions
  clearError: () => void;
  reset: () => void;
}

const initialState = {
  user: null,
  userLocation: null,
  merchants: [],
  selectedMerchant: null,
  searchQuery: '',
  selectedCategory: null,
  isLoading: false,
  error: null,
  fcmToken: null,
};

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      ...initialState,

      setUser: (user) => set({ user }),
      
      setUserLocation: (userLocation) => set({ userLocation }),
      
      setMerchants: (merchants) => set({ merchants }),
      
      setSelectedMerchant: (selectedMerchant) => set({ selectedMerchant }),
      
      setSearchQuery: (searchQuery) => set({ searchQuery }),
      
      setSelectedCategory: (selectedCategory) => set({ selectedCategory }),
      
      setIsLoading: (isLoading) => set({ isLoading }),
      
      setError: (error) => set({ error }),
      
      setFcmToken: (fcmToken) => set({ fcmToken }),

      clearError: () => set({ error: null }),

      reset: () => set(initialState),
    }),
    {
      name: 'app-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        user: state.user,
        userLocation: state.userLocation,
        fcmToken: state.fcmToken,
      }),
    }
  )
);
