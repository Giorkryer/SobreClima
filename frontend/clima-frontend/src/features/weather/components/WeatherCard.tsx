import type { WeatherData } from '../types/weather';
import { WeatherIcon } from './WeatherIcon';

interface WeatherCardProps {
  data: WeatherData;
}

export const WeatherCard = ({ data }: WeatherCardProps) => {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-xl border border-gray-100 max-w-sm w-full mx-auto mt-6 transition-all hover:shadow-2xl">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">{data.city}</h2>
          <p className="text-sm font-semibold text-gray-400 tracking-wider uppercase">{data.country}</p>
        </div>
        <WeatherIcon iconCode={data.icon} size="lg" />
      </div>

      <div className="my-6">
        <div className="flex items-baseline text-gray-800">
          <span className="text-6xl font-extrabold tracking-tight">{Math.round(data.temperature)}</span>
          <span className="text-3xl font-medium">°C</span>
        </div>
        <p className="text-gray-500 font-medium mt-1 capitalize">{data.description}</p>
      </div>

      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100 text-sm text-gray-600">
        <div className="flex flex-col">
          <span className="text-gray-400 text-xs">Sensação</span>
          <span className="font-semibold text-gray-700">{Math.round(data.feels_like)}°C</span>
        </div>
        <div className="flex flex-col">
          <span className="text-gray-400 text-xs">Umidade</span>
          <span className="font-semibold text-gray-700">{data.humidity}%</span>
        </div>
      </div>
    </div>
  );
};