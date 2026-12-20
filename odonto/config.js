/* Demo: Odontologia — clínica fictícia "OdontoVita" */
window.DEMO = {
    slug: 'odonto',
    niche: 'Odontologia',
    brand: {
        name: 'OdontoVita', initials: 'OV', tagline: 'Clínica odontológica',
        accent: '#0e7490', accentDark: '#155e75', accentSoft: '#ecfeff', city: 'Lavras – MG', address: 'Av. Exemplo, 1550 – loja 3', hours: 'Seg a sex, 8h às 20h · Sáb, 8h às 13h'
    },
    hero: {
        icon: 'tooth', eyebrow: 'Odontologia completa em {cidade}',
        title: 'Chegue à primeira consulta com tudo organizado.',
        subtitle: 'Conte o que você precisa na pré-avaliação online, agende sua consulta em segundos e receba lembretes no WhatsApp. Dor de dente? Temos encaixe de urgência no mesmo dia.',
        cta: 'Agendar avaliação', ctaTarget: '#agendar', secondaryTarget: '#ferramenta', secondary: 'Fazer pré-avaliação'
    },
    stats: [['Seg a sáb', 'atendimento'], ['Mesmo dia', 'para urgências'], ['24h', 'assistente online']],
    heroCard: {
        title: 'Lembretes automáticos', subtitle: 'O que o paciente recebe no WhatsApp',
        rows: [['bell', 'Sua consulta é amanhã às 9h', '24h antes'], ['check', 'Manutenção do aparelho confirmada', 'respondeu 1'], ['calendar', 'Hora da limpeza semestral!', '6 meses'], ['heart', 'Como está após a extração?', 'pós-procedimento']]
    },
    servicesNav: 'Tratamentos',
    servicesTitle: 'Tratamentos',
    servicesSubtitle: 'Do check-up ao implante, com o plano de tratamento definido na avaliação clínica.',
    services: [
        { icon: 'spark', title: 'Limpeza e prevenção', desc: 'Profilaxia, aplicação de flúor e check-up completo com orientação.' },
        { icon: 'star', title: 'Clareamento dental', desc: 'Consultório ou caseiro com moldeira, com acompanhamento profissional.' },
        { icon: 'tooth', title: 'Implantes', desc: 'Implantes com coroa em porcelana e planejamento digital.' },
        { icon: 'shield', title: 'Ortodontia', desc: 'Aparelho fixo, estético ou alinhadores transparentes.' },
        { icon: 'heart', title: 'Canal (endodontia)', desc: 'Tratamento de canal com microscópio e anestesia.' },
        { icon: 'bolt', title: 'Urgência', desc: 'Dor, fratura ou inchaço? Encaixe no mesmo dia, inclusive aos sábados.' }
    ],
    tool: {
        nav: 'Pré-avaliação', icon: 'tooth', eventType: 'orcamento', eventLabel: 'Pré-avaliação',
        title: 'Pré-avaliação online',
        subtitle: 'Marque o que você precisa e veja o tipo de consulta indicado e o que levar. O plano de tratamento é definido na avaliação clínica.',
        fields: [
            { id: 'trat', label: 'O que você precisa?', hint: '(pode marcar vários)', type: 'multi', required: true, options: [['limpeza', 'Limpeza'], ['clareamento', 'Clareamento'], ['restauracao', 'Restauração'], ['canal', 'Canal'], ['implante', 'Implante'], ['aparelho', 'Aparelho / alinhador'], ['lente', 'Lentes de contato dental']] },
            { id: 'dentes', label: 'Quantos dentes envolvidos (restauração, canal, implante ou lentes)?', type: 'range', min: 1, max: 12, step: 1, value: 1, suffix: ' dente(s)' },
            { id: 'dor', label: 'Está com dor agora?', type: 'chips', required: true, options: [['sim', 'Sim'], ['nao', 'Não']] },
            { id: 'turno', label: 'Qual turno prefere?', type: 'chips', value: 'manha', options: [['manha', 'Manhã'], ['tarde', 'Tarde'], ['noite', 'Noite'], ['sabado', 'Sábado']] }
        ],
        button: 'Ver orientação',
        leadButton: 'Agendar avaliação',
        reply: 'Olá, {nome}! Recebemos sua pré-avaliação ({resultado}). Nossa recepção vai te chamar para marcar a consulta no turno que você prefere. 😁',
        compute: function (v) {
            var T = { limpeza: ['Limpeza', 'Avaliação e limpeza', 45], clareamento: ['Clareamento', 'Avaliação estética', 40], restauracao: ['Restauração', 'Avaliação clínica', 30], canal: ['Canal', 'Avaliação de endodontia', 40], implante: ['Implante', 'Avaliação com planejamento', 60], aparelho: ['Aparelho / alinhador', 'Avaliação ortodôntica', 40], lente: ['Lentes de contato dental', 'Avaliação estética', 40] };
            var dor = v.dor === 'sim', itens = v.trat.map(function (k) { return T[k]; });
            var tempo = Math.max.apply(null, itens.map(function (t) { return t[2]; }));
            var turnos = { manha: 'Manhã', tarde: 'Tarde', noite: 'Noite', sabado: 'Sábado' };
            return {
                kicker: dor ? 'Atenção: temos encaixe de urgência hoje' : 'Consulta indicada',
                title: dor ? 'Urgência / dor' : itens[0][1],
                lines: [
                    ['O que você marcou', itens.map(function (t) { return t[0]; }).join(', ')],
                    ['Tempo estimado da consulta', (dor ? 30 : tempo) + ' min'],
                    ['Turno preferido', turnos[v.turno] || 'Manhã'],
                    ['Leve na consulta', 'Documento com foto e radiografias recentes, se tiver']
                ],
                note: (dor ? 'Como você está com dor, priorizamos seu atendimento ainda hoje. ' : '') + 'Orientação inicial automática. O diagnóstico e o plano de tratamento são definidos pelo dentista na avaliação.',
                eventTitle: 'Pré-avaliação: ' + itens.map(function (t) { return t[0]; }).join(', ') + (dor ? ' · COM DOR' : ''),
                value: 1500
            };
        }
    },
    booking: {
        nav: 'Agendar', title: 'Agende sua consulta', subtitle: 'Escolha o horário. Você recebe a confirmação e um lembrete no WhatsApp.', saturday: true,
        serviceLabel: 'Motivo da consulta', priceLabel: 'Duração',
        services: [['Avaliação', '30 min', '30 min', 1500], ['Limpeza', '45 min', '45 min', 180], ['Urgência / dor', '30 min', '30 min', 650], ['Manutenção de aparelho', '20 min', '20 min', 150], ['Clareamento', '1 h', '1 h', 890]],
        slots: ['08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'],
        confirmLabel: 'Confirmar consulta',
        reply: 'Olá, {nome}! 😁 Sua consulta na OdontoVita está confirmada:\n{servico} · {quando}\n{endereco}\n\nResponda 1 para confirmar ou 2 para remarcar. Enviaremos um lembrete 24h antes.'
    },
    faq: [
        ['Atendem convênio?', 'Atendemos alguns convênios. A recepção confirma se o seu está na lista antes da consulta.'],
        ['A pré-avaliação substitui a consulta?', 'Não. Ela só organiza o que você precisa. O diagnóstico e o plano de tratamento são feitos pelo dentista na avaliação.'],
        ['Têm atendimento de urgência?', 'Sim, com encaixe no mesmo dia de segunda a sábado. Agende como "Urgência / dor".'],
        ['Atendem crianças?', 'Sim, temos odontopediatra às terças e quintas.']
    ],
    chat: {
        agent: 'Assistente OdontoVita', nudge: 'Dor de dente? Temos horário hoje. 🦷',
        greeting: 'Olá! Sou o assistente virtual da {empresa} 🦷 Posso agendar sua consulta, tirar dúvidas ou ajudar numa urgência. Como posso ajudar?',
        quick: [
            ['Estou com dor', 'Sinto muito! Temos encaixe de urgência ainda hoje. Escolha "Urgência / dor" na agenda e o primeiro horário livre. Enquanto isso, evite alimentos muito quentes ou gelados.', 'booking'],
            ['Quanto custa?', 'Os valores dependem do plano de tratamento, que o dentista define na avaliação. A recepção informa tudo antes de você decidir. Quer marcar?', 'booking'],
            ['Quero agendar', 'Ótimo! É só escolher o motivo e o horário na agenda. Leva 30 segundos.', 'booking'],
            ['Aparelho / alinhador', 'Trabalhamos com aparelho fixo, estético e alinhadores transparentes. Quer marcar uma avaliação ortodôntica?', 'booking']
        ],
        keywords: [
            [['dor', 'doendo', 'inchad', 'quebrou', 'urgencia'], 'Temos encaixe de urgência hoje. Agende como "Urgência / dor".', 'booking'],
            [['implante', 'dente faltando', 'protese'], 'Fazemos implante com coroa e planejamento digital. Quer fazer a pré-avaliação?', 'tool'],
            [['clare', 'branco', 'amarelad'], 'Fazemos clareamento no consultório ou caseiro, com acompanhamento. Quer fazer a pré-avaliação?', 'tool'],
            [['convenio', 'plano'], 'Atendemos alguns convênios. Posso pedir para a recepção verificar o seu?', 'lead'],
            [['crianca', 'filho', 'infantil'], 'Temos odontopediatra às terças e quintas. Quer agendar?', 'booking'],
            [['preco', 'valor', 'quanto', 'orcamento'], 'Os valores dependem da avaliação clínica. A recepção informa tudo antes de você decidir.', 'tool']
        ],
        handoff: 'Nossa recepção vai te chamar no WhatsApp em instantes.'
    },
    dashboard: {
        title: 'Painel da clínica', leadValue: 1500,
        kpis: [
            { id: 'agendas', label: 'Consultas agendadas online', from: 'agenda' },
            { id: 'orc', label: 'Pré-avaliações recebidas', from: 'lead|orcamento' },
            { id: 'faltas', label: 'Faltas evitadas com lembrete', from: '' },
            { id: 'pipeline', label: 'Tratamentos em negociação', sum: ['agenda', 'lead', 'orcamento'], money: true }
        ],
        kpiBase: { agendas: 118, orc: 41, faltas: 26, pipeline: 98400 },
        seed: [
            ['agenda', 'Larissa Barbosa', 'Urgência / dor', 'hoje, 15:00', 650, 9],
            ['orcamento', 'Antônio Carvalho', 'Pré-avaliação: Implante', '(35) 9••••-5562', 6800, 55],
            ['agenda', 'Gustavo Torres', 'Manutenção de aparelho', 'amanhã, 18:00', 150, 120],
            ['orcamento', 'Marina Alves', 'Pré-avaliação: Clareamento, Limpeza', '(35) 9••••-0210', 1070, 230],
            ['lead', 'Sérgio Pinto', 'Aceita convênio da empresa?', '(35) 9••••-7744 · via assistente', 1500, 400]
        ],
        roi: { contacts: 200, conversion: 30, ticket: 1200, ticketLabel: 'Ticket médio por tratamento', ticketMin: 100, ticketMax: 10000, ticketStep: 50, minutesPerContact: 7 },
        features: [
            'Site da clínica com a sua marca e os tratamentos, seguindo as regras de publicidade do CFO',
            'Pré-avaliação online que organiza o pedido do paciente antes da consulta',
            'Agenda online com encaixe de urgência e lembretes automáticos',
            'Assistente com IA que responde 24h, inclusive em urgências',
            'Recall automático: "está na hora da sua limpeza semestral"',
            'Painel com consultas, pré-avaliações e tratamentos em negociação'
        ]
    }
};
