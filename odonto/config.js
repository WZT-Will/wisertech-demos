/* Demo: Odontologia — clínica fictícia "OdontoVita" */
window.DEMO = {
    slug: 'odonto',
    niche: 'Odontologia',
    brand: {
        name: 'OdontoVita', initials: 'OV', tagline: 'Clínica odontológica',
        accent: '#0e7490', accentDark: '#155e75', accentSoft: '#ecfeff', city: 'Belo Horizonte – MG', address: 'Av. Exemplo, 1550 – loja 3', hours: 'Seg a sex, 8h às 20h · Sáb, 8h às 13h'
    },
    hero: {
        icon: 'tooth', eyebrow: 'Odontologia completa em {cidade}',
        title: 'Saiba quanto custa seu tratamento antes de sair de casa.',
        subtitle: 'Faça um orçamento estimado online, agende sua avaliação em segundos e receba lembretes no WhatsApp. Dor de dente? Temos encaixe de urgência no mesmo dia.',
        cta: 'Agendar avaliação', ctaTarget: '#agendar', secondaryTarget: '#ferramenta', secondary: 'Fazer orçamento online'
    },
    stats: [['+9 mil', 'sorrisos tratados'], ['12x', 'sem juros no cartão'], ['Mesmo dia', 'para urgências']],
    heroCard: {
        title: 'Lembretes automáticos', subtitle: 'O que o paciente recebe no WhatsApp',
        rows: [['bell', 'Sua consulta é amanhã às 9h', '24h antes'], ['check', 'Manutenção do aparelho confirmada', 'respondeu 1'], ['calendar', 'Hora da limpeza semestral!', '6 meses'], ['heart', 'Como está após a extração?', 'pós-procedimento']]
    },
    servicesNav: 'Tratamentos',
    servicesTitle: 'Tratamentos',
    servicesSubtitle: 'Do check-up ao implante, com dentistas especialistas e planos de pagamento que cabem no bolso.',
    services: [
        { icon: 'spark', title: 'Limpeza e prevenção', desc: 'Profilaxia, aplicação de flúor e check-up completo com orientação.', price: 'R$ 180' },
        { icon: 'star', title: 'Clareamento dental', desc: 'Consultório ou caseiro com moldeira, com acompanhamento profissional.', price: 'A partir de R$ 690' },
        { icon: 'tooth', title: 'Implantes', desc: 'Implantes com coroa em porcelana e planejamento digital.', price: 'A partir de R$ 2.900' },
        { icon: 'shield', title: 'Ortodontia', desc: 'Aparelho fixo, estético ou alinhadores transparentes.', price: 'Manutenção R$ 150/mês' },
        { icon: 'heart', title: 'Canal (endodontia)', desc: 'Tratamento de canal com microscópio e anestesia sem dor.', price: 'A partir de R$ 650' },
        { icon: 'bolt', title: 'Urgência', desc: 'Dor, fratura ou inchaço? Encaixe no mesmo dia, inclusive aos sábados.', price: 'Consulta R$ 150' }
    ],
    tool: {
        nav: 'Orçamento online', icon: 'tooth', eventType: 'orcamento', eventLabel: 'Orçamento',
        title: 'Orçamento estimado do seu tratamento',
        subtitle: 'Marque o que você precisa e veja uma faixa de valores e o parcelamento. O valor exato sai na avaliação clínica.',
        fields: [
            { id: 'trat', label: 'O que você precisa?', hint: '(pode marcar vários)', type: 'multi', required: true, options: [['limpeza', 'Limpeza'], ['clareamento', 'Clareamento'], ['restauracao', 'Restauração'], ['canal', 'Canal'], ['implante', 'Implante'], ['aparelho', 'Aparelho / alinhador'], ['lente', 'Lentes de contato dental']] },
            { id: 'dentes', label: 'Quantos dentes envolvidos (restauração, canal, implante ou lentes)?', type: 'range', min: 1, max: 12, step: 1, value: 1, suffix: ' dente(s)' },
            { id: 'dor', label: 'Está com dor agora?', type: 'chips', required: true, options: [['sim', 'Sim'], ['nao', 'Não']] },
            { id: 'pagamento', label: 'Como prefere pagar?', type: 'chips', value: 'cartao', options: [['pix', 'Pix à vista (5% off)'], ['cartao', 'Cartão em até 12x']] }
        ],
        button: 'Ver orçamento',
        leadButton: 'Agendar avaliação com este orçamento',
        reply: 'Olá, {nome}! Recebemos seu orçamento online ({resultado}). Nossa recepção vai te chamar para marcar a avaliação, e o valor da consulta é abatido se você fizer o tratamento. 😁',
        compute: function (v) {
            var T = { limpeza: ['Limpeza', 180, false], clareamento: ['Clareamento', 890, false], restauracao: ['Restauração', 220, true], canal: ['Canal', 750, true], implante: ['Implante + coroa', 3400, true], aparelho: ['Aparelho (instalação)', 1200, false], lente: ['Lentes de contato dental', 1500, true] };
            var n = v.dentes, total = 0, lines = [];
            var brl = function (x) { return x.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }); };
            v.trat.forEach(function (k) { var t = T[k], val = t[1] * (t[2] ? n : 1); total += val; lines.push([t[0] + (t[2] ? ' × ' + n : ''), brl(val)]); });
            var pix = v.pagamento === 'pix';
            var final = pix ? total * 0.95 : total;
            lines.push(pix ? ['Total no Pix (5% off)', brl(final)] : ['Em 12x sem juros', '12 × ' + brl(Math.ceil(final / 12))]);
            return {
                kicker: v.dor === 'sim' ? 'Atenção: temos encaixe de urgência hoje' : 'Orçamento estimado',
                title: 'Faixa de ' + brl(final * 0.85) + ' a ' + brl(final * 1.1),
                lines: lines,
                note: (v.dor === 'sim' ? 'Como você está com dor, priorizamos seu atendimento ainda hoje. ' : '') + 'Valores de referência para demonstração. O plano exato é definido após o exame clínico e, se necessário, radiografia.',
                eventTitle: 'Orçamento: ' + v.trat.map(function (k) { return T[k][0]; }).join(', ') + (v.dor === 'sim' ? ' · COM DOR' : ''),
                value: Math.round(final)
            };
        }
    },
    booking: {
        nav: 'Agendar', title: 'Agende sua consulta', subtitle: 'Escolha o horário. Você recebe a confirmação e um lembrete no WhatsApp.', saturday: true,
        serviceLabel: 'Motivo da consulta', priceLabel: 'Valor',
        services: [['Avaliação', '30 min', 'R$ 100 (abatido no tratamento)', 1500], ['Limpeza', '45 min', 'R$ 180', 180], ['Urgência / dor', '30 min', 'R$ 150', 650], ['Manutenção de aparelho', '20 min', 'R$ 150', 150], ['Clareamento', '1 h', 'A partir de R$ 690', 890]],
        slots: ['08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'],
        confirmLabel: 'Confirmar consulta',
        reply: 'Olá, {nome}! 😁 Sua consulta na OdontoVita está confirmada:\n{servico} · {quando}\n{endereco}\n\nResponda 1 para confirmar ou 2 para remarcar. Enviaremos um lembrete 24h antes.'
    },
    testimonialsTitle: 'Pacientes que voltaram a sorrir',
    testimonials: [
        ['O orçamento online bateu com o da avaliação. Fechei o implante já sabendo quanto ia pagar.', 'Antônio C.', 'Implante'],
        ['Acordei com dor no sábado, marquei pelo site e fui atendida às 10h. Salvaram meu fim de semana!', 'Larissa B.', 'Urgência'],
        ['O lembrete no WhatsApp me salvou: eu tinha esquecido completamente da manutenção.', 'Gustavo T.', 'Ortodontia']
    ],
    faq: [
        ['Atendem convênio?', 'Atendemos alguns convênios e também temos planos próprios de tratamento com parcelamento em até 12x sem juros.'],
        ['O orçamento online é o valor final?', 'É uma estimativa. O valor exato é definido após a avaliação clínica, que é abatida se você fizer o tratamento.'],
        ['Têm atendimento de urgência?', 'Sim, com encaixe no mesmo dia de segunda a sábado. Agende como "Urgência / dor".'],
        ['Atendem crianças?', 'Sim, temos odontopediatra às terças e quintas.']
    ],
    chat: {
        agent: 'Assistente OdontoVita', nudge: 'Dor de dente? Temos horário hoje. 🦷',
        greeting: 'Olá! Sou o assistente virtual da {empresa} 🦷 Posso agendar sua consulta, passar valores ou ajudar numa urgência. Como posso ajudar?',
        quick: [
            ['Estou com dor', 'Sinto muito! Temos encaixe de urgência ainda hoje. Escolha "Urgência / dor" na agenda e o primeiro horário livre. Enquanto isso, evite alimentos muito quentes ou gelados.', 'booking'],
            ['Quanto custa?', 'Avaliação R$ 100 (abatida no tratamento), limpeza R$ 180, clareamento a partir de R$ 690 e implante a partir de R$ 2.900. O orçamento online calcula o seu caso.', 'tool'],
            ['Quero agendar', 'Ótimo! É só escolher o motivo e o horário na agenda. Leva 30 segundos.', 'booking'],
            ['Aparelho / alinhador', 'Trabalhamos com aparelho fixo, estético e alinhadores transparentes. A manutenção custa R$ 150/mês. Quer marcar uma avaliação ortodôntica?', 'booking']
        ],
        keywords: [
            [['dor', 'doendo', 'inchad', 'quebrou', 'urgencia'], 'Temos encaixe de urgência hoje. Agende como "Urgência / dor".', 'booking'],
            [['implante', 'dente faltando', 'protese'], 'Implante com coroa a partir de R$ 2.900, com planejamento digital. Quer fazer o orçamento online?', 'tool'],
            [['clare', 'branco', 'amarelad'], 'Clareamento a partir de R$ 690, no consultório ou caseiro.', 'tool'],
            [['convenio', 'plano'], 'Atendemos alguns convênios e temos planos próprios em até 12x sem juros. Posso pedir para a recepção verificar o seu?', 'lead'],
            [['crianca', 'filho', 'infantil'], 'Temos odontopediatra às terças e quintas. Quer agendar?', 'booking'],
            [['preco', 'valor', 'quanto', 'orcamento'], 'O orçamento online mostra uma faixa de valores para o seu caso em 1 minuto.', 'tool']
        ],
        handoff: 'Nossa recepção vai te chamar no WhatsApp em instantes.'
    },
    dashboard: {
        title: 'Painel da clínica', leadValue: 1500,
        kpis: [
            { id: 'agendas', label: 'Consultas agendadas online', from: 'agenda' },
            { id: 'orc', label: 'Orçamentos online recebidos', from: 'lead|orcamento' },
            { id: 'faltas', label: 'Faltas evitadas com lembrete', from: '' },
            { id: 'pipeline', label: 'Tratamentos em negociação', sum: ['agenda', 'lead', 'orcamento'], money: true }
        ],
        kpiBase: { agendas: 118, orc: 41, faltas: 26, pipeline: 98400 },
        seed: [
            ['agenda', 'Larissa Barbosa', 'Urgência / dor', 'hoje, 15:00', 650, 9],
            ['orcamento', 'Antônio Carvalho', 'Orçamento: Implante + coroa × 2', '(31) 9••••-5562', 6800, 55],
            ['agenda', 'Gustavo Torres', 'Manutenção de aparelho', 'amanhã, 18:00', 150, 120],
            ['orcamento', 'Marina Alves', 'Orçamento: Clareamento, Limpeza', '(31) 9••••-0210', 1070, 230],
            ['lead', 'Sérgio Pinto', 'Aceita convênio da empresa?', '(31) 9••••-7744 · via assistente', 1500, 400]
        ],
        roi: { contacts: 200, conversion: 30, ticket: 1200, ticketLabel: 'Ticket médio por tratamento', ticketMin: 100, ticketMax: 10000, ticketStep: 50, minutesPerContact: 7 },
        features: [
            'Site da clínica com a sua marca, tratamentos e valores de referência',
            'Orçamento online que qualifica o paciente antes da avaliação',
            'Agenda online com encaixe de urgência e lembretes automáticos',
            'Assistente com IA que responde 24h, inclusive em urgências',
            'Recall automático: "está na hora da sua limpeza semestral"',
            'Painel com consultas, orçamentos e tratamentos em negociação'
        ]
    }
};
