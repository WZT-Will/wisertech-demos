/* Roteiro do Consultor WiserTech para comércios (vitrine digital, sem loja virtual) */
window.PROPOSTA = {
    publico: 'comércios', seu: 'sua loja', umNegocio: 'uma loja ou comércio',
    askEmpresa: 'Qual o nome da sua loja?', placeholderEmpresa: 'Nome da loja',
    unidadeVolume: 'pessoas interessadas', unidadeGanho: 'vendas', labelTicket: 'tíquete médio',
    defaults: { volume: 150, ticket: 250, lost: 0.35, conversion: 0.25, minutes: 8 },
    steps: [
        {
            id: 'tipo', type: 'single', perfil: 'Segmento', ask: 'O que a loja vende?',
            options: [
                { v: 'moda', l: 'Moda, calçados e acessórios' }, { v: 'casa', l: 'Móveis, decoração e casa' }, { v: 'joias', l: 'Joias, relógios e ótica' },
                { v: 'gourmet', l: 'Empório, vinhos e alimentos' }, { v: 'beleza', l: 'Cosméticos e perfumaria' }, { v: 'outro', l: 'Outro' }
            ],
            reply: function (v) { return 'Ótimo. Para esse ramo, o que mais vende é mostrar o produto de perto: textura, detalhe, tamanho e o produto em uso. É isso que uma vitrine bem feita resolve.'; }
        },
        {
            id: 'canais', type: 'multi', perfil: 'Onde mostra os produtos hoje', ask: 'Onde você mostra seus produtos hoje?',
            options: [
                { v: 'fisica', l: 'Só na loja física', pain: 'Os produtos só são vistos por quem passa na porta da loja.', mods: ['vitrine'] },
                { v: 'insta', l: 'Instagram', pain: 'O Instagram mistura tudo no feed: o cliente não acha a peça que viu semana passada.', mods: ['vitrine', 'link'] },
                { v: 'whats', l: 'Catálogo do WhatsApp', pain: 'O catálogo do WhatsApp é limitado: poucas fotos, sem vídeo e sem detalhes.', mods: ['vitrine'] },
                { v: 'site', l: 'Site antigo ou desatualizado', pain: 'Site desatualizado passa a impressão de loja parada.', mods: ['vitrine', 'gestao'] }
            ]
        },
        {
            id: 'dores', type: 'multi', ask: 'O que mais toma tempo no atendimento?',
            options: [
                { v: 'fotos', l: 'Cliente pede foto, medida e preço de tudo, um por um', pain: 'A equipe manda foto, medida e preço item por item para cada cliente.', mods: ['vitrine', 'interesse'] },
                { v: 'video', l: 'Foto não mostra bem o produto', pain: 'Foto parada não mostra textura, caimento e brilho: o cliente fica em dúvida.', mods: ['videos'] },
                { v: 'some', l: 'Cliente pergunta e some', pain: 'Interessados somem sem deixar contato, e ninguém volta a falar com eles.', mods: ['interesse', 'crm'] },
                { v: 'visita', l: 'Cliente chega e a peça não está separada', pain: 'Visitas sem agendamento: o cliente chega e a peça não está separada.', mods: ['agenda'] },
                { v: 'novidades', l: 'Divulgar novidades dá muito trabalho', pain: 'Divulgar novidades exige montar post e mandar mensagem um a um.', mods: ['videos', 'campanhas'] },
                { v: 'retorno', l: 'Cliente compra uma vez e não volta', pain: 'Nenhuma ação para trazer de volta quem já comprou.', mods: ['campanhas'] }
            ]
        },
        {
            id: 'preco', type: 'single', perfil: 'Preços na vitrine', ask: 'Você prefere mostrar preço na vitrine?',
            options: [
                { v: 'sim', l: 'Sim, preço visível' }, { v: 'apartir', l: 'Só "a partir de"' },
                { v: 'consulta', l: 'Não, sob consulta' }, { v: 'misto', l: 'Depende do produto' }
            ],
            reply: function (v) { return v === 'consulta' ? 'Perfeito, é comum em joias e móveis. O "Tenho interesse" vira a porta de entrada: o cliente deixa o contato para saber o valor.' : 'Combinado. Você decide produto a produto, e pode mudar quando quiser.'; }
        },
        {
            id: 'volume', type: 'single', role: 'volume', perfil: 'Interessados por mês', ask: 'Quantas pessoas perguntam sobre seus produtos por mês (Instagram, WhatsApp, loja)?',
            options: [{ v: 'a', l: 'Até 50', n: 40 }, { v: 'b', l: 'De 50 a 200', n: 120 }, { v: 'c', l: 'De 200 a 500', n: 350 }, { v: 'd', l: 'Mais de 500', n: 600 }]
        },
        {
            id: 'perda', type: 'single', role: 'lost', perfil: 'Perguntam e não compram', ask: 'Desses, quantos perguntam e não compram?',
            options: [
                { v: 'a', l: 'Poucos', n: 0.15 },
                { v: 'b', l: 'Uns 30%', n: 0.3 },
                { v: 'c', l: 'Metade ou mais', n: 0.5, pain: 'Metade dos interessados não compra, e não fica registrado quem eram.' },
                { v: 'd', l: 'Não sei', n: 0.35, mods: ['crm'] }
            ]
        },
        {
            id: 'ticket', type: 'single', role: 'ticket', perfil: 'Tíquete médio', ask: 'Qual o valor médio de uma venda?',
            options: [{ v: 'a', l: 'Até R$ 100', n: 70 }, { v: 'b', l: 'De R$ 100 a R$ 500', n: 250 }, { v: 'c', l: 'De R$ 500 a R$ 2.000', n: 1000 }, { v: 'd', l: 'Acima de R$ 2.000', n: 3500 }]
        }
    ],
    base: ['vitrine', 'interesse'],
    fallback: ['videos', 'link', 'agenda', 'crm'],
    modules: {
        vitrine: { fase: 1, name: 'Vitrine digital com fichas completas', desc: 'Coleções, fotos grandes e a ficha de cada produto (medidas, material, variações e disponibilidade), com a sua marca.', demo: '#catalogo' },
        interesse: { fase: 1, name: '"Tenho interesse" e "Minha seleção"', desc: 'O cliente salva as peças favoritas e envia para a loja; chega no seu WhatsApp com nome, contato e o que ele quer.', demo: '#catalogo' },
        videos: { fase: 1, name: 'Novidades em vídeo', desc: 'Vídeos curtos de cada lançamento, no formato que o cliente já conhece das redes, ligados à ficha do produto.', demo: '#novidades' },
        link: { fase: 1, name: 'Link direto de cada produto', desc: 'Um link por peça para mandar na conversa, colocar na bio e nos stories.' },
        agenda: { fase: 2, name: 'Visita com hora marcada', desc: 'O cliente agenda e a equipe já separa as peças que ele salvou.', demo: '#agendar' },
        gestao: { fase: 2, name: 'Painel para cadastrar produtos', desc: 'Você mesmo adiciona fotos, vídeo, preço e estoque pelo celular, em minutos.' },
        campanhas: { fase: 2, name: 'Avisos de novidades no WhatsApp', desc: 'Lançamentos enviados para quem já demonstrou interesse naquela coleção.' },
        assistente: { fase: 2, name: 'Assistente 24h', desc: 'Responde horário, endereço, entrega e formas de pagamento, e leva o cliente para a peça certa.', demo: 'chat' },
        crm: { fase: 2, name: 'Painel de interesses', desc: 'Quem pediu o quê, produtos mais procurados e vendas potenciais em atendimento.', demo: 'panel' }
    }
};
