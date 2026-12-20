/* Demo: Prestadores de serviço — empresa fictícia "Reparo Já Serviços" */
window.DEMO = {
    slug: 'servicos',
    niche: 'Prestadores de serviço',
    brand: {
        name: 'Reparo Já Serviços', initials: 'RJ', tagline: 'Elétrica, hidráulica, pintura e reparos',
        accent: '#ea580c', accentDark: '#c2410c', accentSoft: '#fff7ed', city: 'Lavras e região', address: 'Atendimento em domicílio', hours: 'Seg a sáb, 7h às 19h · Orçamento online 24h'
    },
    hero: {
        icon: 'tool', eyebrow: 'Atendemos {cidade}',
        title: 'Orçamento na hora, técnico na sua porta e preço combinado antes.',
        subtitle: 'Diga o que precisa, veja o valor estimado em segundos e escolha o melhor dia para a visita. Você acompanha tudo pelo WhatsApp, do agendamento à garantia.',
        cta: 'Pedir orçamento', ctaTarget: '#ferramenta', secondaryTarget: '#agendar', secondary: 'Agendar visita'
    },
    stats: [['+4.800', 'serviços realizados'], ['90 dias', 'de garantia'], ['4,8 ★', 'no Google']],
    heroCard: {
        title: 'Ordem de serviço #2318', subtitle: 'O cliente acompanha cada etapa',
        rows: [['check', 'Orçamento aprovado', '09:12'], ['check', 'Técnico a caminho: Marcos', '13:40'], ['clock', 'Chegada prevista', '14:05'], ['shield', 'Garantia de 90 dias', 'após conclusão']]
    },
    servicesTitle: 'O que resolvemos para você',
    servicesSubtitle: 'Técnicos próprios, identificados e avaliados. Preço fechado antes de começar.',
    services: [
        { icon: 'bolt', title: 'Elétrica', desc: 'Tomadas, disjuntores, chuveiro, iluminação e quadro de distribuição.', price: 'Visita a partir de R$ 90' },
        { icon: 'drop', title: 'Hidráulica', desc: 'Vazamentos, desentupimento, troca de registros, caixa-d’água e aquecedor.', price: 'A partir de R$ 120' },
        { icon: 'home', title: 'Pintura', desc: 'Interna e externa, com proteção dos móveis e limpeza ao final.', price: 'A partir de R$ 18/m²' },
        { icon: 'tool', title: 'Montagem e instalação', desc: 'Móveis, suportes de TV, cortinas, prateleiras e eletrodomésticos.', price: 'A partir de R$ 80' },
        { icon: 'spark', title: 'Ar-condicionado', desc: 'Instalação, limpeza e manutenção preventiva de splits.', price: 'Limpeza R$ 180' },
        { icon: 'shield', title: 'Manutenção para empresas', desc: 'Contratos mensais para condomínios, lojas e escritórios.', price: 'Sob consulta' }
    ],
    tool: {
        nav: 'Orçamento', icon: 'calc', eventType: 'orcamento', eventLabel: 'Orçamento',
        title: 'Orçamento instantâneo',
        subtitle: 'Escolha o serviço e os detalhes. O valor final é confirmado pelo técnico antes de começar, sem surpresas.',
        fields: [
            { id: 'servico', label: 'Qual serviço?', type: 'chips', required: true, options: [['eletrica', 'Elétrica'], ['hidraulica', 'Hidráulica'], ['pintura', 'Pintura'], ['montagem', 'Montagem'], ['ar', 'Ar-condicionado']] },
            { id: 'tamanho', label: 'Tamanho do serviço', hint: '(pontos, itens ou m² de parede)', type: 'range', min: 1, max: 100, step: 1, value: 3 },
            { id: 'urgencia', label: 'Para quando?', type: 'chips', required: true, value: 'semana', options: [['hoje', 'Hoje (urgente)'], ['semana', 'Esta semana'], ['flex', 'Sem pressa']] },
            { id: 'material', label: 'Material', type: 'chips', value: 'cliente', options: [['cliente', 'Eu compro'], ['empresa', 'Vocês trazem']] }
        ],
        button: 'Calcular orçamento',
        leadButton: 'Aprovar e agendar visita',
        reply: 'Olá, {nome}! Recebemos seu pedido ({resultado}). Em instantes enviamos as datas disponíveis para a visita. O valor é confirmado pelo técnico antes de começar. 👷',
        compute: function (v) {
            var S = { eletrica: ['Elétrica', 'ponto', 70, 90, 35], hidraulica: ['Hidráulica', 'item', 95, 120, 60], pintura: ['Pintura', 'm²', 18, 0, 9], montagem: ['Montagem', 'item', 65, 80, 0], ar: ['Ar-condicionado', 'aparelho', 180, 0, 40] }[v.servico];
            var q = v.tamanho;
            var mao = S[2] * q, visita = S[3], mat = v.material === 'empresa' ? S[4] * q : 0;
            var taxa = v.urgencia === 'hoje' ? 0.25 : v.urgencia === 'flex' ? -0.05 : 0;
            var total = (mao + visita + mat) * (1 + taxa);
            var brl = function (x) { return x.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }); };
            var lines = [['Mão de obra (' + q + ' ' + S[1] + (q > 1 ? 's' : '') + ')', brl(mao)]];
            if (visita) { lines.push(['Visita técnica', brl(visita)]); }
            if (mat) { lines.push(['Material estimado', brl(mat)]); }
            if (taxa) { lines.push([taxa > 0 ? 'Atendimento urgente (+25%)' : 'Agenda flexível (−5%)', (taxa > 0 ? '+ ' : '− ') + brl(Math.abs((mao + visita + mat) * taxa))]); }
            lines.push(['Garantia', '90 dias']);
            return {
                kicker: 'Orçamento estimado · ' + S[0], title: brl(total) + (total > 300 ? ' ou 6× ' + brl(Math.ceil(total / 6)) : ''),
                lines: lines,
                note: (q > 30 && v.servico !== 'pintura' ? 'Para serviços grandes, fazemos uma visita gratuita para medir e fechar o preço. ' : '') + 'Valores de referência para a demonstração.',
                eventTitle: 'Orçamento: ' + S[0] + ' · ' + q + ' ' + S[1] + (q > 1 ? 's' : '') + (v.urgencia === 'hoje' ? ' · URGENTE' : ''),
                value: Math.round(total)
            };
        }
    },
    booking: {
        nav: 'Agendar visita', title: 'Agende a visita técnica', subtitle: 'Escolha o período. Avisamos pelo WhatsApp quando o técnico estiver a caminho.', saturday: true,
        serviceLabel: 'Tipo de visita', priceLabel: 'Valor',
        services: [['Orçamento no local', '30 min', 'Gratuito', 600], ['Reparo elétrico', '1–2 h', 'A partir de R$ 90', 250], ['Reparo hidráulico', '1–2 h', 'A partir de R$ 120', 300], ['Limpeza de ar-condicionado', '1 h', 'R$ 180', 180], ['Montagem de móveis', '2–4 h', 'A partir de R$ 80', 240]],
        slots: ['07:30', '09:00', '10:30', '13:00', '14:30', '16:00', '17:30'],
        confirmLabel: 'Agendar visita',
        reply: 'Olá, {nome}! Sua visita está agendada 👷\n{servico}\n{quando}\n\nNo dia, enviamos o nome e a foto do técnico e avisamos quando ele estiver a caminho.\n\nResponda 1 para confirmar ou 2 para remarcar.'
    },
    testimonialsTitle: 'Clientes que não precisam mais procurar “um conhecido”',
    testimonials: [
        ['Vi o preço no site, agendei e o técnico chegou na hora. Recebi até a foto dele antes. Muita confiança.', 'Helena V.', 'Instalação de chuveiro'],
        ['Pedi orçamento às 22h e às 8h já tinha a visita confirmada.', 'Rodrigo F.', 'Vazamento'],
        ['Contratamos a manutenção mensal para o condomínio. Os chamados viraram mensagens no WhatsApp, simples assim.', 'Síndica Márcia L.', 'Condomínio']
    ],
    faq: [
        ['O orçamento online é o preço final?', 'É uma estimativa. O técnico confirma o valor antes de começar e você só paga o que aprovar.'],
        ['Vocês dão garantia?', 'Sim, 90 dias de garantia em todos os serviços de mão de obra.'],
        ['Como pago?', 'Pix, cartão de crédito em até 6x ou débito, ao final do serviço.'],
        ['Atendem empresas?', 'Sim, com contratos mensais de manutenção para condomínios, lojas e escritórios.']
    ],
    chat: {
        agent: 'Assistente Reparo Já', nudge: 'Precisa de um reparo? Faço o orçamento agora. 🔧',
        greeting: 'Olá! Sou o assistente da {empresa} 🔧 Posso fazer um orçamento na hora, agendar uma visita ou tirar dúvidas. O que você precisa resolver?',
        quick: [
            ['Orçamento rápido', 'Claro! No orçamento instantâneo você escolhe o serviço e vê o valor na hora.', 'tool'],
            ['É urgente', 'Entendido! Temos atendimento no mesmo dia (com acréscimo de 25%). Escolha o primeiro horário livre na agenda.', 'booking'],
            ['Vazamento', 'Vazamentos são prioridade. Enquanto isso, feche o registro geral. A visita de hidráulica sai a partir de R$ 120. Quer agendar?', 'booking'],
            ['Atendem minha região?', 'Atendemos Lavras e cidades vizinhas, como Ijaci, Ribeirão Vermelho e Perdões. Para confirmar seu endereço, posso pedir para a equipe te chamar.', 'lead']
        ],
        keywords: [
            [['vazament', 'agua', 'cano', 'entup', 'descarga'], 'Hidráulica a partir de R$ 120. Se for vazamento, feche o registro geral até o técnico chegar.', 'booking'],
            [['tomada', 'chuveiro', 'disjuntor', 'luz', 'eletric', 'curto'], 'Elétrica a partir de R$ 90 a visita. Veja o valor exato no orçamento instantâneo.', 'tool'],
            [['pint', 'parede'], 'Pintura a partir de R$ 18/m². O orçamento calcula pelo tamanho.', 'tool'],
            [['ar condicionado', 'ar-condicionado', 'split'], 'Limpeza de ar-condicionado por R$ 180; instalação sob orçamento.', 'booking'],
            [['garantia'], 'Todos os serviços têm 90 dias de garantia.', null],
            [['preco', 'valor', 'quanto', 'orcamento'], 'O orçamento instantâneo mostra o valor estimado em segundos.', 'tool']
        ],
        handoff: 'Nossa equipe vai te chamar no WhatsApp em instantes.'
    },
    dashboard: {
        title: 'Painel de serviços', leadValue: 300,
        kpis: [
            { id: 'orc', label: 'Orçamentos online no mês', from: 'lead|orcamento' },
            { id: 'visitas', label: 'Visitas agendadas', from: 'agenda' },
            { id: 'auto', label: 'Atendimentos sem ligação', from: 'chats' },
            { id: 'pipeline', label: 'Serviços em aberto', sum: ['agenda', 'lead', 'orcamento'], money: true }
        ],
        kpiBase: { orc: 96, visitas: 63, auto: 274, pipeline: 31750 },
        seed: [
            ['orcamento', 'Helena Vieira', 'Orçamento: Elétrica · 4 pontos · URGENTE', '(35) 9••••-6615', 463, 6],
            ['agenda', 'Rodrigo Freitas', 'Reparo hidráulico', 'amanhã, 09:00', 300, 40],
            ['orcamento', 'Condomínio Vale Verde', 'Orçamento: Pintura · 80 m²', '(35) 9••••-1200', 1440, 115],
            ['agenda', 'Diego Martins', 'Montagem de móveis', 'sáb, 10:30', 240, 200],
            ['lead', 'Tatiane Souza', 'Atendem em Ijaci?', '(35) 9••••-8890 · via assistente', 300, 330]
        ],
        roi: { contacts: 150, conversion: 40, ticket: 350, ticketLabel: 'Ticket médio por serviço', ticketMin: 50, ticketMax: 5000, ticketStep: 10, minutesPerContact: 10 },
        features: [
            'Site com a sua marca, serviços e área de atendimento, pronto para o Google',
            'Orçamento instantâneo que filtra curiosos e traz clientes decididos',
            'Agenda de visitas por técnico, com aviso de "técnico a caminho"',
            'Assistente com IA que responde 24h e já coleta endereço e fotos',
            'Ordem de serviço digital com aprovação, garantia e avaliação no Google',
            'Painel com orçamentos, visitas e valor dos serviços em aberto'
        ]
    }
};
