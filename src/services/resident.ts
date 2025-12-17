import { ApiClient } from './api';
import { Resident } from '../types/models';

export const ResidentService = {
    getAll: async (): Promise<Resident[]> => {
        return await ApiClient.get('/api/residents');
    },

    create: async (data: Resident): Promise<Resident> => {
        return await ApiClient.post('/api/residents', data);
    },

    update: async (id: number, data: Resident): Promise<Resident> => {
        return await ApiClient.put(`/api/residents/${id}`, data);
    },

    delete: async (id: number): Promise<void> => {
        return await ApiClient.delete(`/api/residents/${id}`);
    },

    getById: async (id: number): Promise<Resident> => {
        return await ApiClient.get(`/api/residents/${id}`);
    },

    // Add more methods as needed
};
