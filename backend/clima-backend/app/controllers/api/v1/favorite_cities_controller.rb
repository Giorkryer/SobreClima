module Api
  module V1
    class FavoriteCitiesController < ApplicationController
      def index
        render json: FavoriteCity.order(created_at: :desc), status: :ok
      end

      def create
        city = FavoriteCity.new(city_params)
        
        if FavoriteCity.exists?(name: city.name)
          render json: { error: 'Cidade já está nos favoritos' }, status: :unprocessable_entity
        elsif city.save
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