**Trabalho_PAW - Marketplace Digital de Proximidade**: 
Este repositório contém o projeto prático desenvolvido para a unidade curricular de Programação em Ambiente Web (PAW), na Escola Superior de Tecnologia e Gestão (ESTG) do Politécnico do Porto.

**Visão Geral**: 
O projeto consiste numa plataforma de marketplace concebida para digitalizar a oferta de pequenos supermercados e mercearias locais. 
O sistema centraliza o comércio de proximidade, permitindo que os consumidores finais encontrem produtos, comparem valores e efetuem compras online, integrando ainda uma rede logística de estafetas de entrega.

**Perfis e Funcionalidades**: 
A solução gere quatro tipos de utilizadores distintos, cada um com as suas capacidades específicas:

**Consumidor (Cliente)**: 
Autenticação, navegação por catálogo, comparação de preçários, gestão de carrinho de compras e acompanhamento de encomendas.

**Parceiro Comercial (Supermercado)**: 
Gestão autónoma da montra digital, controlo de stock, configuração de taxas de entrega e processamento de pedidos recebidos.

**Operador de Logística (Estafeta)**: 
Visualização de entregas disponíveis, atualização de estados de envio em tempo real e consulta de histórico de serviços prestados.

**Gestor de Sistema (Administrador)**: 
Controlo total sobre a plataforma, validação de novos parceiros comerciais, moderação de conteúdos e gestão de categorias globais.

**Stack Tecnológica e Organização** 
A aplicação foi estruturada seguindo o padrão MVC (Model-View-Controller) e assenta numa arquitetura Cliente-Servidor:

Runtime: 
    Node.js

Framework Web: 
    ExpressJS

Persistência de Dados: 
    MongoDB

Visualização: 
EJS (Embedded JavaScript templates)

Sessões: 
express-session para persistência de estado do utilizador

Estrutura do Projeto

```
trabalho_paw/
├── app.js                 # ficheiro principal da aplicação
├── package.json           # dependências do projeto
├── models/                # modelos do MongoDB
│   ├── Encomenda.js
│   ├── Produto.js
│   ├── Utilizador.js
│   └── Venda.js
├── controllers/           # controladores da aplicação
│   ├── adminController.js
│   ├── estafetaController.js
│   ├── indexController.js
│   └── produtoController.js
├── routes/                # definição das rotas
│   ├── admin.js
│   ├── estafeta.js
│   ├── index.js
│   └── produtos.js
├── middleware/            # middleware de autenticação
├── views/                 # templates EJS
│   ├── admin.ejs
│   ├── login.ejs
│   ├── perfil.ejs
│   ├── registar.ejs
│   ├── admin/
│   ├── cliente/
│   ├── estafeta/
│   └── produtos/
└── public/                # ficheiros estáticos
```

Autor
    Guilherme Gomes - Nº 8240352

Instalação e Execução
Para correr o projeto localmente, siga estes passos:

Garanta que tenha o Node.js e acesso a uma instância de MongoDB.

Instale os pacotes necessários:

```bash
npm install
```

    Configure o ambiente criando um ficheiro .env na raiz:

    Inicie a aplicação:

```bash
node app.js
```

    Aceda à aplicação no seu navegador: `http://localhost:3000`

Accounts

Utilize as seguintes credenciais para utilizar todos os perfis:

Client (Cliente)

- **User**: cliente@estg.ipp.pt
- **Pass**: 123

Market (Supermercado / Mercearia)

- **User**: mercadogomes@mercado1.com
- **Pass**: 123

- **User**: mercadofelgueiras@mercado2.com
- **Pass**: 123

Courier (Estafeta)

- **User**: estafeta@estg.ipp.pt
- **Pass**: 123

Admin (Administrador)

- **User**: 
- **Pass**: 

Funcionalidades Implementadas

A plataforma possui múltiplas funcionalidades focadas no sistema de contas e regras de domínio:

- **Front-Office (Interfaces EJS)**: Implementação completa da UI MVC com EJS, incluindo dashboards dinâmicos para cada tipo de utilizador.
- **Autenticação de Base**: Registo e Login para clientes, Supermercados e Estafetas com encriptação e gestão de sessões.
- **Supermercado**: Criação de loja, configuração do modelo de entrega, gestão de produtos/categorias, receção e processamento de encomendas.
- **Cliente**: Sistema completo de navegação do catálogo, visualização de produtos da loja, adição ao carrinho e checkout.
- **Estafeta / Courier**: Gestão do perfil, definição do raio de entrega e capacidade de adotar encomendas pendentes para distribuição.
- **Administrador**: Interface para gestão de utilizadores e supermercados, moderação de produtos e avaliações.
- **Sistema de Vendas (POS)**: Registo de vendas em caixa simulando compra em loja física.
