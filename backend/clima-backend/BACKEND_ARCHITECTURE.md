# Backend Architecture & Stack

Este documento descreve a stack tecnológica e as regras de arquitetura adotadas para o backend do projeto `clima-backend`.

## 🛠 Stack Tecnológica

O projeto foi construído utilizando as seguintes tecnologias e Gems:

- **Ruby on Rails 8.1.3**: Framework web principal, configurado em modo API (`--api`), oferecendo rotas, controllers e estrutura para respostas JSON de forma enxuta.
- **PostgreSQL (`pg`)**: Banco de dados relacional padrão. Ativamente utilizado para persistência de dados de usuários, como o salvamento de Cidades Favoritas.
- **HTTParty**: Gem utilizada para simplificar as requisições HTTP para APIs externas (como a OpenWeather API).
- **Dotenv-rails**: Gerenciador de variáveis de ambiente (`.env`) em ambiente de desenvolvimento, garantindo que credenciais como a `OPENWEATHER_API_KEY` não sejam commitadas no código.
- **Rack CORS**: Middleware que permite gerenciar e habilitar requisições Cross-Origin Resource Sharing (CORS), permitindo que o frontend acesse a API.
- **Solid Suite (Cache, Queue, Cable)**: Componentes nativos e eficientes suportados pelo Rails para cacheamento, filas de background e websockets baseados em banco de dados.

## 🏗 Arquitetura e Estrutura

A aplicação segue a arquitetura padrão **MVC (Model-View-Controller)** do Ruby on Rails, mas adaptada para uma API RESTful.

### 1. Controladores e Versionamento (Namespaces)
Os controllers estão localizados em `app/controllers/` e utilizam versionamento por namespaces (ex: `Api::V1::`). 
- **Exemplo**: `app/controllers/api/v1/weather_controller.rb`
- O versionamento garante que, caso a API mude futuramente, a versão `v1` possa ser mantida para retrocompatibilidade.

### 2. Integrações Externas, Cache e Validações
As requisições para APIs de terceiros (como a OpenWeather) são feitas utilizando a gem `HTTParty`. Em grande parte da aplicação, a integração é encapsulada em **Service Objects** (ex: `OpenWeatherService`), permitindo que os Controllers permaneçam enxutos e focados.
Além disso, a aplicação utiliza o sistema de cache nativo do Rails (`Rails.cache.fetch`) nesses serviços para salvar os resultados das buscas climáticas por um período de tempo, otimizando limites de requisições.

**Exceção de Validação Estrita (Bypass do Cache)**:
Quando a comunicação externa for estritamente para **validação antes de uma inserção no banco** (como no `FavoriteCitiesController#create`), nós optamos por ignorar a camada de Service Object e o Cache para fazer a chamada diretamente via `HTTParty` no controller. Isso evita problemas em que um falso-positivo em cache, ou um erro silencioso no `fetch`, enganem a validação e permitam a inserção de dados inconsistentes (ex: cidades inválidas). Essa abordagem mais bruta garante total consistência nas regras de negócio críticas.

### 3. Segurança e Variáveis de Ambiente
A chave de API (`OPENWEATHER_API_KEY`) é injetada através do `ENV`, sendo lida dos arquivos `.env` gerenciados pelo `dotenv-rails`. Nenhuma chave sensível é incluída no código-fonte.

## 📏 Regras e Boas Práticas (Guidelines)

Para manter o backend limpo e escalável, recomendamos as seguintes diretrizes:

1. **Service Objects**: A lógica de integração externa (como chamadas HTTP) ou de negócios mais complexas devem ser extraídas para um **Service Object** (ex: `app/services/open_weather_service.rb`). Os Controllers devem se manter magros ("Skinny Controllers").
2. **Versionamento de API**: Todos os novos endpoints devem ser criados sob o namespace da versão mais recente (`Api::V1::`).
3. **Respostas Estruturadas**: Os retornos devem sempre seguir uma estrutura consistente de JSON, lidando apropriadamente com os HTTP Status Codes adequados (`:ok` para sucesso, `:bad_request` ou `:not_found` para erros).
4. **Variáveis de Ambiente**: Qualquer nova credencial, token ou configuração específica do ambiente deve obrigatoriamente passar pelo `.env` e nunca ser "hardcoded" na aplicação.
5. **Formatação e Payload**: O backend deve ser responsável por limpar, filtrar e limitar os dados brutos de APIs externas antes de devolvê-los. Por exemplo, a rota de previsão deve extrair, formatar a data e retornar apenas os campos necessários (temperatura, ícone) em vez de enviar o JSON gigante e complexo da OpenWeather para o frontend.
