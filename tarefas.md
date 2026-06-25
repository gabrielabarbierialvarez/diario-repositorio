# Tarefas - Diario de Aprendizado

- [ ] 1. Criar a estrutura inicial do backend FastAPI em `main.py`.
  - Atende: Historia 1, Historia 2, Historia 3 e Historia 4.
  - Verificacao isolada: iniciar a API com `uvicorn main:app --reload` sem erro de importacao.

- [ ] 2. Implementar leitura segura do arquivo `entradas.json`.
  - Atende: Historia 2.
  - Verificacao isolada: quando `entradas.json` nao existir, a leitura deve retornar uma lista vazia.

- [ ] 3. Implementar escrita no arquivo `entradas.json`.
  - Atende: Historia 1, Historia 3 e Historia 4.
  - Verificacao isolada: salvar uma lista de entradas deve criar ou atualizar o arquivo com JSON valido.

- [ ] 4. Implementar `GET /entradas` para listar entradas.
  - Atende: Historia 2.
  - Verificacao isolada: a rota deve retornar `200 OK` com todas as entradas ou `[]` quando nao houver dados.

- [ ] 5. Implementar `POST /entradas` para criar uma entrada.
  - Atende: Historia 1.
  - Verificacao isolada: a rota deve retornar `201 Created`, gerar `id` automaticamente e persistir a nova entrada.

- [ ] 6. Validar campos obrigatorios na criacao.
  - Atende: Historia 1.
  - Verificacao isolada: criar entrada sem `data`, `tema`, `resumo` ou `dificuldades` deve retornar `422 Unprocessable Entity`.

- [ ] 7. Implementar `GET /entradas/{id}` para buscar uma entrada por id.
  - Atende: Historia 2.
  - Verificacao isolada: a rota deve retornar `200 OK` para id existente e `404 Not Found` para id inexistente.

- [ ] 8. Implementar `PUT /entradas/{id}` para editar uma entrada.
  - Atende: Historia 3.
  - Verificacao isolada: a rota deve retornar `200 OK`, preservar o `id` e salvar os campos atualizados.

- [ ] 9. Validar campos obrigatorios na edicao.
  - Atende: Historia 3.
  - Verificacao isolada: editar entrada com `data`, `tema`, `resumo` ou `dificuldades` ausente ou vazio deve retornar `422 Unprocessable Entity`.

- [ ] 10. Implementar `DELETE /entradas/{id}` para apagar uma entrada.
  - Atende: Historia 4.
  - Verificacao isolada: a rota deve retornar `204 No Content`, remover a entrada correta e manter as demais.

- [ ] 11. Tratar erro de entrada inexistente nas rotas por id.
  - Atende: Historia 3 e Historia 4.
  - Verificacao isolada: editar ou apagar um `id` inexistente deve retornar `404 Not Found`.

- [ ] 12. Criar a estrutura inicial do frontend com `index.html`, `style.css` e `script.js`.
  - Atende: Historia 1, Historia 2, Historia 3 e Historia 4.
  - Verificacao isolada: abrir a pagina deve carregar sem erros no console do navegador.

- [ ] 13. Implementar formulario de criacao de entrada no frontend.
  - Atende: Historia 1.
  - Verificacao isolada: preencher o formulario deve enviar `POST /entradas` e atualizar a listagem apos sucesso.

- [ ] 14. Implementar listagem de entradas no frontend.
  - Atende: Historia 2.
  - Verificacao isolada: carregar a pagina deve chamar `GET /entradas` e renderizar `data`, `tema`, `resumo` e `dificuldades`.

- [ ] 15. Implementar edicao de entrada no frontend.
  - Atende: Historia 3.
  - Verificacao isolada: selecionar uma entrada para editar deve preencher o formulario e enviar `PUT /entradas/{id}` ao salvar.

- [ ] 16. Implementar exclusao de entrada no frontend.
  - Atende: Historia 4.
  - Verificacao isolada: clicar em apagar deve enviar `DELETE /entradas/{id}` e remover a entrada da tela apos sucesso.

- [ ] 17. Criar a estrutura de armazenamento de usuarios em `usuarios.json`.
  - Atende: Historia 6.
  - Verificacao isolada: quando `usuarios.json` nao existir, a leitura deve retornar uma lista vazia.

- [ ] 18. Implementar `POST /usuarios` para criar cadastro.
  - Atende: Historia 6.
  - Verificacao isolada: a rota deve retornar `201 Created`, gerar `id` automaticamente e persistir o novo usuario.

- [ ] 19. Validar dados do cadastro de usuario.
  - Atende: Historia 6.
  - Verificacao isolada: criar cadastro com e-mail invalido, senha vazia, senha com mais de 4 caracteres ou e-mail ja usado deve retornar erro adequado.

- [ ] 20. Implementar `PUT /usuarios/{id}` para editar cadastro.
  - Atende: Historia 6.
  - Verificacao isolada: a rota deve retornar `200 OK`, preservar o `id` e salvar `email` e `senha` atualizados.

- [ ] 21. Implementar `DELETE /usuarios/{id}` para excluir cadastro.
  - Atende: Historia 6.
  - Verificacao isolada: a rota deve retornar sucesso, remover o usuario correto e manter os demais.

- [ ] 22. Criar tela de cadastro no frontend.
  - Atende: Historia 6.
  - Verificacao isolada: preencher e-mail e senha deve enviar `POST /usuarios` e permitir que o usuario volte para a tela de login.

- [ ] 23. Implementar login usando os usuarios cadastrados.
  - Atende: Historia 5 e Historia 6.
  - Verificacao isolada: preencher e-mail e senha cadastrados deve enviar `POST /login` e exibir o diario; dados invalidos devem mostrar erro.

- [ ] 24. Implementar edicao e exclusao do cadastro no frontend.
  - Atende: Historia 6.
  - Verificacao isolada: atualizar cadastro deve enviar `PUT /usuarios/{id}` e excluir cadastro deve enviar `DELETE /usuarios/{id}`.
