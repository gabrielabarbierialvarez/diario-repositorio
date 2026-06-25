# Requisitos - Diario de Aprendizado

## Historia 1: Criar entrada

- Como usuario, quero criar uma entrada no diario para que eu possa registrar o que aprendi em uma data especifica.

### Criterios de aceitacao

- Deve ser possivel criar uma entrada informando `data`, `tema`, `resumo` e `dificuldades`.
- O sistema deve gerar automaticamente um `id` unico para cada nova entrada.
- A entrada criada deve ser armazenada no arquivo local `entradas.json`.
- A resposta da criacao deve retornar a entrada completa, incluindo `id`, `data`, `tema`, `resumo` e `dificuldades`.
- Nao deve ser possivel criar uma entrada sem `data`.
- Nao deve ser possivel criar uma entrada sem `tema`.
- Nao deve ser possivel criar uma entrada sem `resumo`.
- Nao deve ser possivel criar uma entrada sem `dificuldades`.
- Se algum campo obrigatorio estiver ausente, o sistema deve retornar erro de validacao.
- Se o arquivo `entradas.json` ainda nao existir, o sistema deve cria-lo automaticamente ao salvar a primeira entrada.

## Historia 2: Listar entradas

- Como usuario, quero listar as entradas do diario para que eu possa revisar meu historico de aprendizado.

### Criterios de aceitacao

- Deve ser possivel visualizar todas as entradas cadastradas.
- Cada entrada listada deve exibir `id`, `data`, `tema`, `resumo` e `dificuldades`.
- As entradas devem ser carregadas a partir do arquivo local `entradas.json`.
- Se nao houver entradas cadastradas, o sistema deve retornar uma lista vazia.
- Se o arquivo `entradas.json` ainda nao existir, o sistema deve considerar que nao ha entradas cadastradas e retornar uma lista vazia.
- A listagem nao deve alterar o conteudo do arquivo `entradas.json`.

## Historia 3: Editar entrada

- Como usuario, quero editar uma entrada do diario para que eu possa corrigir ou atualizar informacoes registradas anteriormente.

### Criterios de aceitacao

- Deve ser possivel editar uma entrada existente usando seu `id`.
- Deve ser possivel atualizar `data`, `tema`, `resumo` e `dificuldades`.
- O `id` da entrada nao deve ser alterado durante a edicao.
- A entrada atualizada deve ser salva no arquivo local `entradas.json`.
- A resposta da edicao deve retornar a entrada completa atualizada, incluindo `id`, `data`, `tema`, `resumo` e `dificuldades`.
- Nao deve ser possivel editar uma entrada inexistente.
- Se o `id` informado nao existir, o sistema deve retornar erro de nao encontrado.
- Nao deve ser possivel salvar a edicao com `data` vazia ou ausente.
- Nao deve ser possivel salvar a edicao com `tema` vazio ou ausente.
- Nao deve ser possivel salvar a edicao com `resumo` vazio ou ausente.
- Nao deve ser possivel salvar a edicao com `dificuldades` vazio ou ausente.
- Se algum campo obrigatorio estiver invalido, o sistema deve retornar erro de validacao.

## Historia 4: Apagar entrada

- Como usuario, quero apagar uma entrada do diario para que eu possa remover registros que nao desejo mais manter.

### Criterios de aceitacao

- Deve ser possivel apagar uma entrada existente usando seu `id`.
- Ao apagar uma entrada, ela deve ser removida do arquivo local `entradas.json`.
- Apos a remocao, a entrada apagada nao deve aparecer mais na listagem.
- Nao deve ser possivel apagar uma entrada inexistente.
- Se o `id` informado nao existir, o sistema deve retornar erro de nao encontrado.
- Apagar uma entrada nao deve alterar as demais entradas cadastradas.
- Se o arquivo `entradas.json` ainda nao existir, o sistema deve retornar erro de nao encontrado ao tentar apagar uma entrada.

## Historia 5: Acessar o diario com login

- Como usuario, quero acessar o diario por uma tela de login para que o uso da aplicacao comece com uma identificacao simples.

### Criterios de aceitacao

- Deve existir uma tela de login antes da exibicao do diario.
- O campo de usuario deve ser um e-mail obrigatorio.
- O campo de senha deve ser obrigatorio.
- A senha deve ter no maximo 4 caracteres.
- Nao deve ser possivel acessar o diario com e-mail invalido.
- Nao deve ser possivel acessar o diario com senha vazia ou com mais de 4 caracteres.
- Ao preencher e-mail cadastrado e senha correta, o sistema deve exibir o diario e carregar as entradas cadastradas.
- Se o e-mail ou senha nao corresponder a um cadastro existente, o sistema deve exibir erro de login.

## Historia 6: Criar cadastro do usuario

- Como usuario, quero fazer meu cadastro no diario usando um e-mail valido disponivel para que eu possa acessar a aplicacao com meus proprios dados.

### Criterios de aceitacao

- Deve ser possivel criar um cadastro informando `email` e `senha`.
- O campo `email` deve ser obrigatorio e deve ter formato de e-mail valido.
- O campo `senha` deve ser obrigatorio e deve ter no maximo 4 caracteres.
- Nao deve ser possivel criar cadastro com e-mail ja cadastrado.
- O sistema deve gerar automaticamente um `id` unico para cada novo usuario.
- O cadastro criado deve ser armazenado em um arquivo local `usuarios.json`.
- Se o arquivo `usuarios.json` ainda nao existir, o sistema deve cria-lo automaticamente ao salvar o primeiro usuario.
- Deve ser possivel alterar o e-mail e a senha de um cadastro existente.
- Nao deve ser possivel alterar um cadastro para usar um e-mail ja usado por outro usuario.
- Deve ser possivel excluir um cadastro existente quando o usuario desejar.
- Ao excluir um cadastro, ele deve ser removido do arquivo local `usuarios.json`.
- Se o cadastro informado para alteracao ou exclusao nao existir, o sistema deve retornar erro de nao encontrado.
