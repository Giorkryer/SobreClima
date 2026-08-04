# Frontend Architecture & Stack

Este documento descreve a stack tecnológica e as regras de arquitetura adotadas para o frontend do projeto `clima-frontend`.

## 🛠 Stack Tecnológica

O projeto foi construído utilizando as seguintes tecnologias mais modernas do ecossistema:

- **React 19**: Biblioteca principal para a construção de interfaces de usuário com os recursos mais recentes de concorrência.
- **TypeScript**: Superset estaticamente tipado do JavaScript para maior segurança, estabilidade e autocompletar no desenvolvimento.
- **Vite 8**: Ferramenta de build de última geração para frontends, garantindo inicialização quase instantânea e Hot Module Replacement (HMR) extremamente rápido.
- **Tailwind CSS v4**: Framework CSS utilitário (utility-first) para criação e manutenção ágil de estilos responsivos e dinâmicos sem sair do HTML/JSX.
- **Axios**: Cliente HTTP robusto baseado em Promises para a comunicação transparente com o backend RESTful.
- **LineIcons, SVG Inline e Assets Estáticos**: A biblioteca LineIcons é usada para ícones de suporte na interface. Para botões e ações críticas, priorizamos **ícones SVG nativos/inline**. Além disso, ilustrações principais (como variações de clima e mascotes em formato PNG) são armazenadas em `src/assets/` e importadas dinamicamente via ESM do Vite para assegurar que a ferramenta de build aplique *hashing* e otimização nesses arquivos.

## 🏗 Arquitetura de Pastas

O projeto adota uma arquitetura de módulos centrada em **Features** (Feature-Based Architecture). O principal objetivo é encapsular a lógica e a apresentação com base nos domínios do negócio. Isso permite que a base de código escale com mais facilidade e organização.

A estrutura de código fonte (`src/`) segue os seguintes princípios:

### 1. `features/`
Este diretório hospeda a lógica de domínios específicos de negócio. Tudo o que é relacionado a um domínio específico fica restrito à sua pasta.
Por exemplo, o domínio `weather` tem sua própria estrutura, englobando funcionalidades completas como a busca de previsão do tempo e o gerenciamento de **Cidades Favoritas**:
- **`components/`**: Componentes React pertencentes àquela funcionalidade (ex: cartões de clima, formulários de busca, lista de cidades favoritas, previsão por horas).
- **`services/`**: Chamadas de API, endpoints e manipulações de dados exclusivos do domínio (ex: consultar previsão e chamadas ao backend para os favoritos).
- **`types/`**: Definições de tipagem e interfaces TypeScript representativas das entidades dessa feature.

Essa separação previne o acoplamento excessivo e a dificuldade de navegação em projetos grandes.

### 2. `shared/`
Contém todas as peças de código transversais, ou seja, aquelas compartilhadas por toda a aplicação ou por diversas features.
- **`services/api.ts`**: Configuração central do cliente HTTP global (Axios), como `baseURL`, `interceptors` globais para headers, etc.
- **`utils/`**: Funções e lógicas puras reaproveitáveis (ex: `iconUtils.ts` para mapeamento de ilustrações).

### 3. Raiz do `src/`
Responsável pelo "bootstrap" (inicialização) da aplicação:
- **`App.tsx` & `main.tsx`**: Pontos de entrada e configurações de nível mais alto (como Providers, Router, etc).
- **`index.css`**: Definição do design system global e pontos de importação do Tailwind CSS.
- **`assets/`**: Imagens estáticas e recursos visuais gerais.

## 📏 Regras e Boas Práticas (Guidelines)

Para manter a consistência e a facilidade de manutenção no projeto, seguimos as seguintes regras:

1. **Isolamento e Coesão**: Uma feature não deve conhecer a estrutura interna de outra. Componentes que passam a ser usados por múltiplas features devem ser extraídos e movidos para um local compartilhado (ex: `shared/components`).
2. **Tipagem Mandatória**: Aproveite o máximo do TypeScript. Todo serviço da API deve ter suas `Request` e `Response` mapeadas na pasta `types/` da respectiva feature.
3. **Estilização com Tailwind**: Utilize as classes utilitárias do Tailwind CSS em vez de criar arquivos de folha de estilo externos (evitar CSS puro ou SASS/SCSS), a não ser que extremamente necessário em animações globais no `index.css`.
4. **Camada de Serviço HTTP**: Os componentes React não devem fazer fetch direto nem conhecer as URLs. A camada de `services/` da feature deve se responsabilizar por expor funções limpas (ex: `getForecast(city)`) que os componentes chamam.
5. **Buscas em Paralelo**: Para otimizar o tempo de carregamento e UX, requisições independentes que alimentam a mesma visualização (ex: clima atual e previsão de horas) devem ser disparadas paralelamente utilizando `Promise.all` em vez de sequencialmente.
