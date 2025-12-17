import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthResponse } from '../types/auth';

interface AuthState {
    user: AuthResponse | null;
    isLoading: boolean;
    login: (userData: AuthResponse) => Promise<void>;
    logout: () => Promise<void>;
    loadUser: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    isLoading: true,
    login: async (userData) => {
        await AsyncStorage.setItem('jwt_token', userData.token);
        await AsyncStorage.setItem('user_data', JSON.stringify(userData));
        set({ user: userData });
    },
    logout: async () => {
        await AsyncStorage.removeItem('jwt_token');
        await AsyncStorage.removeItem('user_data');
        set({ user: null });
    },
    loadUser: async () => {
        try {
            const userData = await AsyncStorage.getItem('user_data');
            if (userData) {
                set({ user: JSON.parse(userData) });
            }
        } catch (e) {
            console.error('Failed to load user', e);
        } finally {
            set({ isLoading: false });
        }
    },
}));
