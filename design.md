# Design - Diario de Aprendizado

## 1. Arquitetura

A aplicacao sera uma aplicacao fullstack local composta por tres partes:

- Backend: API HTTP criada com Python e FastAPI.
- Frontend: interface web criada com HTML, CSS e JavaScript puro, sem frameworks.
- Armazenamento: arquivos locais `entradas.json` e `usuarios.json`, sem uso de banco de dados.

O frontend sera responsavel por exibir as entradas do diario, capturar dados do usuario e chamar a API usando `fetch`.

O backend sera responsavel por validar os dados recebidos, aplicar as regras de CRUD e persistir as entradas no arquivo `entradas.json` e os usuarios no arquivo `usuarios.json`.

O arquivo `entradas.json` armazenara uma lista de entradas. Se o arquivo ainda nao existir, o backend deve tratar isso como uma lista vazia nas operacoes de leitura e deve criar o arquivo automaticamente ao salvar a primeira entrada.

O arquivo `usuarios.json` armazenara uma lista de usuarios cadastrados. Se o arquivo ainda nao existir, o backend deve tratar isso como uma lista vazia nas operacoes de leitura e deve criar o arquivo automaticamente ao salvar o primeiro usuario.

## 2. Modelo de dados

Cada entrada do diario deve ter exatamente os seguintes campos:

```json
{
  "id": 1,
  "data": "2026-06-24",
  "tema": "FastAPI",
  "resumo": "Aprendi a criar rotas e retornar dados em JSON.",
  "dificuldades": "Entender como organizar os endpoints."
}
```

### Campos

- `id`: numero inteiro unico, gerado automaticamente pelo backend.
- `data`: texto obrigatorio representando a data da entrada.
- `tema`: texto obrigatorio representando o tema estudado.
- `resumo`: texto obrigatorio com o resumo do aprendizado.
- `dificuldades`: texto obrigatorio descrevendo as dificuldades encontradas.

### Formato do arquivo entradas.json

O arquivo `entradas.json` deve conter uma lista de entradas:

```json
[
  {
    "id": 1,
    "data": "2026-06-24",
    "tema": "FastAPI",
    "resumo": "Aprendi a criar rotas e retornar dados em JSON.",
    "dificuldades": "Entender como organizar os endpoints."
  }
]
```

### Usuario

Cada usuario cadastrado deve ter exatamente os seguintes campos:

```json
{
  "id": 1,
  "email": "usuario@email.com",
  "senha": "1234"
}
```

#### Campos

- `id`: numero inteiro unico, gerado automaticamente pelo backend.
- `email`: texto obrigatorio, com formato de e-mail valido e unico entre os usuarios cadastrados.
- `senha`: texto obrigatorio com no maximo 4 caracteres.

### Formato do arquivo usuarios.json

O arquivo `usuarios.json` deve conter uma lista de usuarios:

```json
[
  {
    "id": 1,
    "email": "usuario@email.com",
    "senha": "1234"
  }
]
```

## 3. Contrato da API

| Operacao | Metodo HTTP | Caminho | Corpo esperado | Resposta de sucesso | Respostas de erro possiveis |
|---|---|---|---|---|---|
| Criar entrada | `POST` | `/entradas` | `{ "data": "2026-06-24", "tema": "FastAPI", "resumo": "Aprendi rotas.", "dificuldades": "Validacao dos dados." }` | `201 Created` com a entrada criada, incluindo `id`, `data`, `tema`, `resumo` e `dificuldades`. | `422 Unprocessable Entity` se `data`, `tema`, `resumo` ou `dificuldades` estiver ausente, vazio ou invalido. |
| Listar entradas | `GET` | `/entradas` | Nao possui corpo. | `200 OK` com uma lista de entradas. Retorna `[]` se nao houver entradas ou se `entradas.json` ainda nao existir. | Nao ha erro esperado para arquivo inexistente; esse caso deve retornar lista vazia. |
| Buscar entrada por id | `GET` | `/entradas/{id}` | Nao possui corpo. | `200 OK` com a entrada encontrada, incluindo `id`, `data`, `tema`, `resumo` e `dificuldades`. | `404 Not Found` se nao existir entrada com o `id` informado. |
| Editar entrada | `PUT` | `/entradas/{id}` | `{ "data": "2026-06-25", "tema": "JavaScript", "resumo": "Pratiquei fetch.", "dificuldades": "Tratar erros da API." }` | `200 OK` com a entrada atualizada, mantendo o mesmo `id` e retornando `data`, `tema`, `resumo` e `dificuldades` atualizados. | `404 Not Found` se nao existir entrada com o `id` informado. `422 Unprocessable Entity` se `data`, `tema`, `resumo` ou `dificuldades` estiver ausente, vazio ou invalido. |
| Apagar entrada | `DELETE` | `/entradas/{id}` | Nao possui corpo. | `204 No Content` sem corpo de resposta. | `404 Not Found` se nao existir entrada com o `id` informado ou se `entradas.json` ainda nao existir. |
| Entrar no diario | `POST` | `/login` | `{ "email": "usuario@email.com", "senha": "1234" }` | `200 OK` com `id` e `email` do usuario autenticado. | `401 Unauthorized` se o e-mail ou senha estiver incorreto. `422 Unprocessable Entity` se `email` ou `senha` estiver invalido. |
| Criar usuario | `POST` | `/usuarios` | `{ "email": "usuario@email.com", "senha": "1234" }` | `201 Created` com o usuario criado, incluindo `id`, `email` e `senha`. | `422 Unprocessable Entity` se `email` ou `senha` estiver ausente, vazio ou invalido. `409 Conflict` se o e-mail ja estiver cadastrado. |
| Editar usuario | `PUT` | `/usuarios/{id}` | `{ "email": "novo@email.com", "senha": "4321" }` | `200 OK` com o usuario atualizado, mantendo o mesmo `id`. | `404 Not Found` se nao existir usuario com o `id` informado. `422 Unprocessable Entity` se `email` ou `senha` estiver invalido. `409 Conflict` se o novo e-mail ja estiver sendo usado por outro usuario. |
| Apagar usuario | `DELETE` | `/usuarios/{id}` | Nao possui corpo. | `200 OK` com mensagem de confirmacao. | `404 Not Found` se nao existir usuario com o `id` informado ou se `usuarios.json` ainda nao existir. |

### Observacoes do contrato

- O campo `id` nao deve ser enviado no corpo das requisicoes de criacao ou edicao.
- O campo `id` deve ser gerado automaticamente na criacao.
- Na edicao, o `id` da entrada existente deve ser preservado.
- As operacoes que alteram dados devem salvar o novo estado no arquivo `entradas.json`.
- As operacoes de cadastro devem salvar o novo estado no arquivo `usuarios.json`.
- O e-mail de usuario deve ser unico.
- A senha do usuario deve ter no maximo 4 caracteres.
- As respostas de erro devem retornar uma mensagem clara explicando o problema.
