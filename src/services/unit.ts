import { ApiClient } from './api';
import { Unit } from '../types/models';

export const UnitService = {
    getAll: async (): Promise<Unit[]> => {
        return await ApiClient.get('/api/units');
    },

    create: async (data: Unit): Promise<Unit> => {
        return await ApiClient.post('/api/units', data);
    },

    update: async (id: number, data: Unit): Promise<Unit> => {
        return await ApiClient.put(`/api/units/${id}`, data);
    },

    delete: async (id: number): Promise<void> => {
        return await ApiClient.delete(`/api/units/${id}`);
    },
};
