/* Demo: Advocacia — escritório fictício "Moraes & Teixeira Advogados" */
window.DEMO = {
    slug: 'advocacia',
    niche: 'Advocacia',
    brand: {
        name: 'Moraes & Teixeira', initials: 'MT', tagline: 'Advogados associados',
        accent: '#7c2d12', accentDark: '#5a1f0b', accentSoft: '#fbf4ef', city: 'Belo Horizonte – MG', address: 'Rua Exemplo, 250 – 12º andar', hours: 'Seg a sex, 9h às 18h · Triagem online 24h'
    },
    hero: {
        icon: 'scale', eyebrow: 'Direito Trabalhista, Previdenciário, Família e Consumidor',
        title: 'Entenda seu caso antes mesmo da primeira consulta.',
        subtitle: 'Responda algumas perguntas e receba na hora uma orientação inicial, a área do Direito envolvida e os documentos que você vai precisar. Depois, agende com o advogado certo.',
        cta: 'Fazer triagem do meu caso', ctaTarget: '#ferramenta', secondaryTarget: '#agendar', secondary: 'Agendar consulta'
    },
    stats: [['+1.200', 'casos acompanhados'], ['18 anos', 'de atuação'], ['24h', 'triagem online']],
    heroCard: {
        title: 'Acompanhamento do processo', subtitle: 'O cliente recebe cada movimentação no WhatsApp',
        rows: [['bell', 'Audiência designada', '15/01 · 14h'], ['file', 'Petição inicial protocolada', 'ontem'], ['check', 'Documentos conferidos', '10/12'], ['chat', 'Resumo do andamento enviado', 'hoje']]
    },
    servicesNav: 'Áreas',
    servicesTitle: 'Áreas de atuação',
    servicesSubtitle: 'Cada caso é conduzido por um advogado especialista, com acompanhamento transparente do início ao fim.',
    services: [
        { icon: 'user', title: 'Trabalhista', desc: 'Verbas rescisórias, horas extras, assédio, vínculo de emprego e acidentes de trabalho.' },
        { icon: 'shield', title: 'Previdenciário', desc: 'Aposentadorias, revisões, BPC/LOAS, auxílio-doença e pensão por morte no INSS.' },
        { icon: 'heart', title: 'Família e Sucessões', desc: 'Divórcio, guarda, pensão alimentícia, inventário e planejamento sucessório.' },
        { icon: 'cart', title: 'Consumidor', desc: 'Cobranças indevidas, negativação, voos cancelados, planos de saúde e bancos.' },
        { icon: 'home', title: 'Imobiliário', desc: 'Contratos, usucapião, distratos, despejo e regularização de imóveis.' },
        { icon: 'file', title: 'Empresarial', desc: 'Contratos, cobrança, consultoria preventiva e defesa em processos.' }
    ],
    tool: {
        nav: 'Triagem', icon: 'scale', eventType: 'lead', eventLabel: 'Triagem',
        title: 'Triagem do seu caso em 1 minuto',
        subtitle: 'Respostas confidenciais. Você recebe uma orientação inicial e a lista de documentos para levar à consulta.',
        fields: [
            { id: 'area', label: 'Sobre o que é o seu caso?', type: 'chips', required: true, options: [['trab', 'Trabalho / demissão'], ['prev', 'INSS / aposentadoria'], ['fam', 'Família / divórcio'], ['cons', 'Problema com empresa'], ['imob', 'Imóvel / aluguel']] },
            { id: 'quando', label: 'Quando aconteceu?', type: 'chips', required: true, options: [['30', 'Menos de 30 dias'], ['365', 'Até 1 ano'], ['730', '1 a 2 anos'], ['999', 'Mais de 2 anos']] },
            { id: 'docs', label: 'O que você já tem?', hint: '(pode marcar vários)', type: 'multi', options: [['contrato', 'Contrato'], ['provas', 'Prints, e-mails ou fotos'], ['testemunhas', 'Testemunhas'], ['carta', 'Carta / decisão negada']] },
            { id: 'urgencia', label: 'Tem algum prazo ou audiência marcada?', type: 'chips', required: true, options: [['sim', 'Sim, em breve'], ['nao', 'Não'], ['naosei', 'Não sei']] }
        ],
        button: 'Ver orientação inicial',
        leadButton: 'Quero falar com um advogado',
        reply: 'Olá, {nome}! Recebemos sua triagem ({resultado}). Um advogado da equipe vai analisar e te chamar hoje para explicar os próximos passos. Suas informações são confidenciais.',
        compute: function (v) {
            var A = {
                trab: ['Direito do Trabalho', 'Você tem até 2 anos após sair da empresa para entrar com a ação, cobrando os últimos 5 anos.', ['Carteira de trabalho', 'Termo de rescisão (TRCT)', 'Holerites', 'Extrato do FGTS'], 730],
                prev: ['Direito Previdenciário', 'Negativas do INSS podem ser revistas em recurso ou na Justiça. Muitas vezes o benefício sai com valores atrasados.', ['Carta de indeferimento', 'CNIS (extrato do INSS)', 'Laudos médicos', 'Documentos pessoais'], 9999],
                fam: ['Direito de Família', 'Acordos podem ser feitos de forma rápida, inclusive em cartório quando não há filhos menores.', ['Certidão de casamento/nascimento', 'Comprovantes de renda', 'Lista de bens', 'Documentos pessoais'], 9999],
                cons: ['Direito do Consumidor', 'Cobranças indevidas podem gerar devolução em dobro e indenização por dano moral.', ['Notas fiscais e contratos', 'Protocolos de atendimento', 'Prints e e-mails', 'Comprovantes de pagamento'], 1825],
                imob: ['Direito Imobiliário', 'Contratos de compra, aluguel e distrato têm regras próprias; a análise do contrato é o primeiro passo.', ['Contrato de compra ou locação', 'Matrícula do imóvel', 'Comprovantes de pagamento', 'Notificações recebidas'], 9999]
            }[v.area];
            var dias = Number(v.quando);
            var prazoRisco = dias >= A[3] - 100;
            var forca = (v.docs || []).length;
            var prior = v.urgencia === 'sim' || prazoRisco ? 'Alta' : forca >= 2 ? 'Média' : 'Normal';
            var falta = A[2].slice(0, 4);
            return {
                kicker: 'Área identificada', title: A[0],
                lines: [
                    ['Prioridade do atendimento', prior],
                    ['Provas que você já tem', forca ? forca + ' tipo(s) informado(s)' : 'nenhuma ainda'],
                    ['Prazo para agir', prazoRisco ? 'atenção: pode estar perto do fim' : 'dentro do prazo, em princípio'],
                    ['Leve na consulta', falta.join(', ')]
                ],
                note: A[1] + ' Esta é uma orientação inicial automática e não substitui a análise de um advogado.',
                eventTitle: 'Triagem: ' + A[0] + ' · prioridade ' + prior.toLowerCase(),
                value: { trab: 6000, prev: 9000, fam: 4500, cons: 3000, imob: 5000 }[v.area]
            };
        }
    },
    booking: {
        nav: 'Consulta', title: 'Agende sua consulta', subtitle: 'Presencial no escritório ou por vídeo. Você recebe a confirmação e a lista de documentos no WhatsApp.',
        serviceLabel: 'Tipo de consulta', priceLabel: 'Valor',
        services: [['Consulta inicial por vídeo', '40 min', 'R$ 200 (abatido se fechar)', 4500], ['Consulta presencial', '1 h', 'R$ 300 (abatido se fechar)', 5500], ['Análise de contrato', '30 min', 'R$ 250', 1800], ['Retorno de cliente', '30 min', 'Incluso', 0]],
        slots: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'],
        confirmLabel: 'Confirmar consulta',
        reply: 'Olá, {nome}! Sua consulta ({servico}) está confirmada para {quando}.\n\nLeve, se tiver: documentos pessoais e tudo o que se relaciona ao caso (contratos, prints, cartas).\n\nResponda 1 para confirmar ou 2 para remarcar.'
    },
    testimonialsTitle: 'Clientes que se sentiram acompanhados',
    testimonials: [
        ['A triagem online já me disse quais documentos levar. Na consulta, o advogado foi direto ao ponto.', 'Sandra R.', 'Ação trabalhista'],
        ['Recebia cada novidade do processo no WhatsApp, sem precisar ligar para perguntar.', 'Paulo G.', 'Revisão de aposentadoria'],
        ['Fui atendida no domingo à noite pelo assistente e na segunda cedo já tinha horário marcado.', 'Letícia M.', 'Divórcio consensual']
    ],
    faq: [
        ['A triagem online tem custo?', 'Não. A triagem é gratuita e confidencial. Ela organiza as informações para a consulta ser mais rápida e objetiva.'],
        ['Como são cobrados os honorários?', 'Depende da área. Em causas trabalhistas e previdenciárias trabalhamos com percentual sobre o êxito; nas demais, com valor combinado em contrato.'],
        ['Atendem por vídeo?', 'Sim. Atendemos clientes de todo o Brasil por vídeo, com assinatura digital de contrato e procuração.'],
        ['Como acompanho meu processo?', 'Você recebe no WhatsApp um resumo em linguagem simples a cada movimentação importante.']
    ],
    chat: {
        agent: 'Assistente Moraes & Teixeira', nudge: 'Precisa de orientação jurídica? Posso ajudar agora.',
        greeting: 'Olá! Sou o assistente virtual do escritório {empresa}. Posso tirar dúvidas, fazer a triagem do seu caso ou marcar uma consulta. Tudo é confidencial. Como posso ajudar?',
        quick: [
            ['Fui demitido(a)', 'Sinto muito. Em casos de demissão é comum haver verbas a receber: aviso prévio, férias, 13º, multa do FGTS e horas extras. O prazo é de 2 anos após a saída. A triagem rápida indica o que você pode ter direito.', 'tool'],
            ['O INSS negou meu benefício', 'Isso é mais comum do que parece, e muitas negativas são revertidas. Quer agendar uma consulta com nosso advogado previdenciarista?', 'booking'],
            ['Quanto custa uma consulta?', 'A consulta inicial custa R$ 200 por vídeo ou R$ 300 presencial, e o valor é abatido se você fechar contrato. Quer marcar?', 'booking'],
            ['Acompanhar meu processo', 'Para sua segurança, o andamento é enviado apenas no WhatsApp cadastrado. Posso pedir para a equipe te mandar um resumo atualizado.', 'lead']
        ],
        keywords: [
            [['demiss', 'rescis', 'fgts', 'hora extra', 'trabalh', 'patrao', 'carteira'], 'Questões trabalhistas: o prazo é de 2 anos após sair da empresa. A triagem indica seus possíveis direitos em 1 minuto.', 'tool'],
            [['inss', 'aposent', 'beneficio', 'loas', 'auxilio'], 'Cuidamos de aposentadorias, revisões e benefícios negados. Quer marcar uma consulta?', 'booking'],
            [['divorc', 'pensao', 'guarda', 'inventario', 'heranca'], 'Atuamos em Família e Sucessões, sempre buscando acordo primeiro. Quer agendar uma conversa reservada?', 'booking'],
            [['cobranca', 'negativ', 'serasa', 'banco', 'voo', 'plano de saude'], 'Cobrança indevida pode gerar devolução em dobro e indenização. Faça a triagem para entender seu caso.', 'tool'],
            [['honorario', 'preco', 'valor', 'custa'], 'A consulta inicial é R$ 200 (vídeo) ou R$ 300 (presencial), abatidos se fechar. Honorários dependem do caso.', 'booking']
        ],
        handoff: 'Um advogado da equipe vai te chamar no WhatsApp, com total sigilo.'
    },
    dashboard: {
        title: 'Painel do escritório', leadValue: 4500,
        kpis: [
            { id: 'triagens', label: 'Triagens recebidas no mês', from: 'lead|orcamento' },
            { id: 'consultas', label: 'Consultas agendadas', from: 'agenda' },
            { id: 'auto', label: 'Dúvidas respondidas pelo assistente', from: 'chats' },
            { id: 'pipeline', label: 'Honorários potenciais em análise', sum: ['agenda', 'lead', 'orcamento'], money: true }
        ],
        kpiBase: { triagens: 64, consultas: 27, auto: 418, pipeline: 152000 },
        seed: [
            ['lead', 'José Aparecido', 'Triagem: Direito do Trabalho · prioridade alta', '(31) 9••••-4410', 6000, 22],
            ['agenda', 'Cláudia Mendes', 'Consulta inicial por vídeo', 'amanhã, 10:00', 4500, 70],
            ['lead', 'Roberto Lima', 'Triagem: Direito Previdenciário · prioridade média', '(31) 9••••-7781', 9000, 180],
            ['agenda', 'Fernanda Rocha', 'Consulta presencial', 'qua, 15:00', 5500, 260],
            ['lead', 'Anderson Silva', 'Cobrança indevida no cartão', '(31) 9••••-0032 · via assistente', 3000, 610]
        ],
        roi: { contacts: 120, conversion: 20, ticket: 5000, ticketLabel: 'Honorário médio por caso fechado', ticketMin: 500, ticketMax: 30000, ticketStep: 250, minutesPerContact: 15 },
        features: [
            'Site institucional com a sua marca, seguindo as regras de publicidade da OAB',
            'Triagem online que identifica a área e a prioridade de cada caso',
            'Agendamento de consultas com confirmação e lembrete automáticos',
            'Assistente com IA que responde 24h e encaminha o caso ao advogado certo',
            'Avisos de andamento processual no WhatsApp do cliente',
            'Painel com triagens, consultas e honorários potenciais'
        ]
    }
};
