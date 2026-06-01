import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  },
  withCredentials: true
});

// Format clean error payloads
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const customError = {
      status: error.response?.status || 500,
      errorCode: error.response?.data?.errorCode || 'UNKNOWN_ERROR',
      message: error.response?.data?.message || 'An unexpected error occurred.',
      details: error.response?.data?.details
    };
    return Promise.reject(customError);
  }
);
