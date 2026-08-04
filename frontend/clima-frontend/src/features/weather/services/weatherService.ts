import api from '../../../shared/services/api';
import type { WeatherData, ForecastItem } from '../types/weather';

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

export const getForecastByCity = async (city: string): Promise<ForecastItem[]> => {
    const response = await api.get<ForecastItem[]>('/forecast', {
        params: { city },
    });

    return response.data;
}