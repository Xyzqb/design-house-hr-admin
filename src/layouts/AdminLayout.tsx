import { useState } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
import { Navbar } from '@/components/layout/Navbar';
import { Sidebar } from '@/components/layout/Sidebar';
import { Footer } from '@/components/layout/Footer';

export function AdminLayout() {
  const { isAuthenticated, isOtpVerified } = useAuthStore();
  const [sidebarOpen, setSidebarOpen] = useState(true); // Default open
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Redirect to OTP verification if not verified
  if (!isOtpVerified) {
    return <Navigate to="/verify-otp" replace />;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* SIDEBAR - Z-Index 50 (In component) */}
      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      {/* NAVBAR & MAIN CONTENT */}
      <div
        className={`transition-all duration-300 flex flex-col min-h-screen
        ${sidebarOpen ? 'lg:pl-64' : 'lg:pl-16'}`}
      >
        <Navbar
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
        />

        {/* MAIN CONTENT */}
        <main className="flex-1 pt-4 px-6 pb-8 overflow-y-auto w-full bg-[#f1f5f9]">
          <Outlet />
        </main>

        {/* FOOTER */}
        <Footer />
      </div>
    </div>
  );
}
