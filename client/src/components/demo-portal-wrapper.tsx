import { useAuth } from '@/hooks/useAuth';
import LoginPage from '@/pages/login';
import { Loader2, LogOut, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

interface DemoPortalWrapperProps {
  children: React.ReactNode;
}

export default function DemoPortalWrapper({ children }: DemoPortalWrapperProps) {
  const { user, isLoading, isAuthenticated, login, logout } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-blue-500 mx-auto mb-4" />
          <p className="text-white text-lg">Loading demo portal...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LoginPage onLogin={login} />;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Demo Portal Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 shadow-lg relative z-50"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <User className="w-5 h-5" />
              <span className="font-medium">
                {user?.firstName || user?.username} - Client Demo Portal
              </span>
            </div>
            <div className="hidden sm:block text-sm opacity-75">
              Role: {user?.role}
            </div>
          </div>
          <div
            onClick={() => {
              console.log('LOGOUT CLICKED NOW!!!');
              alert('Logging out...');
              document.cookie = 'demo_session=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
              fetch('/api/auth/logout', { method: 'POST', credentials: 'include' })
                .finally(() => window.location.replace('/'));
            }}
            style={{ 
              cursor: 'pointer', 
              zIndex: 9999,
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.2)',
              color: 'white',
              padding: '6px 12px',
              borderRadius: '6px',
              fontSize: '14px',
              fontWeight: '500',
              userSelect: 'none'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)';
            }}
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="pt-0">
        {children}
      </div>
    </div>
  );
}