# Microsservico de Pedidos (orders)

Microsservico em Node.js + TypeScript + Express com arquitetura em camadas:
- models
- services
- controllers

## Entidade Pedido
- items: array de itens do pedido

Cada item contem:
- productId: string (id do produto no microsservico de menu)
- quantity: number (inteiro > 0)

## Observacao sobre ORM
Sequelize nao oferece suporte oficial a MongoDB nas versoes atuais. Para manter MongoDB como banco, foi usado Mongoose como ODM/ORM para os models.

## Como rodar
1. Copie `.env.example` para `.env`.
2. Ajuste `MONGODB_URI`, `RABBITMQ_URL` e `RABBITMQ_QUEUE`.
3. Execute:

```bash
npm run dev
```

## Rodar com Docker Compose
Execute na pasta `orders`:

```bash
docker compose up --build
```

Servicos:
- API Node.js: `http://localhost:3001`
- MongoDB: `mongodb://localhost:27018`
- RabbitMQ AMQP: `amqp://localhost:5672`
- RabbitMQ Management UI: `http://localhost:15672` (usuario/senha padrao: `guest`/`guest`)

Inicializacao do MongoDB:
- Banco: `orders_db`
- Collection criada no primeiro start: `orders`

## Integracao RabbitMQ
- A cada `POST /orders` com sucesso, o servico publica uma mensagem na fila configurada em `RABBITMQ_QUEUE`.
- Evento publicado:
  - `event`: `ORDER_CREATED`
  - `createdAt`: timestamp ISO
  - `data`: pedido criado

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
- `POST /orders`
- `GET /orders`
- `GET /orders/:id`
- `PUT /orders/:id`
- `DELETE /orders/:id`

### Exemplo de payload (POST /orders)
```json
{
  "items": [
    {
      "productId": "67f9950f8d0f6f8e7a6af001",
      "quantity": 2
    },
    {
      "productId": "67f9950f8d0f6f8e7a6af002",
      "quantity": 1
    }
  ]
}
```
