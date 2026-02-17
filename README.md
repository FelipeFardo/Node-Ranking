# Ranking Service

API simples para gerenciar inscrições e um ranking de indicações (Postgres + Redis).

## Visão geral
- Servidor: [src/server.ts](src/server.ts) (Fastify)
- Configuração de environment: [`env`](src/env.ts) ([src/env.ts](src/env.ts))
- Banco: [`db`](src/drizzle/client.ts) ([src/drizzle/client.ts]) com schema [`subscriptions`](src/drizzle/schema/subscriptions.ts)
- Redis: [`redis`](src/redis/client.ts) ([src/redis/client.ts])

## Pré-requisitos
- Node 18+
- Docker (opcional, para Postgres + Redis)
- .env configurado (exemplo abaixo)

## Exemplo .env
```sh
PORT=3333
POSTGRES_URL=postgres://docker:docker@localhost:5432/connect
REDIS_URL=redis://localhost:6379
WEB_URL=http://localhost:5173
```

## Rodando localmente
1. Subir serviços:
```sh
docker-compose up -d
```
(arquivo: [docker-compose.yml](docker-compose.yml))

2. Instalar dependências e rodar em dev:
```sh
npm install
npm run dev
```
(scripts em [package.json](package.json))

## Build
```sh
npm run build
```

## Endpoints principais
- POST /subscriptions — cria inscrição
  - Route: [`subscribeToEventRoute`](src/routes/subscribe-to-event-route.ts)
  - Função: [`subscribeToEvent`](src/functions/subscribe-to-event.ts)
- GET /invites/:subscriberId — redireciona e conta clique
  - Route: [`accessInviteLinkRoute`](src/routes/access-invite-link-route.ts)
  - Função: [`accessInviteLink`](src/functions/access-invite-link.ts)
- GET /ranking — top 3 com score
  - Route: [`getRankingRoute`](src/routes/get-ranking-route.ts)
  - Função: [`getRanking`](src/functions/get-ranking.ts)
- GET /subscribers/:subscriberId/ranking/position — posição no ranking
  - Route: [`getSubscriberRankingPositionRoute`](src/routes/get-subscriber-ranking-position-route.ts)
  - Função: [`getSubscriberRankingPosition`](src/functions/get-subscriber-ranking-position.ts)
- GET /subscribers/:subscriberId/ranking/count — número de convites (score)
  - Route: [`getSubscriberInvitesCountRoute`](src/routes/get-subscriber-invite-count-route.ts)
  - Função: [`getSubscriberInvitesCount`](src/functions/get-subscriber-invites-count.ts)
- GET /subscribers/:subscriberId/ranking/clicks — cliques nos convites
  - Route: [`getSubscriberInvitesClicksRoute`](src/routes/get-subscriber-invite-clicks-route.ts)
  - Função: [`getSubscriberInvitesClicks`](src/functions/get-subscriber-invites-clicks.ts)

Exemplos de requisição em [api.http](api.http).

## Estrutura relevante
- [src/server.ts](src/server.ts)
- [src/env.ts](src/env.ts)
- [src/drizzle/client.ts](src/drizzle/client.ts)
- [src/drizzle/schema/subscriptions.ts](src/drizzle/schema/subscriptions.ts)
- [src/redis/client.ts](src/redis/client.ts)
- Rotas: [src/routes](src/routes)
- Funções: [src/functions](src/functions)
- Migrações: [src/drizzle/migrations](src/drizzle/migrations)

## Notas
- O ranking usa um sorted set em Redis: chave `referral:ranking`.
- Contador de acessos usa hash Redis: chave `referral:access-count`.

```// filepath: /README.md
# Ranking Service

API simples para gerenciar inscrições e um ranking de indicações (Postgres + Redis).

## Visão geral
- Servidor: [src/server.ts](src/server.ts) (Fastify)
- Configuração de environment: [`env`](src/env.ts) ([src/env.ts](src/env.ts))
- Banco: [`db`](src/drizzle/client.ts) ([src/drizzle/client.ts]) com schema [`subscriptions`](src/drizzle/schema/subscriptions.ts)
- Redis: [`redis`](src/redis/client.ts) ([src/redis/client.ts])

## Pré-requisitos
- Node 18+
- Docker (opcional, para Postgres + Redis)
- .env configurado (exemplo abaixo)

## Exemplo .env
```sh
PORT=3333
POSTGRES_URL=postgres://docker:docker@localhost:5432/connect
REDIS_URL=redis://localhost:6379
WEB_URL=http://localhost:5173
```

## Rodando localmente
1. Subir serviços:
```sh
docker-compose up -d
```
(arquivo: [docker-compose.yml](docker-compose.yml))

2. Instalar dependências e rodar em dev:
```sh
npm install
npm run dev
```
(scripts em [package.json](package.json))

## Build
```sh
npm run build
```

## Endpoints principais
- POST /subscriptions — cria inscrição
  - Route: [`subscribeToEventRoute`](src/routes/subscribe-to-event-route.ts)
  - Função: [`subscribeToEvent`](src/functions/subscribe-to-event.ts)
- GET /invites/:subscriberId — redireciona e conta clique
  - Route: [`accessInviteLinkRoute`](src/routes/access-invite-link-route.ts)
  - Função: [`accessInviteLink`](src/functions/access-invite-link.ts)
- GET /ranking — top 3 com score
  - Route: [`getRankingRoute`](src/routes/get-ranking-route.ts)
  - Função: [`getRanking`](src/functions/get-ranking.ts)
- GET /subscribers/:subscriberId/ranking/position — posição no ranking
  - Route: [`getSubscriberRankingPositionRoute`](src/routes/get-subscriber-ranking-position-route.ts)
  - Função: [`getSubscriberRankingPosition`](src/functions/get-subscriber-ranking-position.ts)
- GET /subscribers/:subscriberId/ranking/count — número de convites (score)
  - Route: [`getSubscriberInvitesCountRoute`](src/routes/get-subscriber-invite-count-route.ts)
  - Função: [`getSubscriberInvitesCount`](src/functions/get-subscriber-invites-count.ts)
- GET /subscribers/:subscriberId/ranking/clicks — cliques nos convites
  - Route: [`getSubscriberInvitesClicksRoute`](src/routes/get-subscriber-invite-clicks-route.ts)
  - Função: [`getSubscriberInvitesClicks`](src/functions/get-subscriber-invites-clicks.ts)

Exemplos de requisição em [api.http](api.http).

## Estrutura relevante
- [src/server.ts](src/server.ts)
- [src/env.ts](src/env.ts)
- [src/drizzle/client.ts](src/drizzle/client.ts)
- [src/drizzle/schema/subscriptions.ts](src/drizzle/schema/subscriptions.ts)
- [src/redis/client.ts](src/redis/client.ts)
- Rotas: [src/routes](src/routes)
- Funções: [src/functions](src/functions)
- Migrações: [src/drizzle/migrations](src/drizzle/migrations)

## Notas
- O ranking usa um sorted set em Redis: chave `referral:ranking`.
- Contador de acessos usa hash Redis: chave `referral:access-count`.
