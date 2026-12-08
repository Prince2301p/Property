import axios from 'axios';

const rawApiUrl = (import.meta.env.VITE_API_URL || '').trim().replace(/\/+$/, '');
const baseURL = rawApiUrl
  ? rawApiUrl.endsWith('/api')
    ? rawApiUrl
    : `${rawApiUrl}/api`
  : '/api';

const api = axios.create({
  baseURL
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('gp_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || '919824074454';
export const PHONE_DISPLAY = import.meta.env.VITE_PHONE_DISPLAY || '+91 98240 74454';
export const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL || 'info@property.com';

export const buildWhatsAppUrl = (message = 'Hi, I am interested in properties on Property') =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export default api;
