# Stylos Fardamentos - Sistema de Gestão de Estoque e Transformação Industrial

## 📋 Visão Geral

Este é um sistema web frontend completo, moderno e profissional, desenvolvido especificamente para o ramo de **fardamentos**. Criado com React e Vite, ele oferece funcionalidades avançadas para o controle de estoque de tecidos e insumos, gestão da produção (com foco na transformação de matéria-prima em produtos acabados), recebimento de mercadorias e configuração de fichas técnicas (BOM/Yield).

Nosso objetivo é fornecer uma ferramenta intuitiva e eficiente para otimizar os processos da **Stylos Fardamentos**, garantindo um controle preciso e uma visão clara de toda a cadeia produtiva.

## ✨ Funcionalidades Principais

### 📊 Dashboard Executivo
- Visão geral e indicadores chave de performance (KPIs) adaptados para o setor de fardamentos.
- Monitoramento de estoque de tecidos e insumos, com alertas para itens abaixo do mínimo.
- Acompanhamento de ordens de produção e movimentações recentes.
- Gráficos e dados visuais para facilitar a tomada de decisão.

### 📦 Gestão de Itens (Tecidos, Insumos e Fardamentos)
- Cadastro detalhado de matéria-prima (tecidos por metro/kg), insumos (linhas, botões, zíperes) e produtos acabados (fardamentos).
- Controle de SKU, EAN/GTIN, NCM e outras informações relevantes.
- Gestão de custos médios e preços de venda.
- Status de ativação/inativação de itens.
- Suporte para upload de fotos dos itens.

### 📈 Relatório de Estoque
- Consulta abrangente do estoque atual de tecidos, insumos e fardamentos.
- Filtros avançados por tipo de item, depósito, localização e status.
- Informações detalhadas de lotes, quantidades e valores.
- Status de estoque visual (normal, baixo, crítico) para rápida identificação de necessidades.

### ✂️ Transformação Industrial (Produção)
- **Tela dedicada para simulação e registro da transformação de matéria-prima em produtos acabados.**
- Lançamento da quantidade de tecido (em metros ou kg) e cálculo automático da produção de fardamentos.
- Consideração de fatores de rendimento e perdas esperadas para maior precisão.
- Histórico de transformações realizadas, com detalhes de consumo e produção.

### 📋 Ficha Técnica (BOM/Yield)
- Configuração de listas de materiais (BOM - Bill of Materials) para cada tipo de fardamento.
- Definição precisa das quantidades de tecidos e insumos necessários por unidade de produto acabado.
- Cálculo de rendimento e perdas esperadas para otimização da produção.
- Base para o cálculo de custos de produção e simulações de transformação.

### 📥 Recebimento de Mercadorias
- Processamento eficiente de entradas de tecidos e insumos no estoque.
- Suporte para importação e conciliação de NF-e (Nota Fiscal Eletrônica).
- Conferência de mercadorias e lançamento automático no sistema.
- Rastreabilidade completa das entradas.

### 📉 Despesa/Perda
- Registro de saídas de estoque por despesa (ex: amostras, uso interno) ou perda (ex: avarias, defeitos).
- Associação a centros de custo para controle financeiro.
- Detalhamento do motivo da saída para análise e melhoria de processos.
- Histórico completo de todas as movimentações de despesa/perda.

## 🛠️ Tecnologias Utilizadas

Este projeto foi construído com as seguintes tecnologias de ponta, garantindo performance, escalabilidade e uma experiência de usuário superior:

- **Frontend**: React 19.1.0 + Vite 6.3.5
- **UI Components**: Shadcn/ui + Radix UI (componentes de interface modernos e acessíveis)
- **Styling**: Tailwind CSS (framework CSS utilitário para design rápido e responsivo)
- **Icons**: Lucide React (biblioteca de ícones leves e personalizáveis)
- **Package Manager**: PNPM (gerenciador de pacotes rápido e eficiente)
- **Build Tool**: Vite (ferramenta de build de próxima geração para desenvolvimento frontend)
- **Development Server**: Vite Dev Server (servidor de desenvolvimento otimizado)

## 📁 Estrutura do Projeto

A estrutura do projeto é organizada de forma modular e intuitiva, facilitando a manutenção e futuras expansões:

```
inventory-frontend/
├── public/
│   ├── api/                    # Sandbox JSON com dados fictícios para simulação de API
│   │   ├── companies.json
│   │   ├── products.json
│   │   ├── stock_balance.json
│   │   ├── bom.json
│   │   └── ... (outros arquivos JSON para dados mockados)
│   ├── images/                 # Diretório para imagens de produtos e outros ativos visuais
│   └── vite.svg
├── src/
│   ├── components/             # Componentes React reutilizáveis para as diferentes telas
│   │   ├── Dashboard.jsx
│   │   ├── Products.jsx
│   │   ├── StockReport.jsx
│   │   ├── Production.jsx
│   │   ├── BOMConfig.jsx
│   │   ├── Receiving.jsx
│   │   ├── ExpenseLoss.jsx
│   │   └── Transformation.jsx  # Novo componente para a tela de transformação
│   ├── services/
│   │   └── api.js             # Serviço de API para consumir os dados JSON (simulando um backend)
│   ├── App.jsx                # Componente principal da aplicação, responsável pela navegação e layout
│   ├── main.jsx              # Ponto de entrada da aplicação React
│   └── index.css             # Estilos globais e configuração do Tailwind CSS
├── package.json
├── vite.config.js              # Configurações do Vite, incluindo permissão de hosts
└── README.md
```

