import axios from 'axios';
import {getCookie} from './helpers';

const API = axios.create({
  baseURL: "http://localhost:3000/api",
});

API.interceptors.request.use((config) => {
  const accessToken = getCookie('token');
  if (accessToken) {
    config.headers['Authorization'] = `Bearer ${accessToken}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// async function refreshAccessToken() {
//   try {
//     const response = await axios.post('/api/token');
//     const newAccessToken = response.data.accessToken;
//
//     if (newAccessToken) {
//       return newAccessToken;
//     } else {
//       throw new Error('Failed to obtain new access token');
//     }
//   } catch (error) {
//     console.error('Error refreshing access token:', error);
//     throw error;
//   }
// }
//
// API.interceptors.response.use((response) => {
//   return response;
// }, async (error) => {
//   if (error.response &&  error.response.status === 403) {
//     error.config._retry = true;
//     try {
//       const newAccessToken = await refreshAccessToken();
//       setCookie('token', newAccessToken);
//       return API(error.config);
//     } catch (error) {
//       console.error(error);
//     }
//   }
//   return Promise.reject(error);
// })

export default API;
