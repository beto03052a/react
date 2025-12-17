import { ApiClient } from './api';
import { Condominium } from '../types/models';

export const CondominiumService = {
    getAll: async (): Promise<Condominium[]> => {
        return await ApiClient.get('/api/condominiums');
    },

    create: async (data: Condominium): Promise<Condominium> => {
        return await ApiClient.post('/api/condominiums', data);
    },

    update: async (id: number, data: Condominium): Promise<Condominium> => {
        return await ApiClient.put(`/api/condominiums/${id}`, data);
    },

    delete: async (id: number): Promise<void> => {
        return await ApiClient.delete(`/api/condominiums/${id}`);
    },
};
