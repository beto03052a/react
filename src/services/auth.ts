import { ApiClient } from './api';
import { LoginRequest, RegisterRequest, AuthResponse } from '../types/auth';

export const AuthService = {
    login: async (request: LoginRequest): Promise<AuthResponse> => {
        return await ApiClient.post('/api/auth/login', request);
    },

    register: async (request: RegisterRequest): Promise<AuthResponse> => {
        return await ApiClient.post('/api/auth/register', request);
    },
};
