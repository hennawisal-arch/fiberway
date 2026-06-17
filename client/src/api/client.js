import axios from 'axios';

const TOKEN_KEY = 'fibreway_token';

// In local dev, leave VITE_API_URL unset and requests go to '/api', which
// Vite's dev server proxies to the local backend (see vite.config.js).
// In production, set VITE_API_URL to the deployed backend's full URL,
// e.g. https://fibreway-api.onrender.com/api
const baseURL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
});

// Attach the JWT (if present) to every outgoing request.
api.interceptors.request.use((config) => {
  const token = sessionStorage.getItem(TOKEN_KEY);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// If the server says the token is invalid/expired, clear it so the app
// can redirect back to login on the next auth check.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      sessionStorage.removeItem(TOKEN_KEY);
    }
    return Promise.reject(error);
  }
);

export { TOKEN_KEY };
export default api;
