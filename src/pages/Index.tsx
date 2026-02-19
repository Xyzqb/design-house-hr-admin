import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';

const Index = () => {
  const navigate = useNavigate();
  const { isAuthenticated, isOtpVerified } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated && isOtpVerified) {
      navigate('/dashboard', { replace: true });
    } else {
      navigate('/login', { replace: true });
    }
  }, [isAuthenticated, isOtpVerified, navigate]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center">
        <div className="w-16 h-16 bg-primary mx-auto mb-4 flex items-center justify-center animate-pulse">
          <span className="text-primary-foreground font-bold text-2xl">HR</span>
        </div>
        <p className="text-sm text-muted-foreground">Redirecting...</p>
      </div>
    </div>
  );
};

export default Index;
