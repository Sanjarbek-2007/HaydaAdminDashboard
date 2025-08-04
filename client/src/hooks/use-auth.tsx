import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, AuthState, getStoredAuth, setStoredAuth, clearStoredAuth } from '@/lib/auth';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { useTranslation } from 'react-i18next';

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>(getStoredAuth());
  const { toast } = useToast();
  const { t } = useTranslation();

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const response = await apiRequest('POST', '/api/auth/login', { email, password });
      const data = await response.json();
      
      setStoredAuth(data.user, data.token);
      setAuthState({
        user: data.user,
        token: data.token,
        isAuthenticated: true,
      });
      
      return true;
    } catch (error) {
      toast({
        title: t('errorOccurred'),
        description: t('loginFailed'),
        variant: 'destructive',
      });
      return false;
    }
  };

  const logout = async (): Promise<void> => {
    try {
      if (authState.token) {
        await fetch('/api/auth/logout', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${authState.token}`,
          },
        });
      }
    } catch (error) {
      // Ignore logout errors
    } finally {
      clearStoredAuth();
      setAuthState({
        user: null,
        token: null,
        isAuthenticated: false,
      });
      
      toast({
        title: t('logoutSuccess'),
        variant: 'default',
      });
    }
  };

  const checkAuth = async (): Promise<boolean> => {
    if (!authState.token) {
      return false;
    }

    try {
      const response = await fetch('/api/auth/profile', {
        headers: {
          'Authorization': `Bearer ${authState.token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Token expired');
      }

      const userData = await response.json();
      setAuthState(prev => ({
        ...prev,
        user: userData,
      }));
      
      return true;
    } catch (error) {
      clearStoredAuth();
      setAuthState({
        user: null,
        token: null,
        isAuthenticated: false,
      });
      return false;
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        ...authState,
        login,
        logout,
        checkAuth,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
