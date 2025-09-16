const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8001/api/user';

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  userType: string;
  companyName?: string;
  activityDomain?: string;
  location?: string;
  fullName: string;
  email: string;
  phone?: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  token?: string;
  user?: {
    id: number;
    name: string;
    email: string;
  };
  error?: string;
}

export const authApi = {
  login: async (data: LoginData): Promise<AuthResponse> => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ login: data.email, password: data.password })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      
      if (result.success && result.token) {
        localStorage.setItem('authToken', result.token);
        localStorage.setItem('tokenExpires', result.expires_at);
        localStorage.setItem('user', JSON.stringify(result.user));
        
        document.cookie = `auth_token=${result.token}; path=/; max-age=86400; SameSite=Lax`;
      }
      
      return result;
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Erreur de connexion'
      };
    }
  },

  register: async (data: RegisterData): Promise<AuthResponse> => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.fullName,
          email: data.email,
          phone: data.phone,
          password: data.password,
          user_type: data.userType,
          company_name: data.companyName,
          activity_domain: data.activityDomain,
          location: data.location
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Erreur lors de l\'inscription'
      };
    }
  },

  logout: async (): Promise<void> => {
    try {
      const token = localStorage.getItem('authToken');
      if (token) {
        await fetch(`${API_BASE_URL}/auth/logout`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        });
      }
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error);
    } finally {
      localStorage.removeItem('authToken');
      localStorage.removeItem('tokenExpires');
      localStorage.removeItem('user');
      document.cookie = 'auth_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    }
  },

  getToken: (): string | null => {
    return localStorage.getItem('authToken');
  },

  isAuthenticated: (): boolean => {
    const token = localStorage.getItem('authToken');
    const expires = localStorage.getItem('tokenExpires');
    
    if (!token) return false;
    
    if (expires) {
      const expiresDate = new Date(expires);
      if (new Date() > expiresDate) {
        authApi.logout();
        return false;
      }
    }
    
    return true;
  },

  verifyToken: async (): Promise<boolean> => {
    try {
      const token = localStorage.getItem('authToken');
      if (!token) return false;
      
      const response = await fetch(`${API_BASE_URL}/auth/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token })
      });
      
      const result = await response.json();
      return result.success;
    } catch (error) {
      console.error('Erreur vérification token:', error);
      return false;
    }
  },

  getProfile: async (): Promise<any> => {
    try {
      const token = localStorage.getItem('authToken');
      if (!token) return null;
      
      const response = await fetch(`${API_BASE_URL}/profile`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
      
      const result = await response.json();
      return result.success ? result : null;
    } catch (error) {
      console.error('Erreur récupération profil:', error);
      return null;
    }
  }
};