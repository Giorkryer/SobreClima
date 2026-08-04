import type { ForecastItem } from '../types/weather';
import { getWeatherIllustration } from '../../../shared/utils/iconUtils';

interface HourlyForecastProps {
  data: ForecastItem[];
}

export const HourlyForecast = ({ data }: HourlyForecastProps) => {
  if (!data || data.length === 0) return null;

  return (
    <div className="w-full bg-[#FFF] rounded-3xl p-6 shadow-sm border border-gray-100 mb-6">
      <h3 className="text-xl font-bold text-gray-900 mb-4 tracking-tight">
        Próximas Horas
      </h3>
      
      <div className="flex gap-4 overflow-x-auto pb-2 custom-scrollbar">
        {data.map((item, index) => (
          <div 
            key={index} 
            className="flex-shrink-0 w-[100px] bg-slate-50/80 hover:bg-slate-100 transition-colors rounded-2xl flex flex-col items-center justify-between p-4 shadow-sm border border-slate-100"
          >
            <img 
              src={getWeatherIllustration(item.description, item.temperature)} 
              alt={item.description} 
              className="w-14 h-14 object-contain mb-3 drop-shadow-sm"
            />
            
            <div className="flex flex-col items-center">
              <span className="text-sm text-gray-500 font-medium mb-1">{item.time}</span>
              <span className="text-lg font-bold text-gray-900">{Math.round(item.temperature)}°C</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