## 🚀 Acesso e Execução (Ambiente de Desenvolvimento)

Este projeto é **exclusivamente frontend** e foi configurado para rodar diretamente no seu navegador, consumindo dados de arquivos JSON locais. **Não há necessidade de configurar ou compilar qualquer backend.**

### Acesso Direto (Link Público)

Para a sua conveniência, o sistema está acessível publicamente através do seguinte link. Este link é atualizado automaticamente com as últimas melhorias:

👉 **[Stylos Fardamentos - Sistema de Gestão](https://5175-iij78551urx5iiw5sryhe-ff668486.manus.computer)** 👈

Basta clicar e explorar! Todas as funcionalidades e dados fictícios estarão disponíveis para simulação.

### Execução Local (Opcional)

Se desejar rodar o projeto localmente em seu ambiente (para desenvolvimento ou testes adicionais), siga os passos abaixo:

#### Pré-requisitos
- Node.js (versão 18 ou superior)
- PNPM (recomendado) ou NPM

#### Passos de Instalação e Execução

1.  **Navegue até o diretório do projeto `inventory-frontend`** no seu terminal.

2.  **Instale as dependências** (se ainda não o fez):
    ```bash
    pnpm install
    # ou
    npm install
    ```

3.  **Execute o servidor de desenvolvimento**:
    ```bash
    pnpm run dev --host
    # ou
    npm run dev -- --host
    ```
    *O parâmetro `--host` é importante para permitir o acesso via rede local, caso necessário.*

4.  **Acesse a aplicação** em seu navegador. O terminal indicará o endereço local, geralmente `http://localhost:5173/` (a porta pode variar se estiver em uso).

## 📊 Dados de Demonstração (Sandbox JSON)

O sistema utiliza uma sandbox JSON completa para simular um backend real. Os dados foram cuidadosamente adaptados para o ramo de fardamentos e incluem:

-   **Itens de Estoque:** Matéria-prima (tecidos com metragem/kg), insumos (aviamentos) e produtos acabados (fardamentos).
-   **Saldos de Estoque:** Quantidades e valores atualizados para cada item.
-   **Fichas Técnicas (BOMs):** Detalhes de quais matérias-primas são necessárias para produzir cada fardamento, com rendimento e perdas.
-   **Movimentações:** Registros de recebimentos, despesas, perdas e transformações.
-   **Estatísticas do Dashboard:** Dados agregados para uma visão gerencial.

Esses arquivos JSON estão localizados na pasta `public/api/` do projeto.

## 🔧 Configuração para Produção

Para gerar uma versão otimizada para produção (deploy em um servidor web estático ou CDN):

### Build para Produção
```bash
pnpm run build
# ou
npm run build
```
Os arquivos otimizados serão gerados na pasta `dist/`.

### Preview da Build
```bash
pnpm run preview
# ou
npm run preview
```

## 🔌 Integração com Backend Real

Embora este projeto seja puramente frontend, ele foi projetado para fácil integração com um backend real. O arquivo `src/services/api.js` centraliza todas as chamadas de dados. Para conectar a um backend real, basta modificar este arquivo para apontar para os seus endpoints de API.

```javascript
// Exemplo de modificação em src/services/api.js
const API_BASE_URL = 'https://sua-api-real.com/api'; // Altere para a URL do seu backend

// As funções de fetch já estarão prontas para usar esta nova base URL
// Ex: const products = await fetchData('products');
```

## 📱 Responsividade e Design

O sistema é totalmente responsivo, adaptando-se a diferentes tamanhos de tela (desktop, laptop, tablet, mobile), garantindo uma experiência de usuário consistente e agradável em qualquer dispositivo.

O design foi cuidadosamente elaborado com uma paleta de cores azuis, tipografia moderna e elementos visuais que transmitem profissionalismo e tecnologia, alinhados à identidade da Stylos Fardamentos.

## 🔒 Segurança (Frontend)

Embora a segurança completa de uma aplicação dependa do backend, o frontend implementa boas práticas como:
- Validação de dados de entrada.
- Sanitização básica de inputs.
- Uso de componentes UI seguros.

## 📄 Licença

Este projeto foi desenvolvido pela Manus AI como um sistema de demonstração e aprimoramento contínuo.

## 🤝 Suporte

Para suporte técnico, dúvidas sobre a implementação ou futuras melhorias, consulte a documentação técnica completa ou entre em contato com a equipe de desenvolvimento.

---

**Desenvolvido por Manus AI para Stylos Fardamentos** - Inovação em Gestão de Produção e Estoque


# stylosfardamentos
