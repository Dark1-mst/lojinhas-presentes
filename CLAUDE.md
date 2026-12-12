# Contexto do projeto

## Objetivo

Este projeto e uma pagina unica, em portugues brasileiro, para a **Lojinha dos Presentes**. Continue a implementacao existente; nao reconstrua o site do zero nem substitua o material local por imagens aleatorias.

O briefing do usuario:

- Apresentar brinquedos, bolsas, mochilas, itens para casa, decoracao, talheres, utensilios e outras variedades.
- Usar o logo original e a identidade visual da loja: vermelho predominante, preto em detalhes e pouco amarelo.
- Manter um visual simples, elegante, bonito e acolhedor, com clima de Natal.
- Tornar os itens realmente interativos: fotos ampliadas, detalhes em modal, navegacao entre itens e uma sensacao sutil de profundidade/3D.
- Usar fotos de publicacoes da loja e somente os Reels mais recentes encontrados. Os Reels devem tocar no proprio site, em um modal, se a incorporacao permitir.
- Organizar e guardar as imagens em `assets/images/`.
- O usuario pediu uma renovacao visual mais viva e caprichada, com glassmorphism sutil inspirado em interfaces Apple, uma pequena arvore de Natal decorativa e melhor acabamento geral.
- O usuario quer todas as publicacoes de imagem dos produtos que forem publicamente acessiveis, organizadas por categorias, e quer assistir aos tres Reels mais recentes dentro do proprio site, sem precisar abrir o Instagram.

Perfil fornecido: https://www.instagram.com/lojinhadospresentes/

## Tecnologias e arquivos

- Site estatico, sem dependencias ou etapa de build.
- `index.html`: estrutura, textos, cartoes de produto, links e dialogs.
- `stiles.css`: estilos da pagina (o nome existente esta escrito assim; mantenha-o para nao quebrar o link no HTML).
- `scripts.js`: filtros, modal de produto/video, zoom, navegacao e interacoes.
- `assets/images/`: imagens locais, logo original e poster SVG de brinquedos.
- Nao ha `package.json` nem testes automatizados configurados.

Validacao basica: `node --check scripts.js`. Para verificar interacoes, abra `index.html` no navegador ou use um servidor estatico local.

## Estado atual

- O catalogo tem oito itens curados a partir das publicacoes publicas que foram identificadas; o perfil tem muito mais publicacoes, portanto nao afirmar que o catalogo representa todas as 517 publicacoes.
- Existem filtros por categoria e por Reels.
- Cartoes abrem um dialog com descricao, link para a publicacao original e navegacao anterior/proxima. Fotos permitem ampliacao; os cartoes tem inclinacao 3D sutil ao mover o ponteiro.
- Os tres Reels selecionados sao de bolsas, volta as aulas e decoracao. A publicacao de brinquedos e antiga: nao a adicionar como Reel em reproducao, pois o pedido e usar apenas os videos mais recentes.
- O dialog fechado precisa continuar com `visibility: hidden` e `pointer-events: none`; sem isso, a caixa invisivel pode bloquear os cliques nos produtos.
- As miniaturas sociais devem permanecer clicaveis. O conteudo textual `.social__inner` nao deve interceptar os cliques das imagens; o link do perfil dentro dele precisa continuar clicavel.
- Foi incluida uma nota no modal de video informando que o Instagram pode bloquear o player e indicando o link para a publicacao original.
- O estado atual recebeu uma primeira correcao visual para o modal e para as miniaturas sociais; esta correcao nao substitui a renovacao estetica mais ampla pedida pelo usuario.

## Limitacao importante de video

Na validacao atual, o iframe oficial do Instagram falhou com `X-Frame-Options: deny` / `ERR_BLOCKED_BY_RESPONSE`. O link de incorporacao nao pode ser considerado funcional ate ser verificado num navegador e numa origem web real. Investigue uma opcao oficial e permitida, sem contornar as protecoes do Instagram. Se nao houver reproducao incorporada confiavel, preserve a mensagem de fallback e o link direto; nao apresente um player vazio como se estivesse funcionando.

As URLs CDN de imagens do Instagram podem expirar. Prefira os arquivos locais ja salvos em `assets/images/`; nao volte a depender das URLs assinadas temporarias.

## Novas prioridades e direcao de trabalho

O usuario quer que o Claude Code continue o projeto e conclua estas tarefas, em vez de apenas sugerir mudancas:

