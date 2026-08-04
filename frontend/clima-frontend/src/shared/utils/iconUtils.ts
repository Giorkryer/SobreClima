import calorIcon from '../../assets/icons/calor.png';
import chuvaIcon from '../../assets/icons/chuva.png';
import frioIcon from '../../assets/icons/frio.png';
import tempestadeIcon from '../../assets/icons/tempestade.png';

export const getWeatherIllustration = (description: string, temp: number) => {
  const desc = description.toLowerCase();
  if (desc.includes('tempestade') || desc.includes('raio') || desc.includes('trovoada')) return tempestadeIcon;
  if (desc.includes('chuva') || desc.includes('garoa')) return chuvaIcon;
  if (temp > 24) return calorIcon;
  return frioIcon;
};
