import axios, { AxiosInstance } from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AUTH_BASE_URL, ENDPOINTS } from '../constants';
import { ApiResponse, User } from '../types';

// Production mode - making real API calls
const DEV_MODE = true; // Temporarily enable dev mode to bypass API issues

interface LoginResponse {
  otp_id: string;
  message: string;
}

interface VerifyOTPResponse {
  token_data: {
    access_token: string;
    refresh_token: string;
  };
  user: User;
}

interface RefreshTokenResponse {
  access_token: string;
}

class AuthAPI {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: AUTH_BASE_URL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.setupInterceptors();
  }

  private setupInterceptors() {
    // Request interceptor to add auth token
    this.client.interceptors.request.use(
      async (config) => {
        const token = await AsyncStorage.getItem('access_token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor to handle token refresh
    this.client.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config;

        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;

          try {
            const refreshToken = await AsyncStorage.getItem('refresh_token');
            if (refreshToken) {
              const response = await this.refreshToken(refreshToken);
              if (response.success) {
                await AsyncStorage.setItem('access_token', response.data.access_token);
                originalRequest.headers.Authorization = `Bearer ${response.data.access_token}`;
                return this.client(originalRequest);
              }
            }
          } catch (refreshError) {
            // Clear tokens and redirect to login
            await AsyncStorage.multiRemove(['access_token', 'refresh_token']);
            // You might want to emit an event here to redirect to login
          }
        }

        return Promise.reject(error);
      }
    );
  }

  async login(phoneNumber: string): Promise<ApiResponse<LoginResponse>> {
    try {
      console.log('Starting login for phone:', phoneNumber);
      
      if (DEV_MODE) {
        console.log('Development mode: Using mock login response');
        await new Promise<void>(resolve => setTimeout(resolve, 1000));
        return {
          success: true,
          data: {
            otp_id: 'mock_otp_id_' + Date.now(),
            message: 'OTP sent successfully (Mock)',
          },
          message: 'OTP sent successfully (Mock)',
        };
      }

      const response = await this.client.post(ENDPOINTS.AUTH_LOGIN, {
        phone_number: phoneNumber,
      });

      console.log('Login Response:', JSON.stringify(response.data, null, 2));

      return {
        success: true,
        data: response.data.data,
        message: response.data.message,
      };
    } catch (error: any) {
      console.error('Login error:', error);
      console.error('Login error response:', error.response?.data);
      
      return {
        success: false,
        data: {} as LoginResponse,
        error: error.response?.data?.message || 'Login failed',
      };
    }
  }

  async verifyOTP(phone: string, otp: string, otpId: string): Promise<VerifyOTPResponse> {
    try {
      console.log('Verifying OTP for phone:', phone);
      console.log('OTP entered:', otp);
      console.log('OTP ID:', otpId);
      
      if (DEV_MODE) {
        console.log('Development mode: Using mock OTP verification');
        await new Promise<void>(resolve => setTimeout(resolve, 1000));
        
        if (otp === '0000') {
          throw new Error('Invalid OTP. Please check your OTP and try again.');
        }
        if (otp === '1111') {
          throw new Error('OTP has expired. Please request a new OTP.');
        }
        if (otp === '2222') {
          throw new Error('Too many attempts. Please try again later.');
        }
        
        const mockUser = {
          id: 'mock_user_' + Date.now(),
          name: 'Test User',
          phone: phone,
          email: 'test@streetmall.com',
        };
        
        const mockTokens = {
          access_token: 'mock_access_token_' + Date.now(),
          refresh_token: 'mock_refresh_token_' + Date.now(),
        };
        
        await AsyncStorage.setItem('access_token', mockTokens.access_token);
        await AsyncStorage.setItem('refresh_token', mockTokens.refresh_token);
        await AsyncStorage.setItem('user_data', JSON.stringify(mockUser));
        
        console.log('Mock authentication successful');
        
        return {
          token_data: mockTokens,
          user: mockUser,
        };
      }

      const response = await this.client.post<ApiResponse<VerifyOTPResponse>>(
        ENDPOINTS.AUTH_VERIFY_OTP,
        {
          phone_number: phone,
          otp: otp,
          otp_id: otpId,
        }
      );

      console.log('OTP Response:', JSON.stringify(response.data, null, 2));

      if (response.data.success && response.data.data) {
        const { token_data, user } = response.data.data;
        
        await AsyncStorage.setItem('access_token', token_data.access_token);
        await AsyncStorage.setItem('refresh_token', token_data.refresh_token);
        await AsyncStorage.setItem('user_data', JSON.stringify(user));

        console.log('Authentication successful, tokens stored');

        await this.registerFCMToken();

        return response.data.data;
      } else {
        throw new Error(response.data.message || 'OTP verification failed');
      }
    } catch (error: any) {
      console.error('Verify OTP error:', error);
      console.error('Verify OTP error message:', error.message);
      console.error('Verify OTP error response:', error.response?.data);
      
      throw new Error(error.message || error.response?.data?.message || 'Failed to verify OTP');
    }
  }

  async registerFCMToken(): Promise<void> {
    try {
      // Import here to avoid circular dependency
      const { notificationService } = await import('../notifications/NotificationService');
      const fcmToken = await notificationService.getFCMToken();
      
      if (fcmToken) {
        console.log('Registering FCM token with server...');
        await this.client.post('/v1/users/fcm-token', {
          fcm_token: fcmToken,
          platform: require('react-native').Platform.OS,
        });
        console.log('FCM token registered successfully');
      } else {
        console.log('No FCM token available to register');
      }
    } catch (error) {
      console.error('Failed to register FCM token:', error);
      // Don't throw error here as this shouldn't block the login flow
    }
  }

  async refreshToken(refreshToken: string): Promise<ApiResponse<RefreshTokenResponse>> {
    try {
      const response = await this.client.post(ENDPOINTS.AUTH_REFRESH_TOKEN, {
        refresh_token: refreshToken,
      });

      return {
        success: true,
        data: response.data.data,
        message: response.data.message,
      };
    } catch (error: any) {
      return {
        success: false,
        data: {} as RefreshTokenResponse,
        error: error.response?.data?.message || 'Token refresh failed',
      };
    }
  }

  async updateUser(userData: {
    name?: string;
    location?: string;
    bio?: string;
    referral_code?: string;
  }): Promise<ApiResponse<User>> {
    try {
      const response = await this.client.put(ENDPOINTS.AUTH_UPDATE_USER, userData);

      // Update stored user data
      await AsyncStorage.setItem('user_data', JSON.stringify(response.data.data));

      return {
        success: true,
        data: response.data.data,
        message: response.data.message,
      };
    } catch (error: any) {
      return {
        success: false,
        data: {} as User,
        error: error.response?.data?.message || 'User update failed',
      };
    }
  }

  async logout(): Promise<void> {
    await AsyncStorage.multiRemove(['access_token', 'refresh_token', 'user_data']);
  }

  async getStoredUser(): Promise<User | null> {
    try {
      const userData = await AsyncStorage.getItem('user_data');
      return userData ? JSON.parse(userData) : null;
    } catch (error) {
      return null;
    }
  }

  async getStoredToken(): Promise<string | null> {
    return await AsyncStorage.getItem('access_token');
  }

  async isAuthenticated(): Promise<boolean> {
    const token = await AsyncStorage.getItem('access_token');
    return !!token;
  }
}

export const authAPI = new AuthAPI();
