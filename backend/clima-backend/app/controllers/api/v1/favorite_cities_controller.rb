module Api
  module V1
    class FavoriteCitiesController < ApplicationController
      def index
        render json: FavoriteCity.order(created_at: :desc), status: :ok
      end

      def create
        city_name = city_params[:name]
        
        api_key = ENV['OPENWEATHER_API_KEY']&.strip
        url = "https://api.openweathermap.org/data/2.5/weather?q=#{CGI.escape(city_name)}&appid=#{api_key}&units=metric&lang=pt_br"
        response = HTTParty.get(url)
        
        if !response.success?
          render json: { error: 'Cidade não encontrada' }, status: :unprocessable_entity
          return
        end
        
        official_name = response['name']
        
        if FavoriteCity.exists?(name: official_name)
          render json: { error: 'Cidade já está nos favoritos' }, status: :unprocessable_entity
          return
        end
        
        city = FavoriteCity.new(name: official_name)
        
        if city.save
          render json: city, status: :created
        else
          render json: { errors: city.errors.full_messages }, status: :unprocessable_entity
        end
      end

      def destroy
        city = FavoriteCity.find(params[:id])
        city.destroy
        head :no_content
      end

      private

      def city_params
        params.require(:favorite_city).permit(:name)
      end
    end
  end
end