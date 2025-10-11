import Constants from 'expo-constants';
import { Platform } from 'react-native';

/**
 * API Configuration for Admin App
 * 
 * This file handles API URL configuration for different environments:
 * - Web: Uses localhost
 * - Mobile (iOS/Android): Uses your computer's local network IP
 * 
 * For mobile testing, update LOCAL_NETWORK_IP with your computer's IP address.
 * You can find it by running: `ipconfig` (Windows) or `ifconfig` (Mac/Linux)
 */

// IMPORTANT: Update this with your computer's local network IP when testing on a physical device
// Example: '192.168.1.100' or '10.0.0.5'
const LOCAL_NETWORK_IP = '192.168.1.100'; // TODO: Update this with your IP

// Backend port
const BACKEND_PORT = '8080';

/**
 * Get the appropriate API base URL based on the platform
 */
const getApiUrl = (): string => {
  // Check if we're in development or production
  const isDevelopment = __DEV__;

  if (!isDevelopment) {
    // Production URL - update this when you deploy
    return 'https://your-production-api.com';
  }

  // Development URLs
  if (Platform.OS === 'web') {
    // For web, use localhost
    return `http://localhost:${BACKEND_PORT}`;
  } else {
    // For iOS/Android, use local network IP
    // This allows your phone to communicate with your computer
    return `http://${LOCAL_NETWORK_IP}:${BACKEND_PORT}`;
  }
};

export const API_URL = getApiUrl();

/**
 * API endpoints
 */
export const API_ENDPOINTS = {
  health: `${API_URL}/health`,
  hello: `${API_URL}/`,
  // Add admin-specific endpoints here
};

/**
 * Example fetch wrapper with error handling
 */
export const apiClient = {
  get: async (endpoint: string) => {
    try {
      const response = await fetch(endpoint, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API GET Error:', error);
      throw error;
    }
  },

  post: async (endpoint: string, data: any) => {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API POST Error:', error);
      throw error;
    }
  },

  // Add more methods (PUT, DELETE, etc.) as needed
};

