import api from './api';

export const tasksService = {
    async create(data: any) {
        const response = await api.post('/tasks', data);
        return response.data;
    },

    async getAll() {
        const response = await api.get('/tasks');
        return response.data;
    },

    async getById(id: string) {
        const response = await api.get(`/tasks/${id}`);
        return response.data;
    },

    async updateStatus(id: string, status: string) {
        const response = await api.patch(`/tasks/${id}/status`, { status });
        return response.data;
    }
};
