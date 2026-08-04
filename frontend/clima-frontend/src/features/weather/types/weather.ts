export interface WeatherData {
  city: string;
  country: string;
  temperature: number;
  feels_like: number;
  humidity: number;
  description: string;
  icon: string;
}

export interface ForecastItem {
  time: string;
  temperature: number;
  description: string;
  icon: string;
}