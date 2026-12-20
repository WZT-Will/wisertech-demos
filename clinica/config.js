/* Demo: Clínica de estética e saúde — empresa fictícia "Lumière Estética & Saúde" */
window.DEMO = {
    slug: 'clinica',
    niche: 'Clínicas de estética e saúde',
    brand: {
        name: 'Lumière Estética & Saúde', initials: 'L', tagline: 'Estética avançada e bem-estar',
        accent: '#be185d', accentDark: '#9d174d', accentSoft: '#fdf2f8', city: 'Lavras – MG', address: 'Rua Exemplo, 480 – Centro', hours: 'Seg a sáb, 8h às 20h · Agenda online 24h'
    },
    hero: {
        icon: 'spark', eyebrow: 'Clínica de estética e saúde em {cidade}',
        title: 'Seu horário marcado em 30 segundos, a qualquer hora.',
        subtitle: 'Descubra o tratamento ideal com a nossa avaliação online, veja valores e agende direto pela agenda real da clínica, com lembrete automático no WhatsApp.',
        cta: 'Agendar agora', ctaTarget: '#agendar', secondaryTarget: '#ferramenta', secondary: 'Fazer avaliação online'
    },
    stats: [['4,9 ★', '+620 avaliações'], ['+15 mil', 'atendimentos'], ['30 s', 'para agendar']],
    heroCard: {
        title: 'Agenda de hoje', subtitle: 'Confirmações automáticas pelo WhatsApp',
        rows: [['check', 'Limpeza de pele · Camila', '09:00 ✓'], ['check', 'Botox · Renata', '10:30 ✓'], ['clock', 'Drenagem · Patrícia', '14:00'], ['bell', 'Lembrete enviado para 12 pacientes', 'hoje']]
    },
    servicesNav: 'Tratamentos',
    servicesTitle: 'Tratamentos mais procurados',
    servicesSubtitle: 'Protocolos personalizados, com profissionais habilitados e equipamentos de última geração.',
    services: [
        { icon: 'spark', title: 'Limpeza de pele profunda', desc: 'Extração, peeling suave e máscara calmante. Pele renovada em uma sessão.', price: 'R$ 180' },
        { icon: 'drop', title: 'Toxina botulínica', desc: 'Suaviza rugas de expressão com aplicação feita por médica dermatologista.', price: 'A partir de R$ 990' },
        { icon: 'heart', title: 'Preenchimento labial', desc: 'Contorno e volume naturais com ácido hialurônico de alta qualidade.', price: 'A partir de R$ 1.290' },
        { icon: 'bolt', title: 'Depilação a laser', desc: 'Tecnologia de diodo, indolor e segura para todos os tipos de pele.', price: 'Pacotes a partir de R$ 89/sessão' },
        { icon: 'user', title: 'Drenagem linfática', desc: 'Reduz inchaço e retenção de líquidos. Ideal para pós-operatório.', price: 'R$ 150' },
        { icon: 'star', title: 'Bioestimulador de colágeno', desc: 'Firmeza e sustentação da pele com resultado progressivo e natural.', price: 'A partir de R$ 1.800' }
    ],
    tool: {
        nav: 'Avaliação online', icon: 'spark', eventType: 'orcamento', eventLabel: 'Avaliação',
        title: 'Avaliação online: qual tratamento é para você?',
        subtitle: 'Responda 4 perguntas e receba uma sugestão de protocolo com valores. A avaliação presencial com a especialista é gratuita.',
        fields: [
            { id: 'objetivo', label: 'Qual seu principal objetivo?', type: 'chips', required: true, options: [['rugas', 'Suavizar rugas'], ['manchas', 'Manchas e textura'], ['flacidez', 'Firmeza / flacidez'], ['corpo', 'Corpo e medidas'], ['pelos', 'Remover pelos']] },
            { id: 'pele', label: 'Como é sua pele?', type: 'chips', required: true, options: [['seca', 'Seca'], ['mista', 'Mista'], ['oleosa', 'Oleosa'], ['sensivel', 'Sensível']] },
            { id: 'idade', label: 'Faixa etária', type: 'chips', required: true, options: [['20', '18–29'], ['30', '30–39'], ['40', '40–49'], ['50', '50+']] },
            { id: 'orcamento', label: 'Quanto pretende investir por mês?', type: 'range', min: 100, max: 2000, step: 50, value: 500, money: true }
        ],
        button: 'Ver meu protocolo',
        leadButton: 'Quero minha avaliação gratuita',
        reply: 'Oi, {nome}! Que bom ter você aqui. Recebemos sua avaliação online ({resultado}). Nossa especialista vai te chamar para marcar a avaliação presencial gratuita. Primeira sessão com 10% de desconto!',
        compute: function (v) {
            var P = {
                rugas: v.idade === '20' ? ['Skinbooster + cuidados preventivos', 690, 3] : ['Toxina botulínica + skinbooster', 1490, 2],
                manchas: v.pele === 'sensivel' ? ['Peeling suave + LED terapêutico', 280, 4] : ['Microagulhamento + peeling químico', 390, 4],
                flacidez: v.idade === '50' || v.idade === '40' ? ['Bioestimulador de colágeno + radiofrequência', 1800, 3] : ['Radiofrequência facial', 250, 6],
                corpo: ['Drenagem + criolipólise localizada', 650, 5],
                pelos: ['Depilação a laser (pacote 8 sessões)', 89, 8]
            }[v.objetivo];
            var brl = function (n) { return n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }); };
            var total = P[1] * P[2];
            var parcela = Math.ceil(total / 10);
            var cabe = parcela <= v.orcamento;
            return {
                kicker: 'Protocolo sugerido', title: P[0],
                lines: [
                    ['Sessões recomendadas', String(P[2])],
                    ['Valor por sessão', brl(P[1])],
                    ['Investimento total', brl(total)],
                    ['Em até 10x sem juros', brl(parcela) + '/mês' + (cabe ? ' ✓ cabe no seu orçamento' : '')]
                ],
                note: (v.pele === 'sensivel' ? 'Para pele sensível, começamos com teste de sensibilidade e ativos calmantes. ' : '') + 'Sugestão automática; o protocolo final é definido na avaliação presencial gratuita.',
                eventTitle: 'Avaliação: ' + P[0],
                value: total
            };
        }
    },
    booking: {
        nav: 'Agendar', title: 'Agende seu horário', subtitle: 'Agenda em tempo real. Você recebe a confirmação na hora e um lembrete 24h antes.', saturday: true,
        serviceLabel: 'Procedimento', priceLabel: 'Valor',
        services: [['Avaliação gratuita', '30 min', 'Gratuito', 800], ['Limpeza de pele', '1 h', 'R$ 180', 180], ['Toxina botulínica', '40 min', 'A partir de R$ 990', 990], ['Drenagem linfática', '50 min', 'R$ 150', 150], ['Depilação a laser', '30 min', 'R$ 89', 89]],
        slots: ['08:00', '09:00', '10:30', '11:30', '13:00', '14:00', '15:30', '17:00', '18:00', '19:00'],
        confirmLabel: 'Confirmar horário',
        reply: 'Oi, {nome}! Seu horário está confirmado ✨\n{servico}\n{quando}\n{endereco}\n\nDica: venha sem maquiagem e com 10 min de antecedência.\n\nResponda 1 para confirmar ou 2 para remarcar.'
    },
    testimonialsTitle: 'Quem passa pela Lumière, volta',
    testimonials: [
        ['Agendei às 23h de um domingo, pelo celular, em menos de um minuto. No dia seguinte chegou o lembrete.', 'Camila S.', 'Limpeza de pele'],
        ['A avaliação online me indicou exatamente o que a doutora confirmou na consulta. Adorei o resultado!', 'Renata F.', 'Bioestimulador'],
        ['Atendimento impecável do início ao fim. Até a remarcação foi pelo WhatsApp, sem ligação.', 'Patrícia O.', 'Drenagem linfática']
    ],
    faq: [
        ['A avaliação é gratuita mesmo?', 'Sim. A avaliação presencial é gratuita e sem compromisso. Nela definimos o protocolo ideal para você.'],
        ['Quais as formas de pagamento?', 'Pix, débito e crédito em até 10x sem juros. Pacotes têm condições especiais.'],
        ['Posso remarcar?', 'Pode, com até 24h de antecedência, respondendo à mensagem de lembrete no WhatsApp.'],
        ['Os procedimentos são feitos por quem?', 'Procedimentos injetáveis são realizados por médica dermatologista; os demais, por esteticistas e biomédicas habilitadas.']
    ],
    chat: {
        agent: 'Júlia · Lumière', nudge: 'Oi! Quer ver horários livres para esta semana? 💖',
        greeting: 'Oi! Sou a Júlia, assistente virtual da {empresa} 💖 Posso mostrar valores, sugerir um tratamento ou agendar seu horário agora. O que você procura?',
        quick: [
            ['Quero agendar', 'Perfeito! Temos horários ainda esta semana, inclusive à noite e aos sábados. É só escolher o procedimento e o horário na agenda.', 'booking'],
            ['Valores', 'Alguns valores: limpeza de pele R$ 180, drenagem R$ 150, laser a partir de R$ 89/sessão e botox a partir de R$ 990. Tudo em até 10x sem juros. Quer agendar?', 'booking'],
            ['Não sei qual tratamento', 'Sem problema! A avaliação online sugere um protocolo com valores em 1 minuto.', 'tool'],
            ['Promoções', 'Este mês: primeira limpeza de pele por R$ 149 e 10% de desconto na primeira sessão de qualquer protocolo. Quer garantir?', 'booking']
        ],
        keywords: [
            [['botox', 'toxina', 'ruga'], 'Toxina botulínica a partir de R$ 990, aplicada por médica dermatologista. O retorno em 15 dias é incluso. Quer agendar sua avaliação?', 'booking'],
            [['laser', 'depila', 'pelo'], 'Depilação a laser a partir de R$ 89/sessão, com tecnologia indolor. Pacotes de 8 sessões têm desconto.', 'booking'],
            [['limpeza', 'cravo', 'espinha', 'acne'], 'A limpeza de pele profunda custa R$ 180 (R$ 149 na primeira). Quer agendar?', 'booking'],
            [['preco', 'valor', 'quanto'], 'Os valores variam por procedimento. A avaliação online mostra o investimento do protocolo ideal para você.', 'tool'],
            [['horario', 'aberto', 'sabado', 'endereco', 'onde'], 'Atendemos de segunda a sábado, das 8h às 20h, no Centro de Lavras. A agenda online funciona 24h.', 'booking'],
            [['pagamento', 'parcel', 'cartao', 'pix'], 'Pix, débito ou crédito em até 10x sem juros.', null]
        ],
        handoff: 'Nossa recepção vai te chamar no WhatsApp em instantes.'
    },
    dashboard: {
        title: 'Painel da clínica', leadValue: 800,
        kpis: [
            { id: 'agendas', label: 'Agendamentos online no mês', from: 'agenda' },
            { id: 'aval', label: 'Avaliações online recebidas', from: 'lead|orcamento' },
            { id: 'faltas', label: 'Faltas evitadas com lembrete', from: '' },
            { id: 'receita', label: 'Receita agendada pelo site', sum: ['agenda', 'orcamento'], money: true }
        ],
        kpiBase: { agendas: 142, aval: 58, faltas: 31, receita: 46380 },
        seed: [
            ['agenda', 'Camila Duarte', 'Limpeza de pele', 'amanhã, 09:00', 180, 12],
            ['orcamento', 'Renata Faria', 'Avaliação: Bioestimulador de colágeno + radiofrequência', '(35) 9••••-3321', 5400, 48],
            ['agenda', 'Patrícia Oliveira', 'Drenagem linfática', 'sex, 14:00', 150, 95],
            ['agenda', 'Luana Costa', 'Toxina botulínica', 'sáb, 10:30', 990, 210],
            ['lead', 'Beatriz Nunes', 'Pacote de laser para axila e virilha', '(35) 9••••-9087 · via assistente', 712, 340]
        ],
        roi: { contacts: 300, conversion: 35, ticket: 450, ticketLabel: 'Ticket médio por paciente', ticketMin: 80, ticketMax: 3000, ticketStep: 10, minutesPerContact: 5 },
        features: [
            'Site da clínica com a sua marca, fotos e valores, pronto para anúncios',
            'Agenda online integrada, com confirmação e lembrete automáticos no WhatsApp',
            'Avaliação online que sugere protocolo e já qualifica a paciente',
            'Assistente com IA que responde valores, horários e promoções 24h',
            'Redução de faltas com confirmação "responda 1 ou 2"',
            'Painel com agendamentos, faltas evitadas e receita agendada'
        ]
    }
};
