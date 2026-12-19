# wisertech-demos

Demonstrações interativas da WiserTech, uma por nicho, servidas em subdomínios de `wisertech.com.br`.
Site estático (HTML + CSS + JS, sem build), publicado na Vercel num único projeto.

| Subdomínio | Pasta | Empresa fictícia | Destaque |
|---|---|---|---|
| demos.wisertech.com.br | `demos/` | — | Vitrine com todas as demos |
| contabilidade.wisertech.com.br | `contabilidade/` | Vértice Contabilidade | Simulador Simples × Presumido |
| advocacia.wisertech.com.br | `advocacia/` | Moraes & Teixeira | Triagem de casos |
| clinica.wisertech.com.br | `clinica/` | Lumière Estética & Saúde | Agenda + avaliação online |
| odonto.wisertech.com.br | `odonto/` | OdontoVita | Orçamento de tratamento + urgência |
| servicos.wisertech.com.br | `servicos/` | Reparo Já Serviços | Orçamento instantâneo + visitas |
| comercio.wisertech.com.br | `comercio/` | Atelier Aurora, Casa Lume, Lírio Joalheria, Empório Santa Rita | Vitrine digital premium (sem carrinho), 4 segmentos via `?segmento=moda\|casa\|joias\|gourmet` |

## Como funciona

- `vercel.json` olha o subdomínio acessado e serve a pasta certa (`contabilidade.wisertech.com.br/` → `/contabilidade/`).
  Qualquer outro endereço (inclusive `*.vercel.app`) abre a vitrine, e as demos também respondem por caminho (`/odonto/`).
- `_shared/demo.js` e `_shared/demo.css` são o motor comum: monta o site do negócio, a ferramenta do nicho,
  agendamento ou catálogo, o assistente de atendimento e o **Painel do dono** (feed, KPIs, cálculo de retorno e o que está incluído).
- Cada pasta de nicho tem só `index.html` (casca) e `config.js` (marca, textos, serviços, regras da ferramenta, respostas do chat, dados do painel).
- `_shared/proposta.js` é o **Consultor WiserTech**: um chat que conversa com o *dono* do negócio (botão
  "Montar proposta" na barra do topo), entende perfil, dores, volume e tíquete, e monta uma proposta guiada
  com diagnóstico, módulos recomendados em duas fases, retorno estimado e próximos passos. Dá para enviar
  à WiserTech pelo WhatsApp, copiar o resumo ou salvar em PDF. O roteiro de cada nicho fica em `<nicho>/proposta.js`
  (perguntas, dores → módulos, e os números usados na conta de retorno).
- A demo de comércio usa `_shared/vitrine.js`: coleções, ficha do produto com galeria e vídeo, novidades em vídeo
  (formato stories), "Minha seleção" e "Tenho interesse" enviados ao WhatsApp. Os vídeos curtos ficam em
  `comercio/media/`; fotos e vídeos são do Pexels (licença livre para uso comercial).
- Tudo roda no navegador; o que o visitante testa fica no `localStorage` dele. O botão **Reiniciar** limpa.
- Todas as páginas saem com `noindex` para as empresas fictícias não aparecerem no Google.

## Personalizar na hora da apresentação

Acrescente parâmetros na URL para mostrar a demo com o nome e a cor do cliente:

```
https://clinica.wisertech.com.br/?nome=Clínica%20Bella&cor=7c3aed&cidade=Contagem%20–%20MG
```

Para mandar ao prospect já com o consultor aberto, acrescente `&proposta=1`:

```
https://clinica.wisertech.com.br/?nome=Clínica%20Bella&proposta=1
```

## Criar uma demo nova

1. Copie uma pasta de nicho (ex.: `servicos/`) com outro nome e ajuste o `config.js` e o `proposta.js`.
2. Em `vercel.json`, adicione uma regra de host e inclua o nome da pasta na exclusão da última regra.
3. Adicione o card em `demos/index.html`.
4. Na Vercel, adicione o domínio `novo.wisertech.com.br` ao projeto e, no Registro.br, um `CNAME novo → cname.vercel-dns.com`.

## Testar localmente

Sirva a pasta com qualquer servidor estático (ex.: `npx serve .`) e abra `/contabilidade/`, `/odonto/` etc.

## Propostas registradas

Quando alguém termina o Consultor WiserTech, a proposta vai para o banco Supabase `wisertech-demos`:

- **Anônima** (sempre): nicho, respostas, dores, módulos, pacote e retorno estimado, sem nome, empresa ou contato.
- **Contato** (só se a pessoa quiser): nome, empresa e WhatsApp, com a autorização marcada.

A chave publicável no `_shared/proposta.js` só permite **inserir**; ler, alterar e apagar exige login de admin
(RLS na tabela `propostas`, admins na tabela `admins`). Há limite de 6 envios por sessão e 120 a cada 10 minutos.

**Painel:** https://demos.wisertech.com.br/propostas/ — contatos com status e anotações, todas as propostas
montadas, filtros, botão de WhatsApp e exportação para planilha.

Em `localhost` nada é gravado (acrescente `?gravar=1` para testar a gravação).
