/* Roteiro do Consultor WiserTech para comércios */
window.PROPOSTA = {
    publico: 'comércios', seu: 'sua loja', umNegocio: 'uma loja ou comércio',
    askEmpresa: 'Qual o nome da sua loja?', placeholderEmpresa: 'Nome da loja',
    unidadeVolume: 'contatos de compra', unidadeGanho: 'pedidos', labelTicket: 'tíquete médio',
    defaults: { volume: 120, ticket: 90, lost: 0.3, conversion: 0.5, minutes: 6 },
    steps: [
        {
            id: 'tipo', type: 'single', perfil: 'Segmento', ask: 'O que a loja vende?',
            options: [
                { v: 'alim', l: 'Alimentos, mercearia ou empório' }, { v: 'moda', l: 'Moda e acessórios' }, { v: 'casa', l: 'Casa e construção' },
                { v: 'pet', l: 'Pet shop' }, { v: 'beleza', l: 'Cosméticos e farmácia' }, { v: 'outro', l: 'Outro' }
            ]
        },
        {
            id: 'canais', type: 'multi', perfil: 'Onde vende hoje', ask: 'Onde a loja vende hoje?',
            options: [
                { v: 'fisica', l: 'Loja física' }, { v: 'whats', l: 'WhatsApp' }, { v: 'insta', l: 'Instagram' },
                { v: 'market', l: 'iFood ou marketplace', pain: 'Comissão de marketplace consumindo a margem das vendas.', mods: ['catalogo'] },
                { v: 'site', l: 'Loja virtual própria' }
            ],
            reply: function (v) { return v.indexOf('whats') >= 0 || v.indexOf('insta') >= 0 ? 'Boa! Quem já vende no WhatsApp tem o cliente na mão; falta só tirar o trabalho manual do meio.' : 'Vender pelo WhatsApp costuma ser o jeito mais rápido de somar faturamento à loja física, sem pagar comissão.'; }
        },
        {
            id: 'dores', type: 'multi', ask: 'O que mais dá trabalho nas vendas?',
            options: [
                { v: 'pedidos', l: 'Anotar pedido no WhatsApp é demorado e dá erro', pain: 'Pedidos anotados à mão no WhatsApp, com erro de item e de valor.', mods: ['catalogo', 'assistente'] },
                { v: 'fotos', l: 'Cliente pede foto e preço de tudo, um por um', pain: 'Atendente manda foto e preço item por item para cada cliente.', mods: ['catalogo'] },
                { v: 'recompra', l: 'Cliente compra uma vez e some', pain: 'Cliente compra uma vez e não volta: nenhuma ação de recompra.', mods: ['fidelidade', 'campanhas'] },
                { v: 'estoque', l: 'Vendo o que não tenho em estoque', pain: 'Venda de produto sem estoque e cancelamento constrangedor.', mods: ['estoque'] },
                { v: 'entrega', l: 'Organizar entregas é confuso', pain: 'Entregas organizadas de cabeça, com atraso e cliente perguntando.', mods: ['entregas'] },
                { v: 'promo', l: 'Divulgar promoção dá muito trabalho', pain: 'Promoções divulgadas manualmente, sem saber quem comprou.', mods: ['campanhas'] }
            ]
        },
        {
            id: 'volume', type: 'single', role: 'volume', perfil: 'Contatos de compra por mês', ask: 'Quantos clientes chamam a loja pelo WhatsApp ou Instagram por mês?',
            options: [{ v: 'a', l: 'Até 50', n: 40 }, { v: 'b', l: 'De 50 a 200', n: 120 }, { v: 'c', l: 'De 200 a 500', n: 350 }, { v: 'd', l: 'Mais de 500', n: 600 }]
        },
        {
            id: 'perda', type: 'single', role: 'lost', perfil: 'Perguntam e não compram', ask: 'Quantos perguntam e não finalizam a compra?',
            options: [
                { v: 'a', l: 'Poucos', n: 0.15 },
                { v: 'b', l: 'Uns 30%', n: 0.3 },
                { v: 'c', l: 'Metade ou mais', n: 0.5, pain: 'Metade dos clientes que perguntam não finaliza a compra.' },
                { v: 'd', l: 'Não sei', n: 0.35, mods: ['crm'] }
            ]
        },
        {
            id: 'ticket', type: 'single', role: 'ticket', perfil: 'Tíquete médio', ask: 'Qual o valor médio de uma compra?',
            options: [{ v: 'a', l: 'Até R$ 50', n: 40 }, { v: 'b', l: 'De R$ 50 a R$ 150', n: 90 }, { v: 'c', l: 'De R$ 150 a R$ 400', n: 250 }, { v: 'd', l: 'Acima de R$ 400', n: 600 }]
        }
    ],
    base: ['catalogo', 'assistente'],
    fallback: ['pix', 'campanhas', 'fidelidade', 'crm'],
    modules: {
        catalogo: { fase: 1, name: 'Catálogo com pedido no WhatsApp', desc: 'Fotos, preços e carrinho; o pedido chega pronto e somado, sem comissão de marketplace.', demo: '#catalogo' },
        assistente: { fase: 1, name: 'Assistente 24h', desc: 'Responde horário, entrega e formas de pagamento, e manda o link do catálogo.', demo: 'chat' },
        pix: { fase: 1, name: 'Pagamento por Pix com confirmação', desc: 'QR Code no fim do pedido e baixa automática quando o pagamento cai.' },
        estoque: { fase: 1, name: 'Estoque ligado ao catálogo', desc: 'Produto esgotado sai do catálogo sozinho; reposição avisa quem pediu.' },
        entregas: { fase: 2, name: 'Gestão de entregas e retirada', desc: 'Roteiro do entregador e aviso ao cliente quando o pedido sai.' },
        fidelidade: { fase: 2, name: 'Fidelidade e cashback', desc: 'Pontos por compra e lembrete de recompra no tempo certo de cada produto.' },
        campanhas: { fase: 2, name: 'Campanhas segmentadas no WhatsApp', desc: 'Promoção enviada só para quem comprou aquela categoria, com resultado medido.' },
        crm: { fase: 2, name: 'Painel de vendas', desc: 'Pedidos, faturamento, produtos mais vendidos e clientes que pararam de comprar.', demo: 'panel' }
    }
};
