import React, { useState, useEffect, useRef } from 'react';
import { searchCities } from '../services/weatherService';

interface WeatherSearchProps {
  onSearch: (city: string) => void;
  loading: boolean;
}

interface CitySuggestion {
  name: string;
  state: string;
  country: string;
  lat: number;
  lon: number;
}

export const WeatherSearch = ({ onSearch, loading }: WeatherSearchProps) => {
  const [city, setCity] = useState('');
  const [suggestions, setSuggestions] = useState<CitySuggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isSearchingCities, setIsSearchingCities] = useState(false);
  const dropdownRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      if (city.trim().length > 2 && showSuggestions) {
        setIsSearchingCities(true);
        try {
          const results = await searchCities(city.trim());
          setSuggestions(results);
        } catch (error) {
          console.error("Erro ao buscar cidades:", error);
        } finally {
          setIsSearchingCities(false);
        }
      } else {
        setSuggestions([]);
      }
    }, 400);

    return () => clearTimeout(delayDebounceFn);
  }, [city, showSuggestions]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (city.trim()) {
      setShowSuggestions(false);
      onSearch(city.trim());
    }
  };

  const handleSelectSuggestion = (suggestion: CitySuggestion) => {
    setCity(suggestion.name);
    setShowSuggestions(false);
    onSearch(suggestion.name);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto p-4 relative" ref={dropdownRef}>
      <div className="flex items-stretch gap-2 w-full">
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Digite o nome da cidade..."
            value={city}
            onChange={(e) => {
              setCity(e.target.value);
              setShowSuggestions(true);
            }}
            onFocus={() => setShowSuggestions(true)}
            className="w-full px-4 py-2.5 text-base text-gray-900 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#EAB308] focus:border-transparent disabled:bg-gray-100 placeholder:text-gray-400"
            disabled={loading}
          />
          
          {showSuggestions && (suggestions.length > 0 || isSearchingCities) && (
            <ul className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-60 overflow-auto text-left">
              {isSearchingCities ? (
                <li className="px-4 py-3 text-sm text-gray-500">Buscando...</li>
              ) : (
                suggestions.map((suggestion, index) => (
                  <li
                    key={index}
                    onClick={() => handleSelectSuggestion(suggestion)}
                    className="px-4 py-3 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer border-b border-gray-100 last:border-0"
                  >
                    <span className="font-medium">{suggestion.name}</span>
                    <span className="text-gray-500 text-xs ml-2">
                      {suggestion.state ? `${suggestion.state}, ` : ''}{suggestion.country}
                    </span>
                  </li>
                ))
              )}
            </ul>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="px-6 py-2.5 bg-[#EAB308] hover:bg-[#C29508] disabled:bg-gray-400 text-white font-medium rounded-md transition-all cursor-pointer disabled:cursor-not-allowed text-base shadow-sm border-0 whitespace-nowrap"
        >
          {loading ? 'Buscando...' : 'Buscar'}
        </button>
      </div>
    </form>
  );
};