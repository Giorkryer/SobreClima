import { useState } from 'react';
import { WeatherSearch } from './features/weather/components/WeatherSearch';
import { WeatherCard } from './features/weather/components/WeatherCard';
import { FavoriteCitiesList } from './features/weather/components/FavoriteCitiesList';
import { HourlyForecast } from './features/weather/components/HourlyForecast';
import { getWeatherByCity, getForecastByCity } from './features/weather/services/weatherService';
import type { WeatherData, ForecastItem } from './features/weather/types/weather';
import mascoteIcon from './assets/icons/mascote.png';
import './index.css';

function App() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastItem[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (city: string) => {
    // Evita recarregar se a cidade solicitada for a mesma que já está sendo exibida (ignorando maiúsculas/minúsculas)
    if (weather && weather.city.toLowerCase() === city.toLowerCase()) {
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const [weatherData, forecastData] = await Promise.all([
        getWeatherByCity(city),
        getForecastByCity(city)
      ]);
      setWeather(weatherData);
      setForecast(forecastData);
    } catch (err: any) {
      if (err.response && err.response.data && err.response.data.error) {
        setError(err.response.data.error);
      } else {
        setError('Não foi possível conectar ao servidor de clima.');
      }
      setWeather(null);
      setForecast(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF] flex flex-col justify-center items-center p-4 py-8">
      <div className="max-w-md w-full bg-[#FFF] rounded-3xl p-8 shadow-sm border border-gray-100 mb-6">
        <header className="flex flex-col items-center justify-center mb-8">
          <div className="flex items-center gap-3">
            <img src={mascoteIcon} alt="Mascote Clima Bom" className="w-24 h-24 object-contain drop-shadow-sm" />
            <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight whitespace-nowrap">
              Previsão do Tempo
            </h1>
          </div>
          <p className="text-gray-500 mt-2 text-sm text-center">
            Veja o clima das suas cidades favoritas
          </p>
        </header>

        <WeatherSearch onSearch={handleSearch} loading={loading} />

        {error && (
          <div className="mt-6 p-4 bg-red-50 border border-red-100 text-red-600 text-sm rounded-2xl text-center font-medium">
            {error}
          </div>
        )}

        {weather && !loading && <WeatherCard data={weather} />}
      </div>
      
      <div className="max-w-md w-full">
        {forecast && !loading && <HourlyForecast data={forecast} />}
      </div>
      
      <FavoriteCitiesList onSelectCity={handleSearch} />
    </div>
  );
}

export default App;