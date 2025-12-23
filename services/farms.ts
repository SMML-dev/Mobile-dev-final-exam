import api from './api';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const farmsService = {
    async create(data: any) {
        // const token = await AsyncStorage.getItem('token'); // TODO: Add interceptor for auth
        // For now assuming we are passing token or need to implement interceptor
        const response = await api.post('/farms', data);
        return response.data;
    },

    async getAll() {
        const response = await api.get('/farms');
        return response.data;
    }
};
