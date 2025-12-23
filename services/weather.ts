import axios from 'axios';

// Default to Mboro, Senegal
const DEFAULT_LAT = 15.1555;
const DEFAULT_LON = -16.8984;

export const weatherService = {
    getCurrentWeather: async (lat = DEFAULT_LAT, lon = DEFAULT_LON) => {
        try {
            const response = await axios.get(
                `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,rain,cloud_cover&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset&timezone=GMT`
            );
            return response.data;
        } catch (error) {
            console.error('Error fetching weather:', error);
            throw error;
        }
    },

    getWeatherInfo: (code: number) => {

        if (code === 0) return { icon: 'sun-o', label: 'Clear Sky', color: '#fbbf24' };
        if (code <= 3) return { icon: 'cloud', label: 'Partly Cloudy', color: '#9ca3af' };
        if (code <= 48) return { icon: 'align-justify', label: 'Foggy', color: '#6b7280' };
        if (code <= 67) return { icon: 'tint', label: 'Rainy', color: '#3b82f6' };
        if (code <= 82) return { icon: 'tint', label: 'Heavy Rain', color: '#2563eb' };
        if (code >= 95) return { icon: 'bolt', label: 'Thunderstorm', color: '#fbbf24' };

        return { icon: 'sun-o', label: 'Clear', color: '#fbbf24' };
    }
};
