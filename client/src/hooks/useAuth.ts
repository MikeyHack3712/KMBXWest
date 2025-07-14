import { useState, useEffect } from 'react';

export interface User {
  id: number;
  username: string;
  email: string | null;
  firstName: string | null;
  lastName: string | null;
  role: string;
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const response = await fetch('/api/auth/me', {
        credentials: 'include'
      });
      
      if (response.ok) {
        const result = await response.json();
        if (result.success) {
          setUser(result.user);
        }
      }
    } catch (error) {
      console.error('Auth check failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const login = (userData: User) => {
    setUser(userData);
  };

  const logout = async () => {
    console.log('Logout function called');
    
    try {
      console.log('Making logout request...');
      const response = await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json'
        }
      });
      
      console.log('Logout response:', response.status);
      
      if (response.ok) {
        const result = await response.json();
        console.log('Logout successful:', result);
      } else {
        console.error('Logout failed:', response.status);
      }
    } catch (error) {
      console.error('Logout network error:', error);
    }
    
    // Always clear user state and reload page
    console.log('Clearing user state and reloading...');
    setUser(null);
    // Force a page reload to clear any cached state and return to login
    setTimeout(() => {
      window.location.reload();
    }, 100);
  };

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    logout
  };
}