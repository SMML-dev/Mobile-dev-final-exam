import api from './api';

export const activitiesService = {
    async create(data: any) {
        const response = await api.post('/activities', data);
        return response.data;
    },

    async getAll() {
        const response = await api.get('/activities');
        return response.data;
    },

    async deletePhoto(activityId: string, index: number) {
        const response = await api.delete(`/activities/${activityId}/photos/${index}`);
        return response.data;
    }
};
