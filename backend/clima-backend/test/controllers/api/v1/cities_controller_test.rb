require "test_helper"

class Api::V1::CitiesControllerTest < ActionDispatch::IntegrationTest
  test "should get index with valid query" do
    mock_response = Struct.new(:success?, :parsed_response).new(
      true,
      [
        { "name" => "São Paulo", "lat" => -23.5505, "lon" => -46.6333, "country" => "BR", "state" => "São Paulo" }
      ]
    )

    original_get = HTTParty.method(:get)
    HTTParty.define_singleton_method(:get) { |*args| mock_response }

    begin
      get api_v1_cities_url(q: "sao")
      assert_response :success
      
      json_response = JSON.parse(response.body)
      assert_equal 1, json_response.length
      assert_equal "São Paulo", json_response.first["name"]
      assert_equal "BR", json_response.first["country"]
    ensure
      HTTParty.define_singleton_method(:get, &original_get)
    end
  end

  test "should return bad request if query is empty" do
    get api_v1_cities_url
    assert_response :bad_request
    
    json_response = JSON.parse(response.body)
    assert_equal "Por favor, informe o termo de busca.", json_response["error"]
  end

  test "should return bad request if api fails" do
    mock_response = Struct.new(:success?).new(false)
    
    original_get = HTTParty.method(:get)
    HTTParty.define_singleton_method(:get) { |*args| mock_response }

    begin
      get api_v1_cities_url(q: "invalid")
      assert_response :bad_request
      
      json_response = JSON.parse(response.body)
      assert_equal "Erro ao buscar cidades.", json_response["error"]
    ensure
      HTTParty.define_singleton_method(:get, &original_get)
    end
  end
end
