interface WeatherIconProps {
  iconCode: string;
  size?: 'sm' | 'md' | 'lg';
}

export const WeatherIcon = ({ iconCode, size = 'md' }: WeatherIconProps) => {
  // Define o tamanho usando as classes do Tailwind
  const sizeClasses = {
    sm: 'text-2xl',
    md: 'text-5xl text-blue-500',
    lg: 'text-7xl text-blue-600 block my-2'
  };

  // Mapeia o código do OpenWeather para a classe CSS clássica da LineIcons
  const getIconClass = (code: string): string => {
    switch (code) {
      case '01d':
      case '01n':
        return 'lni lni-sun';
      case '02d':
      case '02n':
        return 'lni lni-cloud';
      case '03d':
      case '03n':
      case '04d':
      case '04n':
        return 'lni lni-cloudy';
      case '09d':
      case '09n':
      case '10d':
      case '10n':
        return 'lni lni-rain';
      case '11d':
      case '11n':
        return 'lni lni-bolt-alt';
      case '13d':
      case '13n':
        return 'lni lni-snowflake';
      default:
        return 'lni lni-cloud';
    }
  };

  return <i className={`${getIconClass(iconCode)} ${sizeClasses[size]}`} />;
};