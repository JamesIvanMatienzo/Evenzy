/**
 * API Service Layer for Evenzy
 *
 * Abstracts all data operations behind a service interface.
 * Currently runs against localStorage (via EventContext), but
 * designed so that switching to real backend API calls only
 * requires changing the implementation in this file.
 *
 * When the Flask backend is ready, replace each method body
 * with actual fetch/axios calls to the API endpoints.
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

/**
 * Generic request wrapper. Once the backend exists, all
 * methods below will route through this function.
 */
async function request(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  // Attach auth token if available
  const token = localStorage.getItem('evenzy_auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(url, config);

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: response.statusText }));
    throw new Error(error.message || `API Error: ${response.status}`);
  }

  return response.json();
}

// ─── Auth ────────────────────────────────────────────

export const authService = {
  login: (email, password) =>
    request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  register: (userData) =>
    request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    }),

  getMe: () => request('/auth/me'),
};

// ─── Events ──────────────────────────────────────────

export const eventService = {
  getAll: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/events${query ? `?${query}` : ''}`);
  },

  getById: (id) => request(`/events/${id}`),

  create: (eventData) =>
    request('/events', {
      method: 'POST',
      body: JSON.stringify(eventData),
    }),

  update: (id, updates) =>
    request(`/events/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    }),

  delete: (id) =>
    request(`/events/${id}`, {
      method: 'DELETE',
    }),
};

// ─── Tickets ─────────────────────────────────────────

export const ticketService = {
  reserve: (registrationData) =>
    request('/register', {
      method: 'POST',
      body: JSON.stringify(registrationData),
    }),

  getMyTickets: () => request('/tickets/my'),

  cancel: (ticketId) =>
    request(`/tickets/${ticketId}`, {
      method: 'DELETE',
    }),
};

// ─── Check-in ────────────────────────────────────────

export const checkinService = {
  scanQR: (qrHash) =>
    request('/checkin', {
      method: 'POST',
      body: JSON.stringify({ qrHash }),
    }),
};

// ─── Dashboard ───────────────────────────────────────

export const dashboardService = {
  getStats: () => request('/dashboard/stats'),
};

export default {
  auth: authService,
  events: eventService,
  tickets: ticketService,
  checkin: checkinService,
  dashboard: dashboardService,
};
