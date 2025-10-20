# 📊 Análise de Dados via API

Uma API que recebe um arquivo JSON com 100.000 usuários e oferece endpoints performáticos e bem estruturados para análise dos dados. API desenvolvida como resolução pessoal de um desafio do canal Codecon.

- [Arquivo com 100 mil usuários](https://drive.google.com/file/d/1zOweCB2jidgHwirp_8oBnFyDgJKkWdDA/view?usp=sharing)

## 🎯 Endpoints da API

### `POST /upload`
Recebe e armazena os usuários na memória.

### `GET /superusers`
- Retorna os dados filtrados.
- Filtro: `score >= 900` e `active = true`

### `GET /top-countries`
- Agrupa os superusuários por país.
- Retorna os 5 países com maior número de superusuários.

### `GET /team-insights`
- Agrupa por `team.name`.
- Retorna: total de membros, líderes, projetos concluídos e % de membros ativos.

### `GET /active-users-per-day`
- Conta quantos logins aconteceram por data.
- param opcional: `/:min` para filtrar dias com pelo menos x logins.
