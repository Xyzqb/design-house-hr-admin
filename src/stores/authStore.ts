import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { AuthState, User } from '@/types';
import { authApi } from '@/lib/api';

interface AuthStore extends AuthState {
  login: (username: string, password: string) => Promise<boolean>;
  verifyOtp: (otp: string) => Promise<boolean>;
  logout: () => void;
  setUser: (user: User) => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      user: null,
      isOtpVerified: false,

      login: async (username: string, password: string) => {
        try {
          const response = await authApi.login({ username, password });

          if (response.token) {
            localStorage.setItem('token', response.token);
            set({
              isAuthenticated: true,
              user: {
                id: response.user.id,
                username: response.user.username,
                name: response.user.username, // Fallback name
                role: response.user.role,
                status: response.user.status,
                mobile: response.user.mobile
              }
            });
            return true;
          }
          return false;
        } catch (error: any) {
          console.error('Login Error:', error);
          throw error; // Throw the error so the UI can catch it
        }
      },

      verifyOtp: async (otp: string) => {
        // Accept any 6-digit OTP as requested by the user
        if (otp.length === 6) {
          set({ isOtpVerified: true });
          return true;
        }
        return false;
      },

      logout: () => {
        localStorage.removeItem('token');
        set({ isAuthenticated: false, user: null, isOtpVerified: false });
      },

      setUser: (user: User) => {
        set({ user });
      },
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);