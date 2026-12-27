# Portfólio de contingência no domínio próprio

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

Se o domínio não servir esta página com TLS válido, restaure o ANAME e o CNAME
anteriores na name.com. O site original em `allefyrafael.github.io` continua
como endereço de contingência separado.
