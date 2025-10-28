const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// Helper function to get auth token
const getAuthToken = () => {
  return localStorage.getItem('authToken');
};

// Helper function to make API requests
const apiRequest = async (endpoint: string, options: RequestInit = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const token = getAuthToken();

  const config: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
    ...options,
  };

  const response = await fetch(url, config);

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Network error' }));
    throw new Error(error.error || `HTTP ${response.status}`);
  }

  return response.json();
};

// Authentication API
export const authAPI = {
  signup: async (email: string, password: string, role: string = 'participant') => {
    return apiRequest('/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ email, password, role }),
    });
  },

  signin: async (email: string, password: string) => {
    return apiRequest('/auth/signin', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  logout: () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userRole');
  },
};

// Teams API
export const teamsAPI = {
  getTeams: async (domain?: string) => {
    const query = domain ? `?domain=${domain}` : '';
    return apiRequest(`/teams${query}`);
  },

  updateScore: async (teamId: string, score: number) => {
    return apiRequest('/teams/admin/update-score', {
      method: 'POST',
      body: JSON.stringify({ teamId, score }),
    });
  },
};

// Announcements API
export const announcementsAPI = {
  getAnnouncements: () => {
    return apiRequest('/announcements');
  },

  createAnnouncement: async (title: string, content: string) => {
    return apiRequest('/announcements/admin/announcement', {
      method: 'POST',
      body: JSON.stringify({ title, content }),
    });
  },
};

// Rules API
export const rulesAPI = {
  getRules: () => {
    return apiRequest('/rules');
  },

  createRule: async (title: string, description: string) => {
    return apiRequest('/rules/admin/rule', {
      method: 'POST',
      body: JSON.stringify({ title, description }),
    });
  },
};

// Health check
export const healthAPI = {
  check: () => {
    return apiRequest('/health');
  },
};
