class Api::V1::WeatherController < ApplicationController
  def show
    city = params[:city]

    if city.blank?
      render json: { error: "Por favor, informe uma cidade." }, status: :bad_request
      return
    end

    api_key = ENV['OPENWEATHER_API_KEY']&.strip
    url = "https://api.openweathermap.org/data/2.5/weather?q=#{CGI.escape(city)}&appid=#{api_key}&units=metric&lang=pt_br"

    response = HTTParty.get(url)

    puts "=== STATUS DA RESPOSTA: #{response.code} ==="
    puts "=== CORPO DA RESPOSTA: #{response.body} ==="

    if response.success?
      weather_data = {
        city: response['name'],
        country: response.dig('sys', 'country'),
        temperature: response.dig('main', 'temp'),
        feels_like: response.dig('main', 'feels_like'),
        humidity: response.dig('main', 'humidity'),
        description: response.dig('weather', 0, 'description'),
        icon: response.dig('weather', 0, 'icon')
      }
      render json: weather_data, status: :ok
    else
      render json: { error: "Erro retornado pela OpenWeather: #{response.body}" }, status: :bad_request
    end
  end
end