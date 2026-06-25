# Diario de Aprendizado

Aplicacao fullstack local para registrar entradas de aprendizado, com backend em FastAPI, frontend em HTML/CSS/JavaScript puro e persistencia em arquivos JSON.

## Funcionalidades

- Cadastro de usuario com e-mail e senha de ate 4 caracteres.
- Login com usuario cadastrado.
- Criacao, listagem, edicao e exclusao de entradas do diario.
- Edicao e exclusao do cadastro do usuario.
- Armazenamento local em `backend/entradas.json` e `backend/usuarios.json`.

## Estrutura

```text
backend/
  main.py
  requirements.txt

frontend/
  index.html
  style.css
  app.js

design.md
requisitos.md
tarefas.md
```

## Como Rodar

Abra o PowerShell e instale as dependencias do backend:

```powershell
cd C:\Users\gabri\diario-aprendizado\specs\backend
python -m pip install -r requirements.txt
```

Inicie a API:

```powershell
python -m uvicorn main:app --reload --port 8000
```

Depois abra o frontend no navegador:

```text
C:\Users\gabri\diario-aprendizado\specs\frontend\index.html
```

## API

URL base:

```text
http://localhost:8000
```

Rotas principais:

```text
POST   /usuarios
POST   /login
PUT    /usuarios/{id}
DELETE /usuarios/{id}

GET    /entradas
POST   /entradas
PUT    /entradas/{id}
DELETE /entradas/{id}
```

## Exemplo de Cadastro

```json
{
  "email": "usuario@email.com",
  "senha": "1234"
}
```

## Exemplo de Entrada

```json
{
  "data": "2026-06-25",
  "tema": "FastAPI",
  "resumo": "Aprendi a criar rotas de API.",
  "dificuldades": "Entender os metodos HTTP."
}
```

## Observacoes

Este projeto usa arquivos JSON como armazenamento local. Os arquivos `backend/entradas.json` e `backend/usuarios.json` sao gerados automaticamente e nao sao versionados no Git.
