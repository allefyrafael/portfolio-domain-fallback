# Trajetória e navegação em 02/01/2027

O [portfólio](https://allefyrafael.codes/) recebeu a [publicação 318839f](https://github.com/allefyrafael/portfolio-domain-fallback/commit/318839f95d886a8c1b3d5a0fe6f0a386c2171b45) pelo [GitHub Pages](https://github.com/allefyrafael/portfolio-domain-fallback/actions/runs/53238694024). Conferi os 65 arquivos alterados no domínio, com normalização de finais de linha. Os 23 HTML, 21 textos de rota, 20 scripts e uma folha de estilos conferem com a exportação. O teste de página inexistente recebeu HTTP 404. O CNAME, os arquivos antigos com nome versionado e a publicação simples em `main` foram preservados. Para reverter essa entrega, o commit anterior de `site` é `e9dadef`.

## FocAI e demais aplicações

O [monitor anterior](https://github.com/allefyrafael/portfolio-domain-fallback/actions/runs/53201909331) e o [monitor após a publicação](https://github.com/allefyrafael/portfolio-domain-fallback/actions/runs/53238794221) aprovaram os 15 endereços. Na última execução, os 13 testes do monitor passaram. O Chrome encontrou o botão Google em 892 ms pela [raiz do FocAI](https://focai.allefyrafael.codes/) e em 795 ms por [login](https://focai.allefyrafael.codes/login).

No site publicado, os botões Visualizar, View e Ver abriram a página de login em 3.097, 2.313 e 1.946 ms, respectivamente. Cada medida inclui a abertura da nova aba. O teste terminou antes da autenticação. Não houve leitura de histórico financeiro, alterações em credenciais ou DNS nem ativação de serviços pagos.

As demonstrações passaram em nove combinações de aplicação e largura. No [HabitaAI](https://habitaai.allefyrafael.codes/tools/sip.html) testei localização vazia e seis banheiros. O erro apareceu junto ao campo, o indicador de carregamento sumiu e o botão ficou habilitado em 390 e 1280 px. A previsão válida seguinte manteve o resultado de R$ 539.940,00 para 100 m², dois quartos e dois banheiros em 1st Phase JP Nagar. A lista contém 240 localidades. Também conferi [Moda em Dados](https://moda.allefyrafael.codes/), [Duelo de Gestos](https://jogo.allefyrafael.codes/) e [Evasão](https://evasao.allefyrafael.codes/). A verificação do jogo não inclui uma partida com câmera física.

## O que mudou

- O navegador tentava reescrever o ano impresso pelo servidor em dezembro. O ano de publicação agora acompanha o HTML enviado. A verificação com relógio em 2030 também passou.
- Na trajetória, o Tab chegava a cinco cartões invisíveis. Agora o capítulo ativo recebe o foco e os botões de saída levam às seções adjacentes. A lista com ilustrações e legendas fica disponível quando o texto não cabe, há preferência por movimento reduzido ou o 3D falha.
- Quem vai direto para Projetos deixou de baixar três arquivos da cena, que somavam 150.996 bytes transferidos na medição anterior. O palco só é montado na região visível. Na apresentação em 1440 px, do acionamento de Projetos até a seleção da aba, medi 4.311 ms antes e 1.267 ms depois. O teste também simulou o bloqueio dos arquivos, ausência de WebGL e perda de contexto.
- A troca de abas libera o conteúdo imediatamente e o fundo decorativo não intercepta a navegação. A versão intermediária ainda deslocava a cor de seleção até 10 px além da aba em 390 px. A versão publicada restringe o efeito ao próprio botão.
- Os 18 desenhos de tecnologias, inclusive AWS, ficam visíveis com movimento reduzido. Os cartões pausam fora da tela. Os 35 certificados podem ser ampliados e os cinco links de validação existentes foram mantidos. O catálogo contém dados dos certificados, sem os arquivos originais. Os títulos das premiações podem quebrar em mais linhas.

## Verificações

Os testes de integração passaram na revisão e novamente após a incorporação do código. Localmente, 156 testes passaram e três dependentes de emulador foram ignorados. A verificação de tipos passou, o lint terminou sem erros e com 69 avisos, e os três idiomas mantiveram 590 chaves cada.

A prévia e o domínio passaram pelas mesmas verificações em Chrome 159. As simulações de toque e largura usam o navegador no computador. As matrizes incluem PT, EN e ES, 320, 360, 390, 768, 1024 e 1440 px, com fonte normal e duplicada.

| Verificação | Por publicação |
| --- | --- |
| Páginas, PDF, idiomas, aplicações e controles | 521 verificações em 23 páginas |
| Primeiro acionamento, cartões e mídias | 4, 12 e 5 cenários |
| Menu, apresentação, currículo e recomendações | 42 combinações |
| Trajetória | 42 combinações com e sem redução de movimento e 6 percursos de teclado, roda e toque |
| Carregamento e falhas do 3D | 13 cenários |
| Tecnologias | 36 combinações, 648 cartões |
| Certificados e premiações | 36 combinações e 3 sequências de trocas rápidas |

Na prévia, com várias instâncias de Chrome abertas, a inicialização da cena e um teste de PageUp ultrapassaram o tempo de espera. As duas suítes passaram em sequência. Na primeira execução simultânea no domínio, o teste de tecnologias não detectou todos os desenhos na troca de 768 para 1024 px em espanhol. Em cinco repetições específicas, os 18 desenhos apareceram com a resolução esperada. Na repetição da matriz completa, os 648 cartões passaram. A causa da falha inicial não foi isolada. O teste de páginas registrou duas requisições canceladas pelo navegador na prévia e sete no domínio, sem erro HTTP ou falha nas 521 verificações. Os cancelamentos são contados separadamente.

## Desempenho no domínio

O [ensaio móvel](../scripts/medir-publicacao.mjs) simulou 390 × 844 px, latência de 80 ms, download de 1.400.000 bytes por segundo e CPU duas vezes mais lenta. A referência é a [medição de 30/12](./2026-12-30-leitura.md). São medianas de três sessões por publicação. O maior LCP desta rodada foi 1.792 ms.

| Publicação | LCP na primeira visita | LCP na recarga | CLS na primeira visita | Bytes na primeira visita |
| --- | ---: | ---: | ---: | ---: |
| 30/12 | 724 ms | 284 ms | 0 | 560.285 |
| 02/01 | 872 ms | 352 ms | 0,0009 | 410.796 |

A transferência caiu 26,7%. A mediana de LCP subiu 148 ms a frio e 68 ms na recarga. As três sessões não permitem atribuir essa variação a uma causa específica. Em 360 px, o primeiro cartão com a imagem carregada apareceu 569 ms, 521 ms e 485 ms após tocar em Projetos, na ordem PT, EN e ES. Cada idioma teve uma amostra. Esses tempos de laboratório não medem o INP dos visitantes.

[Resultados da prévia e do domínio](./2027-01-02-trajetoria.json)
