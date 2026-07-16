# 💰 FinTrack — Sistema de Gestão Financeira Pessoal

Dashboard full-stack para rastrear receitas, despesas e metas de economia, com
gráficos interativos e autenticação de usuário. Projeto pensado como peça de
portfólio: demonstra front-end reativo, consumo de API REST, modelagem de
dados relacional e visualização de dados.

## ✨ Funcionalidades

- Cadastro/login de usuário com autenticação via JWT
- CRUD de transações (receitas e despesas) com categorias
- Metas de economia com barra de progresso
- Dashboard com cards de resumo (saldo, receitas, despesas, taxa de economia)
- Gráfico de evolução do saldo (linha) e despesas por categoria (rosca) com Chart.js
- Filtros por período e categoria
- API REST documentada, pronta para PostgreSQL

## 🛠️ Stack

| Camada     | Tecnologia                                  |
|------------|----------------------------------------------|
| Frontend   | React 18 (Vite), React Router, Chart.js, Axios |
| Backend    | Node.js, Express, JWT, bcrypt                |
| Banco      | PostgreSQL                                   |
| ORM        | pg (node-postgres), SQL puro com migrations  |

## 📁 Estrutura

```
finance-dashboard/
├── backend/
│   ├── database/
│   │   └── schema.sql          # criação das tabelas
│   ├── src/
│   │   ├── config/db.js        # conexão com PostgreSQL
│   │   ├── controllers/        # lógica de negócio
│   │   ├── middleware/auth.js  # verificação de JWT
│   │   ├── models/             # queries SQL por entidade
│   │   ├── routes/             # rotas Express
│   │   └── server.js           # entrada da aplicação
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/         # Dashboard, gráficos, formulários, listas
    │   ├── pages/               # Login, Register, Dashboard
    │   ├── context/AuthContext.jsx
    │   ├── services/api.js     # instância axios
    │   └── App.jsx
    ├── index.html
    └── package.json
```

## 🚀 Como rodar localmente

### 1. Banco de dados

Crie um banco PostgreSQL e rode o schema:

```bash
createdb fintrack
psql -d fintrack -f backend/database/schema.sql
```

### 2. Backend

```bash
cd backend
cp .env.example .env   # edite com suas credenciais do PostgreSQL e um JWT_SECRET
npm install
npm run dev             # http://localhost:4000
```

### 3. Frontend

```bash
cd frontend
npm install
npm run dev              # http://localhost:5173
```

O frontend consome a API em `VITE_API_URL` (padrão `http://localhost:4000/api`),
configurável em `frontend/.env`.

## 🔌 Principais endpoints da API

| Método | Rota                     | Descrição                          |
|--------|---------------------------|-------------------------------------|
| POST   | /api/auth/register        | Cria usuário                        |
| POST   | /api/auth/login            | Login, retorna JWT                  |
| GET    | /api/transactions          | Lista transações (filtros opcionais)|
| POST   | /api/transactions          | Cria transação                      |
| PUT    | /api/transactions/:id      | Atualiza transação                  |
| DELETE | /api/transactions/:id      | Remove transação                    |
| GET    | /api/goals                 | Lista metas de economia             |
| POST   | /api/goals                 | Cria meta                           |
| PUT    | /api/goals/:id/contribute  | Adiciona valor a uma meta           |
| GET    | /api/dashboard/summary     | Saldo, receitas, despesas, série mensal |

Todas as rotas exceto `/auth/*` exigem header `Authorization: Bearer <token>`.

## 🗺️ Roadmap sugerido (para evoluir o portfólio)

- [ ] Exportação de relatórios em PDF/CSV
- [ ] Orçamento mensal por categoria com alertas
- [ ] Suporte a múltiplas contas/carteiras
- [ ] Deploy: backend no Render/Railway, frontend na Vercel, banco no Supabase/Neon

## 📄 Licença

MIT — sinta-se livre para usar como base do seu portfólio.
