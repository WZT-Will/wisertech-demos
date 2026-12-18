/* Demo: Comércio em geral — loja fictícia "Empório Santa Rita" */
window.DEMO = {
    slug: 'comercio',
    niche: 'Comércio',
    brand: {
        name: 'Empório Santa Rita', initials: 'ES', tagline: 'Mercearia, padaria e delícias de Minas',
        accent: '#15803d', accentDark: '#166534', accentSoft: '#f0fdf4', city: 'Belo Horizonte – MG', address: 'Rua Exemplo, 77 – Centro', hours: 'Seg a sáb, 7h às 21h · Dom, 7h às 13h'
    },
    hero: {
        icon: 'cart', eyebrow: 'Delivery e retirada em {cidade}',
        title: 'Seu catálogo online vendendo pelo WhatsApp, 24 horas por dia.',
        subtitle: 'O cliente escolhe os produtos, monta o carrinho e o pedido chega organizado no seu WhatsApp, com total, forma de pagamento e endereço. Sem app, sem comissão por venda.',
        cta: 'Ver produtos', ctaTarget: '#catalogo', secondaryTarget: 'chat', secondary: 'Falar com a loja'
    },
    stats: [['0%', 'de comissão por pedido'], ['+2.300', 'pedidos por mês'], ['40 min', 'entrega média']],
    heroCard: {
        title: 'Pedidos de hoje', subtitle: 'Chegam prontos no WhatsApp da loja',
        rows: [['cart', 'Pedido #1038 · 6 itens', 'R$ 87,40'], ['truck', 'Pedido #1037 · saiu para entrega', 'R$ 132,90'], ['check', 'Pedido #1036 · retirado', 'R$ 45,00'], ['tag', 'Cupom PAODEQUEIJO usado 14×', 'hoje']]
    },
    servicesNav: 'A loja',
    servicesTitle: 'Por que comprar com a gente',
    servicesSubtitle: 'Produtos selecionados de pequenos produtores mineiros, com a praticidade de pedir pelo celular.',
    services: [
        { icon: 'truck', title: 'Entrega rápida', desc: 'Em até 40 minutos no centro e bairros próximos. Grátis acima de R$ 120.' },
        { icon: 'home', title: 'Retire na loja', desc: 'Peça online e retire em 15 minutos, sem fila.' },
        { icon: 'heart', title: 'Produtos artesanais', desc: 'Queijos, doces e cafés direto de produtores do interior de Minas.' },
        { icon: 'tag', title: 'Ofertas da semana', desc: 'Clientes cadastrados recebem as promoções no WhatsApp toda sexta.' },
        { icon: 'star', title: 'Programa de pontos', desc: 'A cada R$ 1 gasto, 1 ponto. Troque por produtos e descontos.' },
        { icon: 'shield', title: 'Pagamento seguro', desc: 'Pix, cartão na entrega ou dinheiro. Você escolhe.' }
    ],
    catalog: {
        nav: 'Produtos', title: 'Faça seu pedido', subtitle: 'Escolha os produtos e finalize. O pedido chega pronto no WhatsApp da loja.',
        categories: ['Padaria', 'Queijos e frios', 'Mercearia', 'Bebidas'],
        products: [
            { id: 'pq', cat: 'Padaria', emoji: '🧀', name: 'Pão de queijo (kg)', desc: 'Congelado, receita da casa com queijo canastra.', price: 39.9, old: 44.9 },
            { id: 'pf', cat: 'Padaria', emoji: '🥖', name: 'Pão francês (10 un.)', desc: 'Saindo do forno a cada hora.', price: 9.5 },
            { id: 'bc', cat: 'Padaria', emoji: '🍰', name: 'Bolo de fubá', desc: 'Inteiro, com goiabada cascão.', price: 28 },
            { id: 'qc', cat: 'Queijos e frios', emoji: '🧀', name: 'Queijo Canastra (meia peça)', desc: 'Meia-cura, aprox. 500 g, da Serra da Canastra.', price: 49.9 },
            { id: 'qm', cat: 'Queijos e frios', emoji: '🧀', name: 'Queijo Minas frescal', desc: 'Aprox. 500 g, produção do dia.', price: 24.9 },
            { id: 'lg', cat: 'Queijos e frios', emoji: '🥓', name: 'Linguiça artesanal (kg)', desc: 'Defumada, receita tradicional.', price: 42 },
            { id: 'dl', cat: 'Mercearia', emoji: '🍯', name: 'Doce de leite (400 g)', desc: 'Em barra, de produtor de Viçosa.', price: 18.9, old: 22.9 },
            { id: 'cf', cat: 'Mercearia', emoji: '☕', name: 'Café especial (250 g)', desc: 'Torra média, Sul de Minas, 86 pontos.', price: 32 },
            { id: 'gb', cat: 'Mercearia', emoji: '🥫', name: 'Goiabada cascão (600 g)', desc: 'Feita no tacho de cobre.', price: 21.5 },
            { id: 'cc', cat: 'Bebidas', emoji: '🥃', name: 'Cachaça envelhecida', desc: '700 ml, 2 anos em carvalho.', price: 69.9 },
            { id: 'sc', cat: 'Bebidas', emoji: '🧃', name: 'Suco natural (1 L)', desc: 'Laranja ou uva, sem açúcar.', price: 14 },
            { id: 'kb', cat: 'Bebidas', emoji: '🥛', name: 'Kefir (500 ml)', desc: 'Natural, produção artesanal.', price: 16.5 }
        ],
        shipping: [['Entrega (até 40 min)', 7.9], ['Retirar na loja', 0]],
        note: 'Entrega grátis acima de R$ 120. Na demonstração, o pedido não é enviado a uma loja real.'
    },
    chat: {
        agent: 'Assistente Santa Rita', nudge: 'Pão de queijo quentinho saindo agora! 🧀',
        greeting: 'Olá! Sou o assistente do {empresa} 🛒 Posso mostrar os produtos, falar das ofertas ou ajudar com seu pedido. O que você procura?',
        quick: [
            ['Fazer pedido', 'Ótimo! É só escolher os produtos no catálogo e finalizar. O pedido chega pronto para a loja.', 'catalog'],
            ['Ofertas de hoje', 'Hoje: pão de queijo de R$ 44,90 por R$ 39,90/kg e doce de leite por R$ 18,90. Entrega grátis acima de R$ 120!', 'catalog'],
            ['Horário e entrega', 'Abrimos de segunda a sábado, das 7h às 21h, e domingo até 13h. Entregamos em até 40 min no centro e bairros vizinhos (R$ 7,90, grátis acima de R$ 120).', null],
            ['Onde está meu pedido?', 'Vou verificar com a loja! Para isso, preciso de alguns dados.', 'lead']
        ],
        keywords: [
            [['pao de queijo', 'queijo'], 'Temos pão de queijo congelado (R$ 39,90/kg) e queijos Canastra e Minas frescal. Dá uma olhada no catálogo!', 'catalog'],
            [['cafe'], 'Nosso café especial do Sul de Minas custa R$ 32 (250 g), torra média, 86 pontos.', 'catalog'],
            [['entrega', 'frete', 'delivery', 'bairro'], 'Entregamos em até 40 min por R$ 7,90, grátis acima de R$ 120. Para confirmar seu bairro, posso pedir para a loja te chamar.', 'lead'],
            [['horario', 'abre', 'fecha', 'domingo'], 'Seg a sáb, 7h às 21h. Domingo, 7h às 13h.', null],
            [['pix', 'cartao', 'pagamento'], 'Aceitamos Pix, cartão na entrega e dinheiro.', 'catalog'],
            [['cupom', 'promo', 'desconto', 'oferta'], 'Use o cupom PAODEQUEIJO para 10% off no primeiro pedido! Toda sexta mandamos as ofertas no WhatsApp.', 'catalog']
        ],
        handoff: 'A loja vai te chamar no WhatsApp em instantes.'
    },
    testimonialsTitle: 'Clientes do bairro aprovam',
    testimonials: [
        ['Peço o pão de queijo toda sexta pelo celular, em 1 minuto. Chega quentinho!', 'Dona Lúcia', 'Cliente desde 2019'],
        ['Muito mais fácil que ficar mandando áudio pedindo preço. O catálogo já tem tudo.', 'Felipe R.', 'Centro'],
        ['As ofertas de sexta no WhatsApp são certeiras. Sempre acabo comprando algo.', 'Mariana C.', 'Floresta']
    ],
    faq: [
        ['Preciso baixar algum aplicativo?', 'Não. O catálogo abre direto no navegador do celular e o pedido chega no WhatsApp da loja.'],
        ['Qual o valor mínimo do pedido?', 'Não há valor mínimo. A entrega é grátis acima de R$ 120.'],
        ['Como pago?', 'Pix (você recebe a chave na confirmação), cartão na entrega ou dinheiro.'],
        ['Posso agendar a entrega?', 'Sim, é só informar o horário desejado na observação do pedido ou no WhatsApp.']
    ],
    dashboard: {
        title: 'Painel da loja', leadValue: 90,
        kpis: [
            { id: 'pedidos', label: 'Pedidos online no mês', from: 'pedido' },
            { id: 'contatos', label: 'Clientes atendidos pelo assistente', from: 'chats' },
            { id: 'ticket', label: 'Ticket médio online', from: '' , money: true },
            { id: 'fat', label: 'Faturamento online no mês', sum: ['pedido'], money: true }
        ],
        kpiBase: { pedidos: 2318, contatos: 1940, ticket: 86, fat: 199348 },
        seed: [
            ['pedido', 'Lúcia Andrade', 'Pedido #1040 · 5 itens', 'Entrega · Pix', 112.3, 4],
            ['pedido', 'Felipe Rocha', 'Pedido #1039 · 2 itens', 'Retirar na loja · Cartão na entrega', 58.8, 26],
            ['lead', 'Carla Mendes', 'Entregam no bairro Funcionários?', '(31) 9••••-4567 · via assistente', 0, 41],
            ['pedido', 'Marcos Paulo', 'Pedido #1038 · 6 itens', 'Entrega · Pix', 87.4, 63],
            ['pedido', 'Restaurante Sabor de Minas', 'Pedido #1037 · 12 itens', 'Entrega · Pix', 412, 150]
        ],
        roi: { contacts: 600, conversion: 45, ticket: 85, contactsLabel: 'Mensagens de clientes por mês (WhatsApp, Instagram)', conversionLabel: 'Desses, quantos compram com resposta e catálogo na hora', ticketLabel: 'Ticket médio por pedido', ticketMin: 20, ticketMax: 1000, ticketStep: 5, minutesPerContact: 6 },
        features: [
            'Catálogo online com a sua marca, categorias, fotos e ofertas',
            'Carrinho que envia o pedido pronto para o WhatsApp da loja, sem comissão',
            'Assistente com IA que responde preço, horário e entrega 24h',
            'Cupons, programa de pontos e ofertas da semana por WhatsApp',
            'Integração com estoque, Pix automático e emissão de nota (opcional)',
            'Painel com pedidos, faturamento e clientes que mais compram'
        ]
    }
};
