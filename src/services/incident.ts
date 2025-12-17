import { ApiClient } from './api';
import { Incident } from '../types/models';

export const IncidentService = {
    getAll: async (): Promise<Incident[]> => {
        return await ApiClient.get('/api/incidents');
    },

    getById: async (id: number): Promise<Incident> => {
        return await ApiClient.get(`/api/incidents/${id}`);
    },

    create: async (incident: Incident): Promise<Incident> => {
        return await ApiClient.post('/api/incidents', incident);
    },

    update: async (id: number, incident: Incident): Promise<Incident> => {
        return await ApiClient.put(`/api/incidents/${id}`, incident);
    },

    delete: async (id: number): Promise<void> => {
        return await ApiClient.delete(`/api/incidents/${id}`);
    },
};