1. Fazer uma renovacao visual consistente da pagina inteira. O visual atual foi descrito pelo usuario como sem vida e feio.
2. Introduzir glassmorphism discreto e bem acabado, inspirado em superficies de vidro fosco: transparencias, blur de fundo, bordas sutis, reflexos e profundidade. Aplicar com moderacao em areas adequadas, mantendo legibilidade, contraste e carregamento responsivo; evitar transformar tudo em cartoes translucidos.
3. Preservar a marca da loja: vermelho predominante, preto em detalhes, neutros quentes e pouco amarelo. Usar o logo original e nao substituir as fotos locais por imagens aleatorias.
4. Incluir uma pequena arvore de Natal decorativa em uma secao apropriada. Deve combinar com a identidade da loja, ser leve, nao competir com produtos e adaptar-se ao celular.
5. Ampliar e organizar o catalogo com todas as publicacoes de imagem de produtos que possam ser identificadas e obtidas de forma publica e permitida. Separar claramente por categorias, incluindo bolsas, mochilas, brinquedos, casa, decoracao, talheres, utensilios e outras variedades. Baixar e manter as imagens locais quando permitido.
6. Manter apenas os tres Reels mais recentes no conjunto de videos e tornar a reproducao dentro do site a prioridade. Verificar no navegador se os videos podem ser incorporados oficialmente. Se houver autorizacao e arquivos de video acessiveis de forma permitida, avaliar armazenamento local e um player HTML5, respeitando politicas de autoplay dos navegadores. Nao contornar `X-Frame-Options`, login, controles de acesso ou protecoes do Instagram. Se a reproducao incorporada/local nao for viavel, explicar a limitacao no site e manter um link direto funcional, sem fingir que o video esta tocando.
7. Melhorar interacoes, hierarquia visual, estados de foco, animacoes discretas e navegacao sem perder acessibilidade, suporte a teclado e `prefers-reduced-motion`.

### Limites para o catalogo

O perfil tem cerca de 517 publicacoes, mas ate agora so foi possivel identificar um conjunto pequeno de oito itens. Nao afirmar que as oito publicacoes atuais representam o perfil completo. Investigar fontes publicas e permitidas; nao usar endpoints privados, nao contornar login e nao depender de URLs assinadas temporarias. Se nao for possivel obter todas as imagens publicamente, informar a cobertura real e pedir ao usuario um arquivo/exportacao das fotos restantes, em vez de inventar itens ou imagens.

### Validacao ja realizada

- `node --check scripts.js` passou apos as alteracoes recentes.
- No navegador a 390 px, o documento ficou sem rolagem horizontal (largura do documento: 375 px); a 1366 px, ficou com 1351 px.
- As oito imagens locais do catalogo carregaram no navegador.
- Foram exercitados abertura da foto, ampliacao, navegacao ao proximo item, abertura de tile social e filtro dos Reels (tres itens).
- O modal fechado esta oculto e nao intercepta cliques.
- O embed de Instagram foi recusado no navegador de teste com `X-Frame-Options: deny`; a nota de fallback e o link original estao no modal.

## Prompt inicial para continuar no Claude Code

Leia este arquivo e inspecione o projeto antes de editar. Implemente as prioridades acima diretamente nos arquivos existentes, preservando o site estatico e a identidade original. Comece pela renovacao visual e pela organizacao do catalogo; depois trate a reproducao dos tres Reels com validacao real. Use somente conteudo da loja que esteja publicamente acessivel e permitido. Nao invente imagens, itens, precos, estoque ou cobertura completa das publicacoes. Teste os fluxos principais, o modal fechado, as miniaturas sociais e o layout em desktop/celular; rode `node --check scripts.js` e reporte claramente qualquer limitacao que nao possa ser resolvida.

## Proximas verificacoes

1. Abrir a pagina em desktop e celular; confirmar que nao ha rolagem horizontal.
2. Testar abertura e fechamento de fotos, zoom, anterior/proximo, filtros e tiles sociais.
3. Confirmar que as oito imagens locais carregam e que o modal fechado nao intercepta cliques.
4. Verificar os tres Reels no ambiente web de destino e manter fallback claro se o Instagram impedir a incorporacao.
5. Se reorganizar o catalogo, manter `data-product-index` dos tiles sociais alinhado aos cartoes correspondentes.
6. Manter a interface e os textos em portugues brasileiro, validar a disponibilidade dos itens com a loja e nao inventar precos ou estoque.
