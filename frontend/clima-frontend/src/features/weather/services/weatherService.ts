import api from '../../../shared/services/api';
import type { WeatherData } from '../types/weather';

export const getWeatherByCity = async (city: string): Promise<WeatherData> => {
    const response = await api.get<WeatherData>('/weather', {
        params: { city },
    });

    return response.data;
}

export const searchCities = async (query: string): Promise<any[]> => {
    const response = await api.get<any[]>('/cities', {
        params: { q: query },
    });

    return response.data;
}