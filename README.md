# Portfólio de contingência no domínio próprio

Desde 27/12/2026 a publicação normal usa a pasta `/docs` da branch `site`.
Ela contém apenas os arquivos públicos do portfólio trilíngue. A raiz de
`main` continua como alternativa simples para uma falha de build.

O fluxo [Disponibilidade das páginas públicas](../../actions/workflows/disponibilidade.yml)
verifica 15 endereços a cada seis horas, em um executor padrão do GitHub.
Usa HTTPS e valida o conteúdo de cada página e o formato do PDF. Registra tempos
de resposta no resumo de cada execução e falha após três tentativas sem sucesso.
O monitor usa o Chrome para abrir a raiz e a página de login do FocAI em
sessões novas. Aguarda a navegação do React, confere o título visível e a
disponibilidade do botão Google e rejeita o formulário de senha. Não aciona
o botão. Isso não comprova que o login real funciona ou que os dados estão
acessíveis. O teste do portfólio completo é executado no projeto de origem.

No HabitaAI, o monitor usa toque emulado em 390 × 844 px e valores sintéticos.
Confere a liberação imediata do botão após três entradas inválidas (localização
vazia, zero e seis banheiros). Em seguida, corrige o formulário e confere a
previsão local de R$ 539.940,00 para 100 m², dois quartos e dois banheiros em
1st Phase JP Nagar. Uma revisão intencional do modelo requer revisar esse valor
de referência. O teste bloqueia requisições de escrita.

Para rodar localmente, use Node 24 e Google Chrome. Se necessário, indique o
executável em `CHROME_PATH`. Primeiro, instale as dependências com `npm ci --ignore-scripts`.

- `node --test scripts/focai-login.test.mjs scripts/habitaai.test.mjs` usa cenários locais sem acessar o site.
- `node scripts/disponibilidade.mjs` verifica os sites públicos, a tela de login e a calculadora.
- `node scripts/medir-publicacao.mjs` mede a página inicial e o toque em Projetos
  no Chrome com rede e CPU limitadas. O JSON vai para a saída padrão. As capturas
  dos cartões nos três idiomas ficam em `test-artifacts/`, fora do Git.
  Para testar uma prévia, acrescente a origem local, por exemplo `http://127.0.0.1:4173/`.

[Estudos de caso, idiomas e contato em 02/01/2027](./verificacoes/2027-01-02-retorno.md)

[Trajetória, tecnologias e certificados em 02/01/2027](./verificacoes/2027-01-02-trajetoria.md)

[Menu, recomendações e gráficos de evasão em 30/12/2026](./verificacoes/2026-12-30-leitura.md)

[Leitura dos cartões e vídeos sob demanda em 29/12/2026](./verificacoes/2026-12-29-cartoes.md)

[Primeiro toque em Projetos e desempenho no celular em 28/12/2026](./verificacoes/2026-12-28-abas.md)

[Verificação após a volta do FocAI](./verificacoes/2026-12-27-focai.md) · [Primeira publicação de 27/12/2026](./verificacoes/2026-12-27.md).

## Página alternativa em main

Cópia isolada da página pública de `allefyrafael.github.io`, destinada ao domínio
`allefyrafael.codes` enquanto o portfólio dinâmico não tiver uma hospedagem
independente da assinatura Azure desativada. Os quatro projetos continuam nos
endereços Pages originais, de modo que o site pessoal do GitHub e seus espelhos
permaneçam utilizáveis durante a troca do DNS.

A página não inclui login, métricas ou formulário. O cartão do FocAI abre o
subdomínio original. O currículo é uma cópia pública de 17/12/2026 e não é
sincronizado automaticamente com o CMS.

Quando houver uma migração do FocAI, valide primeiro login, sessão e leitura
dos dados, atualize `site/docs` e verifique os três estudos de caso no site público.
O monitor não entra em nenhuma conta nem consulta informações financeiras.

## Verificação

Execute `npm ci` e `npm run test:browser` com o navegador configurado pelo
script. Use `npm run test:browser -- --offline` para omitir os acessos externos.
Confira HTML, CSS, JS, retrato, currículo, PT/EN/ES e os cinco links
em desktop e celular. Depois de configurar o domínio no Pages, verifique HTTPS
e a resolução autoritativa antes de considerar o DNS concluído.

## Reversão

Em uma regressão da versão completa, selecione `main` e `/ (root)` no GitHub
Pages, mantenha o domínio e HTTPS, e confirme a publicação da página simples.
O site original em `allefyrafael.github.io` continua como endereço separado.
Mudar o DNS para a hospedagem anterior só é útil depois de restaurar o serviço
e validar os respectivos certificados.
