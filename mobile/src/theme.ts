import { API_URL } from '@/api/config';

// Shared dark "Pinterest" look
export const colors = {
  bg: '#121212',
  surface: '#262626',
  surfaceAlt: '#1e1e1e',
  border: '#3a3a3a',
  text: '#ffffff',
  textMuted: '#a3a3a3',
  textDim: '#7a7a7a',
  red: '#ff73d0',
  redPressed: '#ff73d0',
};

export const PLACEHOLDERS = ['#3b2a2f', '#2a3440', '#2f3a2c', '#3a3326', '#33293f', '#243a3a'];

export const storageUrl = (path: string) => `${API_URL}/storage/${path}`;
