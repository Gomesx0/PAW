# PAW - Milestone 2 — Frontoffice Angular

## Estrutura do projeto

```
trabalho_paw/
├── app.js                  ← Servidor principal do M1 (EJS backoffice, porta 3000)
├── api/                    ← API REST para o Angular (porta 3001)
│   ├── server.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── produtos.js
│   │   ├── encomendas.js
│   │   └── supermercados.js
│   ├── middleware/
│   │   └── auth.js
│   └── models/             ← Mesmos modelos do M1
└── frontend/               ← Projeto Angular (porta 4200)
    └── src/app/
        ├── components/
        │   ├── navbar/
        │   ├── login/
        │   ├── registar/
        │   ├── marketplace/
        │   ├── carrinho/
        │   └── perfil/
        ├── services/
        │   ├── auth.service.ts
        │   ├── auth.interceptor.ts
        │   ├── produtos.service.ts
        │   ├── supermercados.service.ts
        │   ├── encomendas.service.ts
        │   └── carrinho.service.ts
        └── guards/
            └── auth.guard.ts
```

## Como correr o projeto

### 1. API REST (porta 3001)

```bash
cd api
npm install
node server.js
```

A documentação Swagger fica disponível em: http://localhost:3001/api-docs

### 2. Frontend Angular (porta 4200)

```bash
cd frontend
npm install
npx ng serve
```

A aplicação Angular fica disponível em: http://localhost:4200

### 3. Backoffice M1 (porta 3000) — opcional

```bash
# na raiz do projeto
npm install
node app.js
```

## Funcionalidades do frontoffice (M2)

- **Registo e login** de clientes com JWT
- **Marketplace** com pesquisa por nome, filtro por categoria e ordenação por preço
- **Comparação de preços** do mesmo produto em diferentes supermercados
- **Carrinho de compras** persistente (localStorage) com gestão de quantidades
- **Checkout** com escolha de método de entrega (levantamento/estafeta)
- **Perfil do cliente** com edição de dados pessoais
- **Histórico de encomendas** com opção de cancelamento (até 5 min)
- **Dashboard** do cliente com estatísticas e produtos mais comprados
- **Swagger** com toda a API documentada em `/api-docs`

## Tecnologias utilizadas

- **Frontend:** Angular 17 (standalone components), Bootstrap 5, Bootstrap Icons
- **Backend:** Node.js, ExpressJS, Mongoose
- **Base de dados:** MongoDB (mesma do M1)
- **Autenticação:** JWT (JSON Web Tokens)
- **Documentação API:** Swagger (OpenAPI 3.0)
