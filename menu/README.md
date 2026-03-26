# Microsservico de Cardapio (menu)

Microsservico em Node.js + TypeScript + Express com arquitetura em camadas:
- models
- services
- controllers

## Entidade Produto
- title: string
- description: string
- price: number

## Observacao sobre ORM
Sequelize nao oferece suporte oficial a MongoDB nas versoes atuais. Para manter MongoDB como banco, foi usado Mongoose como ODM/ORM para os models.

## Como rodar
1. Copie `.env.example` para `.env`.
2. Ajuste `MONGODB_URI`.
3. Execute:

```bash
npm run dev
```

## Rodar com Docker Compose
Execute na pasta `menu`:

```bash
docker compose up --build
```

Servicos:
- API Node.js: `http://localhost:3000`
- MongoDB: `mongodb://localhost:27017`

Inicializacao do MongoDB:
- Banco: `menu_db`
- Collections criadas no primeiro start: `menu_db` e `products`

Para reiniciar do zero (apaga dados persistidos):

```bash
docker compose down -v
```

## Scripts
- `npm run dev`: sobe em modo desenvolvimento
- `npm run build`: compila TypeScript para `dist`
- `npm start`: executa compilado

## Rotas
- `GET /health`
- `POST /products`
- `GET /products`
- `GET /products/:id`
- `PUT /products/:id`
- `DELETE /products/:id`

### Exemplo de payload (POST /products)
```json
{
  "title": "X-Burger",
  "description": "Bread, beef and cheese",
  "price": 24.9
}
```
