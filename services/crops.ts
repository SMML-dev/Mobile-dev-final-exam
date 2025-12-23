import api from './api';

export const cropsService = {
    async create(data: any) {
        const response = await api.post('/crops', data);
        return response.data;
    },

    async getAll() {
        const response = await api.get('/crops');
        return response.data;
    },

    async getById(id: string) {
        const response = await api.get(`/crops/${id}`);
        return response.data;
    }
};
