import { ApiClient } from './api';
import { Admin } from '../types/models';

export const AdminService = {
    getAll: async (): Promise<Admin[]> => {
        return await ApiClient.get('/api/admins');
    },

    create: async (data: Admin): Promise<Admin> => {
        return await ApiClient.post('/api/admins', data);
    },

    update: async (id: number, data: Admin): Promise<Admin> => {
        return await ApiClient.put(`/api/admins/${id}`, data);
    },

    delete: async (id: number): Promise<void> => {
        return await ApiClient.delete(`/api/admins/${id}`);
    },
};
