import { useState, useEffect } from 'react';
import api from '../../../shared/services/api';

interface FavoriteCity {
  id: number;
  name: string;
}

interface Props {
  onSelectCity: (cityName: string) => void;
}

export function FavoriteCitiesList({ onSelectCity }: Props) {
  const [cities, setCities] = useState<FavoriteCity[]>([]);
  const [newCity, setNewCity] = useState('');

  useEffect(() => {
    fetchCities();
  }, []);

  const fetchCities = async () => {
    try {
      const response = await api.get('/favorite_cities');
      setCities(response.data);
    } catch (error) {
      console.error("Erro ao buscar cidades favoritas", error);
    }
  };

  const handleAddCity = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCity.trim()) return;

    try {
      await api.post('/favorite_cities', { favorite_city: { name: newCity } });
      setNewCity('');
      fetchCities(); // Recarrega a lista
    } catch (error: any) {
      alert(error.response?.data?.error || "Erro ao adicionar ou cidade já existe.");
    }
  };

  const handleRemoveCity = async (id: number) => {
    try {
      await api.delete(`/favorite_cities/${id}`);
      setCities(cities.filter(city => city.id !== id));
    } catch (error) {
      console.error("Erro ao deletar cidade", error);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 max-w-md w-full">
      <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
        <i className="lni lni-star-fill text-yellow-400"></i> Favoritas
      </h3>

      <form onSubmit={handleAddCity} className="flex gap-2 mb-6">
        <input
          type="text"
          value={newCity}
          onChange={(e) => setNewCity(e.target.value)}
          placeholder="Adicionar cidade..."
          className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button 
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
        >
          <i className="lni lni-plus"></i>
        </button>
      </form>

      <ul className="space-y-3">
        {cities.map(city => (
          <li 
            key={city.id} 
            className="flex justify-between items-center p-3 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors group cursor-pointer"
            onClick={() => onSelectCity(city.name)}
          >
            <span className="text-gray-700 font-medium">{city.name}</span>
            <button 
              onClick={(e) => {
                e.stopPropagation(); // Evita disparar a seleção da cidade ao deletar
                handleRemoveCity(city.id);
              }}
              className="text-gray-400 hover:text-red-500 transition-colors p-1"
              title="Remover dos favoritos"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </li>
        ))}
        {cities.length === 0 && (
          <p className="text-sm text-gray-400 text-center py-4">
            Nenhuma cidade favoritada ainda.
          </p>
        )}
      </ul>
    </div>
  );
}