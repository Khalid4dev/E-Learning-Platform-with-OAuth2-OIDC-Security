import axios from 'axios';
import { getToken, updateToken } from './keycloak';

/**
 * API Service
 * 
 * Axios instance configured to communicate with the Spring Boot backend
 * Automatically adds JWT token to all requests
 */

// Base URL for the backend API
const API_BASE_URL = 'http://localhost:8081';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

/**
 * Request Interceptor
 * Adds JWT token to every request
 */
api.interceptors.request.use(
  async (config) => {
    // Update token if needed
    await updateToken();
    
    // Get token and add to Authorization header
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * Response Interceptor
 * Handles errors and token refresh
 */
api.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    // If 401 Unauthorized and haven't retried yet
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        // Try to refresh token
        await updateToken();
        
        // Retry original request with new token
        const token = getToken();
        originalRequest.headers.Authorization = `Bearer ${token}`;
        return api(originalRequest);
      } catch (refreshError) {
        // Token refresh failed, user needs to login again
        console.error('Token refresh failed:', refreshError);
        return Promise.reject(refreshError);
      }
    }

    // For 403 Forbidden
    if (error.response?.status === 403) {
      console.error('Access denied. Insufficient permissions.');
    }

    return Promise.reject(error);
  }
);

/**
 * Course API Methods
 */

/**
 * Get all courses
 */
export const getAllCourses = async () => {
  const response = await api.get('/courses');
  return response.data;
};

/**
 * Get course by ID
 */
export const getCourseById = async (id) => {
  const response = await api.get(`/courses/${id}`);
  return response.data;
};

/**
 * Create new course (ADMIN only)
 */
export const createCourse = async (courseData) => {
  const response = await api.post('/courses', courseData);
  return response.data;
};

/**
 * Update course (ADMIN only)
 */
export const updateCourse = async (id, courseData) => {
  const response = await api.put(`/courses/${id}`, courseData);
  return response.data;
};

/**
 * Delete course (ADMIN only)
 */
export const deleteCourse = async (id) => {
  await api.delete(`/courses/${id}`);
};

/**
 * Get courses by category
 */
export const getCoursesByCategory = async (category) => {
  const response = await api.get(`/courses/category/${category}`);
  return response.data;
};

/**
 * Get courses by level
 */
export const getCoursesByLevel = async (level) => {
  const response = await api.get(`/courses/level/${level}`);
  return response.data;
};

/**
 * Get current user info from backend
 */
export const getCurrentUserInfo = async () => {
  const response = await api.get('/courses/me');
  return response.data;
};

/**
 * Health check
 */
export const healthCheck = async () => {
  const response = await api.get('/courses/health');
  return response.data;
};

export default api;
