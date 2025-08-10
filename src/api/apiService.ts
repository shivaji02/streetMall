import axios, { AxiosInstance, AxiosResponse } from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_BASE_URL } from '../constants';
import { ApiResponse } from '../types';

class ApiService {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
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
        console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
        
        // Add auth token if available
        const token = await AsyncStorage.getItem('access_token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
          console.log('Auth token added');
        }
        
        return config;
      },
      (error) => {
        console.error('Request error:', error.message);
        return Promise.reject(error);
      }
    );

    // Response interceptor
    this.client.interceptors.response.use(
      (response: AxiosResponse) => {
        console.log(`API Response: ${response.status} from ${response.config.url}`);
        return response;
      },
      async (error) => {
        if (error.code === 'NETWORK_ERROR' || error.message === 'Network Error') {
          console.log('Network connectivity issue detected');
          console.log('The app will continue with offline/sample data');
          return Promise.reject({
            ...error,
            isNetworkError: true,
            message: 'Network Error - Using offline data'
          });
        }

        if (error.code === 'ECONNABORTED') {
          console.log('Request timeout - server not responding');
          return Promise.reject({
            ...error,
            isTimeout: true,
            message: 'Request timeout - Using offline data'
          });
        }

        if (error.response) {
          // Server responded with error status
          const errorData = error.response.data;
          let errorMessage = 'Unknown error';
          
          console.log('Debug - Error data type:', typeof errorData);
          console.log('Debug - Error data:', errorData);
          
          if (typeof errorData === 'string') {
            errorMessage = errorData;
          } else if (errorData && typeof errorData === 'object') {
            if (errorData.message) {
              errorMessage = errorData.message;
            } else if (errorData.error) {
              errorMessage = errorData.error;
            } else if (errorData.detail) {
              errorMessage = errorData.detail;
            } else {
              // Try different approaches to extract meaningful error info
              const keys = Object.keys(errorData);
              if (keys.length > 0) {
                errorMessage = `Error object with keys: ${keys.join(', ')}`;
                // Try to get the first string value
                for (const key of keys) {
                  if (typeof errorData[key] === 'string') {
                    errorMessage = errorData[key];
                    break;
                  }
                }
              } else {
                errorMessage = 'Empty error object';
              }
            }
          }
          
          console.error(`API Error: ${error.response.status} - ${errorMessage}`);
          console.error('URL:', error.response.config?.url);
          console.error('Full URL:', `${error.response.config?.baseURL}${error.response.config?.url}`);
          
          // Handle 401 unauthorized - token might be expired
          if (error.response.status === 401) {
            console.log('Unauthorized - clearing tokens');
            await AsyncStorage.multiRemove(['access_token', 'refresh_token', 'user_data']);
          }
        } else if (error.request) {
          // Network error
          console.error('Network error - no response received');
        } else {
          // Something else happened
          console.error('Error:', error.message);
        }
        
        return Promise.reject(error);
      }
    );
  }

  async get<T>(url: string, params?: any): Promise<ApiResponse<T>> {
    try {
      const response = await this.client.get(url, { params });
      return this.handleResponse(response);
    } catch (error) {
      return this.handleError<T>(error);
    }
  }

  async post<T>(url: string, data?: any): Promise<ApiResponse<T>> {
    try {
      const response = await this.client.post(url, data);
      return this.handleResponse(response);
    } catch (error) {
      return this.handleError<T>(error);
    }
  }

  async put<T>(url: string, data?: any): Promise<ApiResponse<T>> {
    try {
      const response = await this.client.put(url, data);
      return this.handleResponse(response);
    } catch (error) {
      return this.handleError<T>(error);
    }
  }

  async delete<T>(url: string): Promise<ApiResponse<T>> {
    try {
      const response = await this.client.delete(url);
      return this.handleResponse(response);
    } catch (error) {
      return this.handleError<T>(error);
    }
  }

  private handleResponse<T>(response: AxiosResponse): ApiResponse<T> {
    // Handle the actual API response structure
    if (response.data && typeof response.data === 'object') {
      // If the API returns a success field
      if ('success' in response.data) {
        return {
          success: response.data.success,
          data: response.data.data || response.data,
          message: response.data.message,
        };
      }
      // If the API returns data directly
      return {
        success: true,
        data: response.data.data || response.data,
        message: response.statusText,
      };
    }
    
    return {
      success: true,
      data: response.data,
      message: response.statusText,
    };
  }

  private handleError<T>(error: any): ApiResponse<T> {
    let errorMessage = 'An unexpected error occurred';
    
    if (error.response) {
      // Server responded with error status
      const errorData = error.response.data;
      if (errorData && typeof errorData === 'object') {
        errorMessage = errorData.message || errorData.error || JSON.stringify(errorData);
      } else if (typeof errorData === 'string') {
        errorMessage = errorData;
      } else {
        errorMessage = `Server error: ${error.response.status}`;
      }
    } else if (error.request) {
      // Network error
      errorMessage = 'Network error - please check your internet connection';
    } else {
      // Something else happened
      errorMessage = error.message || 'Unknown error occurred';
    }

    return {
      success: false,
      data: {} as T,
      error: errorMessage,
    };
  }
}

export const apiService = new ApiService();
