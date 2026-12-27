# Portfólio de contingência no domínio próprio

Desde 27/12/2026 a publicação normal usa a pasta `/docs` da branch `site`.
Ela contém apenas os arquivos públicos do portfólio trilíngue. A raiz de
`main` continua como alternativa simples para uma falha de build.

O fluxo [Disponibilidade das páginas públicas](../../actions/workflows/disponibilidade.yml)
verifica 11 endereços a cada seis horas, em um executor padrão do GitHub.
Usa HTTPS e valida o conteúdo de cada página e o formato do PDF. Registra tempos
de resposta no resumo de cada execução e falha após três tentativas sem sucesso.
O resultado cobre os arquivos baixados. Para testar interações, use o teste de
navegador do projeto de origem. Para rodar a verificação HTTP localmente, use
`node scripts/disponibilidade.mjs` com Node 22 ou mais recente.

[Resultado da verificação em produção em 27/12/2026](./verificacoes/2026-12-27.md).

## Página alternativa em main

Cópia isolada da página pública de `allefyrafael.github.io`, destinada ao domínio
`allefyrafael.codes` enquanto o portfólio dinâmico não tiver uma hospedagem
independente da assinatura Azure desativada. Os quatro projetos continuam nos
endereços Pages originais, de modo que o site pessoal do GitHub e seus espelhos
permaneçam utilizáveis durante a troca do DNS.

A página não inclui login, métricas ou formulário. O FocAI segue marcado como
indisponível até passar os testes no novo host. O currículo é uma cópia pública
de 17/12/2026; não é sincronizado automaticamente com o CMS.

## Verificação

Execute `npm ci` e `npm run test:browser` com o navegador configurado pelo
script. Confira HTML, CSS, JS, retrato, currículo, PT/EN/ES e os quatro links
em desktop e celular. Depois de configurar o domínio no Pages, verifique HTTPS
e a resolução autoritativa antes de considerar o DNS concluído.

## Reversão

Em uma regressão da versão completa, selecione `main` e `/ (root)` no GitHub
Pages, mantenha o domínio e HTTPS, e confirme a publicação da página simples.
O site original em `allefyrafael.github.io` continua como endereço separado.
Mudar o DNS para a hospedagem anterior só é útil depois de restaurar o serviço
e validar os respectivos certificados.
