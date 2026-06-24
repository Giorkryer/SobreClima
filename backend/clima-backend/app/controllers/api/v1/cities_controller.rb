class Api::V1::CitiesController < ApplicationController
  def index
    query = params[:q]

    if query.blank?
      render json: { error: "Por favor, informe o termo de busca." }, status: :bad_request
      return
    end

    api_key = ENV['OPENWEATHER_API_KEY']&.strip
    url = "http://api.openweathermap.org/geo/1.0/direct?q=#{CGI.escape(query)}&limit=5&appid=#{api_key}"

    response = HTTParty.get(url)

    if response.success?
      cities = response.parsed_response.map do |city|
        {
          name: city['name'],
          state: city['state'],
          country: city['country'],
          lat: city['lat'],
          lon: city['lon']
        }
      end
      render json: cities, status: :ok
    else
      render json: { error: "Erro ao buscar cidades." }, status: :bad_request
    end
  end
end
