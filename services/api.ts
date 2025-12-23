import axios from 'axios';
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// ⚠️ REPLACE THIS WITH YOUR COMPUTER'S LOCAL IP ADDRESS
const SERVER_IP = '172.20.10.2';

const BASE_URL = Platform.select({
    web: 'http://localhost:3000',
    default: `http://${SERVER_IP}:3000`,
});

const api = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

api.interceptors.request.use(
    async (config) => {
        const token = await AsyncStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export const API_URL = BASE_URL;
export default api;
