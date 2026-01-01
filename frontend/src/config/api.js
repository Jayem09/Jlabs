// API Configuration
// Use relative paths for Vercel serverless functions, fallback to localhost for local dev
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';
const isProduction = process.env.NODE_ENV === 'production' && typeof window !== 'undefined';

export const API_ENDPOINTS = {
  LOGIN: isProduction ? '/api/login' : `${API_URL}/api/login`,
  VERIFY: isProduction ? '/api/verify' : `${API_URL}/api/verify`
};

export default API_URL;
