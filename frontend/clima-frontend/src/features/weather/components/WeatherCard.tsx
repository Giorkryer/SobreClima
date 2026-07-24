import type { WeatherData } from '../types/weather';
import { WeatherIcon } from './WeatherIcon';

import calorIcon from '../../../assets/icons/calor.png';
import chuvaIcon from '../../../assets/icons/chuva.png';
import frioIcon from '../../../assets/icons/frio.png';
import tempestadeIcon from '../../../assets/icons/tempestade.png';

const getWeatherIllustration = (description: string, temp: number) => {
  const desc = description.toLowerCase();
  if (desc.includes('tempestade') || desc.includes('raio') || desc.includes('trovoada')) return tempestadeIcon;
  if (desc.includes('chuva') || desc.includes('garoa')) return chuvaIcon;
  if (temp > 24) return calorIcon;
  return frioIcon;
};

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

      <div className="w-4/5 mx-auto">
        <div className="my-6 flex items-center">
          <div className="flex items-baseline text-gray-800 w-1/2">
            <span className="text-6xl font-extrabold tracking-tight">{Math.round(data.temperature)}</span>
            <span className="text-3xl font-medium">°C</span>
          </div>
          <div className="w-1/2 pl-2 flex flex-col items-center gap-2">
            <img 
              src={getWeatherIllustration(data.description, data.temperature)} 
              alt="Ilustração do Clima" 
              className="w-28 h-28 object-contain drop-shadow-sm"
            />
            <p className="text-gray-500 font-medium capitalize text-center">{data.description}</p>
          </div>
        </div>

        <div className="flex items-center pt-4 border-t border-gray-100 text-sm text-gray-600">
          <div className="flex flex-row items-center gap-2 w-1/2">
            <span className="text-gray-400 text-xs">Sensação</span>
            <span className="font-semibold text-gray-700">{Math.round(data.feels_like)}°C</span>
          </div>
          <div className="flex flex-row items-center gap-2 w-1/2 pl-2">
            <span className="text-gray-400 text-xs">Umidade</span>
            <span className="font-semibold text-gray-700">{data.humidity}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};