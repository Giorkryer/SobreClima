class OpenWeatherService
  include HTTParty
  base_uri 'https://api.openweathermap.org/data/2.5'

  def initialize(city)
    @city = city
    @api_key = ENV['OPENWEATHER_API_KEY']
  end

  def call
    cache_key = "weather_#{@city.downcase.strip}"

    Rails.cache.fetch(cache_key, expires_in: 30.minutes) do
      fetch_from_api
    end
  end

  private

  def fetch_from_api
    response = self.class.get("/weather", query: { 
      q: @city, 
      appid: @api_key, 
      units: 'metric', 
      lang: 'pt_br' 
    })
    
    response.success? ? response.parsed_response : nil
  end
end