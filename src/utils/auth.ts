import { useAuthStore } from '@/stores/authStore';

export const logout = () => {
    useAuthStore.getState().logout();
};
