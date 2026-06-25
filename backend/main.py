import json
from pathlib import Path
from typing import Any
import re

from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, ConfigDict, field_validator


BASE_DIR = Path(__file__).resolve().parent
ENTRADAS_PATH = BASE_DIR / "entradas.json"
USUARIOS_PATH = BASE_DIR / "usuarios.json"

app = FastAPI(title="Diario de Aprendizado")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


class EntradaDados(BaseModel):
    model_config = ConfigDict(extra="forbid")

    data: str
    tema: str
    resumo: str
    dificuldades: str

    @field_validator("data", "tema", "resumo", "dificuldades")
    @classmethod
    def validar_texto_obrigatorio(cls, valor: str) -> str:
        valor = valor.strip()
        if not valor:
            raise ValueError("Campo obrigatorio nao pode ser vazio.")
        return valor


class UsuarioDados(BaseModel):
    model_config = ConfigDict(extra="forbid")

    email: str
    senha: str

    @field_validator("email")
    @classmethod
    def validar_email(cls, valor: str) -> str:
        valor = valor.strip().lower()

        if not re.match(r"^[^@\s]+@[^@\s]+\.[^@\s]+$", valor):
            raise ValueError("Informe um e-mail valido.")

        return valor

    @field_validator("senha")
    @classmethod
    def validar_senha(cls, valor: str) -> str:
        valor = valor.strip()

        if not valor:
            raise ValueError("Senha obrigatoria.")

        if len(valor) > 4:
            raise ValueError("A senha deve ter no maximo 4 caracteres.")

        return valor


def garantir_arquivo_entradas() -> None:
    if not ENTRADAS_PATH.exists():
        salvar_entradas([])


def garantir_arquivo_usuarios() -> None:
    if not USUARIOS_PATH.exists():
        salvar_usuarios([])


def ler_entradas() -> list[dict[str, Any]]:
    garantir_arquivo_entradas()

    with ENTRADAS_PATH.open("r", encoding="utf-8") as arquivo:
        return json.load(arquivo)


def ler_usuarios() -> list[dict[str, Any]]:
    garantir_arquivo_usuarios()

    with USUARIOS_PATH.open("r", encoding="utf-8") as arquivo:
        return json.load(arquivo)


def salvar_entradas(entradas: list[dict[str, Any]]) -> None:
    with ENTRADAS_PATH.open("w", encoding="utf-8") as arquivo:
        json.dump(entradas, arquivo, ensure_ascii=False, indent=2)


def salvar_usuarios(usuarios: list[dict[str, Any]]) -> None:
    with USUARIOS_PATH.open("w", encoding="utf-8") as arquivo:
        json.dump(usuarios, arquivo, ensure_ascii=False, indent=2)


def gerar_proximo_id(entradas: list[dict[str, Any]]) -> int:
    if not entradas:
        return 1

    return max(entrada["id"] for entrada in entradas) + 1


def encontrar_indice_entrada(entradas: list[dict[str, Any]], entrada_id: int) -> int:
    for indice, entrada in enumerate(entradas):
        if entrada["id"] == entrada_id:
            return indice

    raise HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail="Entrada nao encontrada.",
    )


def encontrar_indice_usuario(usuarios: list[dict[str, Any]], usuario_id: int) -> int:
    for indice, usuario in enumerate(usuarios):
        if usuario["id"] == usuario_id:
            return indice

    raise HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail="Usuario nao encontrado.",
    )


def validar_email_disponivel(
    usuarios: list[dict[str, Any]],
    email: str,
    usuario_id_ignorado: int | None = None,
) -> None:
    for usuario in usuarios:
        if usuario["email"] == email and usuario["id"] != usuario_id_ignorado:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="Este e-mail ja esta cadastrado.",
            )


garantir_arquivo_entradas()
garantir_arquivo_usuarios()


@app.get("/entradas")
def listar_entradas() -> list[dict[str, Any]]:
    return ler_entradas()


@app.post("/entradas", status_code=status.HTTP_201_CREATED)
def criar_entrada(dados: EntradaDados) -> dict[str, Any]:
    entradas = ler_entradas()
    nova_entrada = {
        "id": gerar_proximo_id(entradas),
        **dados.model_dump(),
    }

    entradas.append(nova_entrada)
    salvar_entradas(entradas)

    return nova_entrada


@app.put("/entradas/{id}")
def atualizar_entrada(id: int, dados: EntradaDados) -> dict[str, Any]:
    entradas = ler_entradas()
    indice = encontrar_indice_entrada(entradas, id)
    entrada_atualizada = {
        "id": id,
        **dados.model_dump(),
    }

    entradas[indice] = entrada_atualizada
    salvar_entradas(entradas)

    return entrada_atualizada


@app.delete("/entradas/{id}")
def apagar_entrada(id: int) -> dict[str, str]:
    entradas = ler_entradas()
    indice = encontrar_indice_entrada(entradas, id)

    entradas.pop(indice)
    salvar_entradas(entradas)

    return {"mensagem": "Entrada apagada com sucesso."}


@app.post("/usuarios", status_code=status.HTTP_201_CREATED)
def criar_usuario(dados: UsuarioDados) -> dict[str, Any]:
    usuarios = ler_usuarios()
    validar_email_disponivel(usuarios, dados.email)

    novo_usuario = {
        "id": gerar_proximo_id(usuarios),
        **dados.model_dump(),
    }

    usuarios.append(novo_usuario)
    salvar_usuarios(usuarios)

    return novo_usuario


@app.post("/login")
def fazer_login(dados: UsuarioDados) -> dict[str, Any]:
    usuarios = ler_usuarios()

    for usuario in usuarios:
        if usuario["email"] == dados.email and usuario["senha"] == dados.senha:
            return {
                "id": usuario["id"],
                "email": usuario["email"],
            }

    raise HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="E-mail ou senha invalidos.",
    )


@app.put("/usuarios/{id}")
def atualizar_usuario(id: int, dados: UsuarioDados) -> dict[str, Any]:
    usuarios = ler_usuarios()
    indice = encontrar_indice_usuario(usuarios, id)
    validar_email_disponivel(usuarios, dados.email, usuario_id_ignorado=id)

    usuario_atualizado = {
        "id": id,
        **dados.model_dump(),
    }

    usuarios[indice] = usuario_atualizado
    salvar_usuarios(usuarios)

    return usuario_atualizado


@app.delete("/usuarios/{id}")
def apagar_usuario(id: int) -> dict[str, str]:
    usuarios = ler_usuarios()
    indice = encontrar_indice_usuario(usuarios, id)

    usuarios.pop(indice)
    salvar_usuarios(usuarios)

    return {"mensagem": "Usuario apagado com sucesso."}


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
