import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Home } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <div className="w-16 h-16 bg-muted mx-auto mb-6 flex items-center justify-center" style={{ borderRadius: 'var(--radius)' }}>
          <span className="text-4xl font-bold text-muted-foreground">404</span>
        </div>
        <h1 className="text-2xl font-bold text-foreground mb-2">Page Not Found</h1>
        <p className="text-muted-foreground mb-6">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          to="/login"
          className="inline-flex items-center gap-2 px-6 py-2 bg-primary text-primary-foreground font-medium text-sm hover:bg-primary/90 transition-colors"
          style={{ borderRadius: 'var(--radius)' }}
        >
          <Home className="h-4 w-4" />
          <span>Return to Login</span>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
