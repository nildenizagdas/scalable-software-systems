import axios from 'axios';
import {getCookie} from './helpers';

const API = axios.create({
  baseURL: "http://localhost:8080/api",
});

function parseToken(token) {
  try {
    // JWT tokens are in three parts separated by dots, split and decode the payload part
    const payload = token.split('.')[1];
    return JSON.parse(atob(payload));
  } catch (error) {
    console.error('Error parsing token:', error);
    return null;
  }
}

function checkTokenExpiry() {
  const accessToken = getCookie('token');

  if (accessToken) {
    const tokenData = parseToken(accessToken);
    if (tokenData && tokenData.expires) {
      const expiryTime = new Date(tokenData.expires * 1000); // Convert expiry time to milliseconds
      if (expiryTime < new Date()) {
        console.log('Token has expired. Logging out...');
        // Example: logout();
      }
    }
  }
}

API.interceptors.request.use((config) => {
  checkTokenExpiry();

  const accessToken = getCookie('token');
  if (accessToken) {
    config.headers['Authorization'] = `Bearer ${accessToken}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export default API;