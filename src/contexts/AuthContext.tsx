import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { authAPI } from "@/lib/api";

interface User {
  email: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isOrganizer: boolean;
  signin: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, role?: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Check for existing session on mount
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const role = localStorage.getItem('userRole');

    if (token && role) {
      // Validate token by checking health endpoint
      fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/health`, {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then(response => {
          if (response.ok) {
            setUser({ email: '', role }); // We don't store email, could add endpoint to get user info
          } else {
            localStorage.removeItem('authToken');
            localStorage.removeItem('userRole');
          }
        })
        .catch(() => {
          localStorage.removeItem('authToken');
          localStorage.removeItem('userRole');
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const signin = async (email: string, password: string) => {
    try {
      const response = await authAPI.signin(email, password);
      localStorage.setItem('authToken', response.token);
      localStorage.setItem('userRole', response.role);
      setUser({ email: response.email, role: response.role });
    } catch (error) {
      throw error;
    }
  };

  const signup = async (email: string, password: string, role: string = 'participant') => {
    try {
      const response = await authAPI.signup(email, password, role);
      localStorage.setItem('authToken', response.token);
      localStorage.setItem('userRole', response.role);
      setUser({ email: response.email, role: response.role });
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    authAPI.logout();
    setUser(null);
  };

  const value = {
    user,
    loading,
    isOrganizer: user?.role === 'organizer',
    signin,
    signup,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
