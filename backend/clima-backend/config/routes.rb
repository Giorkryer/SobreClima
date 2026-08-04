Rails.application.routes.draw do
  namespace :api do
    namespace :v1 do
      get 'weather', to: 'weather#show'
      get 'forecast', to: 'weather#forecast'
      get 'cities', to: 'cities#index'
      resources :favorite_cities, only: [:index, :create, :destroy]
    end
  end
end